import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch all payments with admin details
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
    const status = searchParams.get('status')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')

    // Build filters
    const where: Record<string, unknown> = {}
    if (status && status !== 'ALL') {
      where.status = status
    }
    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) {
        (where.createdAt as Record<string, Date>).gte = new Date(startDate)
      }
      if (endDate) {
        (where.createdAt as Record<string, Date>).lte = new Date(endDate)
      }
    }

    // Fetch payments with relations
    const [payments, totalCount] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.transaction.count({ where }),
    ])

    // Calculate stats
    const allTransactions = await prisma.transaction.groupBy({
      by: ['status'],
      _count: { id: true },
      _sum: { amount: true },
    })

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayStats = await prisma.transaction.aggregate({
      where: {
        createdAt: { gte: today },
        status: 'COMPLETED',
      },
      _count: { id: true },
      _sum: { amount: true },
    })

    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
    const monthStats = await prisma.transaction.aggregate({
      where: {
        createdAt: { gte: monthStart },
        status: 'COMPLETED',
      },
      _count: { id: true },
      _sum: { amount: true },
    })

    const stats = {
      totalPayments: totalCount,
      totalAmount: allTransactions.reduce((sum, g) => sum + Number(g._sum.amount || 0), 0),
      successfulPayments: allTransactions.find(g => g.status === 'COMPLETED')?._count.id || 0,
      successfulAmount: Number(allTransactions.find(g => g.status === 'COMPLETED')?._sum.amount || 0),
      pendingPayments: allTransactions.find(g => g.status === 'PENDING')?._count.id || 0,
      failedPayments: allTransactions.find(g => g.status === 'FAILED')?._count.id || 0,
      todayRevenue: Number(todayStats._sum.amount || 0),
      todayCount: todayStats._count.id,
      monthRevenue: Number(monthStats._sum.amount || 0),
      monthCount: monthStats._count.id,
    }

    return NextResponse.json({
      success: true,
      payments,
      stats,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching admin payments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }
}
