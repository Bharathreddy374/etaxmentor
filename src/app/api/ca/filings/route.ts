import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

export async function GET(request: Request) {
  try {
    const decoded = await verifyRequestToken(request)
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is CA Expert
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { role: true },
    })

    if (user?.role !== 'CA_EXPERT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type') // 'ITR', 'GST', or null for all

    // Build where clause for ITR filings
    const whereITR: Record<string, unknown> = { assignedCAId: decoded.userId }
    if (status && status !== 'ALL') {
      whereITR.status = status
    }

    // Build where clause for GST filings
    const whereGST: Record<string, unknown> = { assignedCAId: decoded.userId }
    if (status && status !== 'ALL') {
      whereGST.status = status
    }

    // Fetch ITR filings assigned to this CA
    const itrFilings = type === 'GST' ? [] : await prisma.iTRFiling.findMany({
      where: whereITR,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    // Fetch GST filings assigned to this CA
    const gstFilings = type === 'ITR' ? [] : await prisma.gSTFiling.findMany({
      where: whereGST,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    // Format filings for response
    const formattedITRFilings = itrFilings.map(f => ({
      id: f.id,
      type: 'ITR' as const,
      filingType: f.itrType,
      userName: f.user.name,
      userEmail: f.user.email,
      userId: f.user.id,
      assessmentYear: f.assessmentYear,
      financialYear: f.financialYear,
      status: f.status,
      assignedAt: f.assignedAt,
      createdAt: f.createdAt,
      updatedAt: f.updatedAt,
    }))

    const formattedGSTFilings = gstFilings.map(f => ({
      id: f.id,
      type: 'GST' as const,
      filingType: f.returnType,
      userName: f.user.name,
      userEmail: f.user.email,
      userId: f.user.id,
      gstin: f.gstin,
      period: f.period,
      financialYear: f.financialYear,
      status: f.status,
      assignedAt: f.assignedAt,
      createdAt: f.createdAt,
      updatedAt: f.updatedAt,
    }))

    // Combine and sort by creation date
    const allFilings = [...formattedITRFilings, ...formattedGSTFilings]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Get stats for all filings
    const totalITR = await prisma.iTRFiling.count({ where: { assignedCAId: decoded.userId } })
    const totalGST = await prisma.gSTFiling.count({ where: { assignedCAId: decoded.userId } })
    
    const inProgressITR = await prisma.iTRFiling.count({
      where: { 
        assignedCAId: decoded.userId, 
        status: { in: ['UNDER_REVIEW', 'PROCESSING', 'CA_ASSIGNED'] } 
      },
    })
    const inProgressGST = await prisma.gSTFiling.count({
      where: { 
        assignedCAId: decoded.userId, 
        status: { in: ['UNDER_REVIEW', 'PROCESSING', 'CA_ASSIGNED'] } 
      },
    })
    
    const reviewITR = await prisma.iTRFiling.count({
      where: { assignedCAId: decoded.userId, status: 'VERIFICATION_PENDING' },
    })
    const reviewGST = await prisma.gSTFiling.count({
      where: { assignedCAId: decoded.userId, status: 'VERIFICATION_PENDING' },
    })
    
    const completedITR = await prisma.iTRFiling.count({
      where: { assignedCAId: decoded.userId, status: { in: ['FILED', 'COMPLETED'] } },
    })
    const completedGST = await prisma.gSTFiling.count({
      where: { assignedCAId: decoded.userId, status: { in: ['FILED', 'COMPLETED'] } },
    })

    return NextResponse.json({
      success: true,
      filings: allFilings,
      stats: {
        total: totalITR + totalGST,
        inProgress: inProgressITR + inProgressGST,
        review: reviewITR + reviewGST,
        completed: completedITR + completedGST,
      },
    })
  } catch (error) {
    console.error('Error fetching CA filings:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
