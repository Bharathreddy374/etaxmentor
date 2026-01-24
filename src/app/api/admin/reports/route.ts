import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Generate reports data
export async function GET(request: NextRequest) {
  try {
    const decoded = await verifyRequestToken(request)
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is admin
    const adminUser = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { role: true },
    })

    if (adminUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('type') || 'overview'
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const dateFilter: Record<string, Date> = {}
    if (startDate) dateFilter.gte = new Date(startDate)
    if (endDate) dateFilter.lte = new Date(endDate)

    const today = new Date()
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    switch (reportType) {
      case 'overview': {
        // Get overall platform metrics
        const [
          totalUsers,
          totalCAs,
          totalFilings,
          totalRevenue,
          pendingFilings,
          newUsersThisMonth,
        ] = await Promise.all([
          prisma.user.count({ where: { role: 'USER' } }),
          prisma.user.count({ where: { role: 'CA_EXPERT' } }),
          prisma.iTRFiling.count(),
          prisma.transaction.aggregate({
            where: { status: 'COMPLETED' },
            _sum: { amount: true },
          }),
          prisma.iTRFiling.count({ where: { status: { in: ['DOCUMENTS_PENDING', 'UNDER_REVIEW', 'CA_ASSIGNED', 'PROCESSING'] } } }),
          prisma.user.count({
            where: {
              createdAt: { gte: thirtyDaysAgo },
              role: 'USER',
            },
          }),
        ])

        return NextResponse.json({
          success: true,
          report: {
            type: 'overview',
            data: {
              totalUsers,
              totalCAs,
              totalFilings,
              totalRevenue: totalRevenue._sum.amount || 0,
              pendingFilings,
              newUsersThisMonth,
            },
          },
        })
      }

      case 'filings': {
        // Get filing statistics by status and type
        const [itrByStatus, gstByStatus, itrByMonth] = await Promise.all([
          prisma.iTRFiling.groupBy({
            by: ['status'],
            _count: { id: true },
          }),
          prisma.gSTFiling.groupBy({
            by: ['status'],
            _count: { id: true },
          }),
          prisma.$queryRaw`
            SELECT 
              DATE_TRUNC('month', "createdAt") as month,
              COUNT(*) as count
            FROM "ITRFiling"
            WHERE "createdAt" >= ${thirtyDaysAgo}
            GROUP BY DATE_TRUNC('month', "createdAt")
            ORDER BY month DESC
            LIMIT 6
          `,
        ])

        return NextResponse.json({
          success: true,
          report: {
            type: 'filings',
            data: {
              itrByStatus,
              gstByStatus,
              itrByMonth,
            },
          },
        })
      }

      case 'revenue': {
        // Get revenue statistics
        const [revenueByMonth, revenueByService, topCAs] = await Promise.all([
          prisma.$queryRaw`
            SELECT 
              DATE_TRUNC('month', "createdAt") as month,
              SUM(amount) as total,
              COUNT(*) as count
            FROM "Transaction"
            WHERE status = 'COMPLETED'
            AND "createdAt" >= ${thirtyDaysAgo}
            GROUP BY DATE_TRUNC('month', "createdAt")
            ORDER BY month DESC
            LIMIT 6
          `,
          prisma.transaction.groupBy({
            by: ['paymentMethod'],
            where: { status: 'COMPLETED' },
            _sum: { amount: true },
            _count: { id: true },
          }),
          prisma.cAEarning.groupBy({
            by: ['caId'],
            _sum: { commission: true },
            orderBy: { _sum: { commission: 'desc' } },
            take: 5,
          }),
        ])

        // Get CA names for top earners
        const caIds = topCAs.map(ca => ca.caId)
        const caNames = await prisma.user.findMany({
          where: { id: { in: caIds } },
          select: { id: true, name: true },
        })

        const topCAsWithNames = topCAs.map(ca => ({
          ...ca,
          name: caNames.find(n => n.id === ca.caId)?.name || 'Unknown',
        }))

        return NextResponse.json({
          success: true,
          report: {
            type: 'revenue',
            data: {
              revenueByMonth,
              revenueByService,
              topCAs: topCAsWithNames,
            },
          },
        })
      }

      case 'users': {
        // Get user statistics
        const [usersByRole, userGrowth, activeUsers] = await Promise.all([
          prisma.user.groupBy({
            by: ['role'],
            _count: { id: true },
          }),
          prisma.$queryRaw`
            SELECT 
              DATE_TRUNC('week', "createdAt") as week,
              COUNT(*) as count
            FROM "User"
            WHERE "createdAt" >= ${thirtyDaysAgo}
            GROUP BY DATE_TRUNC('week', "createdAt")
            ORDER BY week DESC
            LIMIT 8
          `,
          prisma.user.count({
            where: {
              status: 'ACTIVE',
              updatedAt: { gte: thirtyDaysAgo },
            },
          }),
        ])

        return NextResponse.json({
          success: true,
          report: {
            type: 'users',
            data: {
              usersByRole,
              userGrowth,
              activeUsers,
            },
          },
        })
      }

      case 'ca-performance': {
        // Get CA performance metrics
        const caPerformance = await prisma.user.findMany({
          where: { role: 'CA_EXPERT' },
          select: {
            id: true,
            name: true,
            status: true,
            caProfile: {
              select: {
                isVerified: true,
                rating: true,
                completedFilings: true,
              },
            },
          },
          take: 20,
        })

        // Get earnings for each CA
        const caIds = caPerformance.map(ca => ca.id)
        const earnings = await prisma.cAEarning.groupBy({
          by: ['caId'],
          where: { caId: { in: caIds } },
          _sum: { commission: true },
        })

        const performanceData = caPerformance.map(ca => ({
          id: ca.id,
          name: ca.name,
          status: ca.caProfile?.isVerified ? 'VERIFIED' : 'PENDING',
          rating: ca.caProfile?.rating || 0,
          filingsCompleted: ca.caProfile?.completedFilings || 0,
          totalEarnings: Number(earnings.find(e => e.caId === ca.id)?._sum.commission || 0),
        }))

        return NextResponse.json({
          success: true,
          report: {
            type: 'ca-performance',
            data: {
              caPerformance: performanceData,
            },
          },
        })
      }

      default:
        return NextResponse.json({ error: 'Invalid report type' }, { status: 400 })
    }
  } catch (error) {
    console.error('Error generating report:', error)
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    )
  }
}
