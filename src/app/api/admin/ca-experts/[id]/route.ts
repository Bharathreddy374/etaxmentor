import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch CA Expert details by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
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

    const caId = resolvedParams.id

    const caUser = await prisma.user.findUnique({
      where: { id: caId, role: 'CA_EXPERT' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        status: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
        caProfile: true,
      },
    })

    if (!caUser) {
      return NextResponse.json({ error: 'CA Expert not found' }, { status: 404 })
    }

    // Get assigned ITR filings
    const assignedITRFilings = await prisma.iTRFiling.findMany({
      where: { assignedCAId: caId },
      select: {
        id: true,
        itrType: true,
        assessmentYear: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    })

    // Get assigned GST filings
    const assignedGSTFilings = await prisma.gSTFiling.findMany({
      where: { assignedCAId: caId },
      select: {
        id: true,
        gstin: true,
        returnType: true,
        period: true,
        financialYear: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    })

    // Combine and format filings
    const assignedFilings = [
      ...assignedITRFilings.map(f => ({
        ...f,
        filingType: 'ITR',
        displayType: f.itrType,
        displayPeriod: f.assessmentYear,
      })),
      ...assignedGSTFilings.map(f => ({
        ...f,
        filingType: 'GST',
        displayType: f.returnType,
        displayPeriod: `${f.period} (${f.financialYear})`,
      })),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 20)

    // Get earnings
    const earnings = await prisma.cAEarning.findMany({
      where: { caId },
      select: {
        id: true,
        filingType: true,
        serviceAmount: true,
        commission: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    })

    // Get appointments
    const appointments = await prisma.appointment.findMany({
      where: { caId },
      select: {
        id: true,
        purpose: true,
        scheduledAt: true,
        status: true,
        clientId: true,
      },
      orderBy: { scheduledAt: 'desc' },
      take: 10,
    })

    // Calculate stats - Include both ITR and GST filings
    const itrFilingsCount = await prisma.iTRFiling.count({ where: { assignedCAId: caId } })
    const gstFilingsCount = await prisma.gSTFiling.count({ where: { assignedCAId: caId } })
    const totalFilings = itrFilingsCount + gstFilingsCount
    
    const completedITRFilings = await prisma.iTRFiling.count({
      where: { assignedCAId: caId, status: { in: ['FILED', 'COMPLETED'] } },
    })
    const completedGSTFilings = await prisma.gSTFiling.count({
      where: { assignedCAId: caId, status: { in: ['FILED', 'COMPLETED'] } },
    })
    const completedFilings = completedITRFilings + completedGSTFilings
    
    const totalEarnings = await prisma.cAEarning.aggregate({
      where: { caId },
      _sum: { commission: true },
    })
    
    // Get unique clients from both ITR and GST filings
    const itrClients = await prisma.iTRFiling.findMany({
      where: { assignedCAId: caId },
      select: { userId: true },
      distinct: ['userId'],
    })
    const gstClients = await prisma.gSTFiling.findMany({
      where: { assignedCAId: caId },
      select: { userId: true },
      distinct: ['userId'],
    })
    // Combine and deduplicate client IDs
    const uniqueClientIds = new Set([
      ...itrClients.map(c => c.userId),
      ...gstClients.map(c => c.userId),
    ])

    // Get rating from CAProfile
    const avgRating = caUser.caProfile?.rating || 0
    const reviewCount = caUser.caProfile?.totalReviews || 0

    return NextResponse.json({
      caExpert: {
        ...caUser,
        profile: caUser.caProfile,
      },
      assignedFilings,
      earnings,
      appointments,
      stats: {
        totalFilings,
        completedFilings,
        totalClients: uniqueClientIds.size,
        totalEarnings: totalEarnings._sum.commission || 0,
        avgRating,
        reviewCount,
        // Breakdown by type
        itrFilingsCount,
        gstFilingsCount,
      },
    })
  } catch (error) {
    console.error('Error fetching CA expert details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch CA expert details' },
      { status: 500 }
    )
  }
}

// PUT - Update CA Expert (approve/reject/update profile)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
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

    const caId = resolvedParams.id
    const body = await request.json()
    const { action, rejectionReason, status } = body

    // Handle approval/rejection
    if (action === 'approve') {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: caId },
          data: { 
            status: 'ACTIVE',
            emailVerified: new Date(),
          },
        }),
        prisma.cAProfile.update({
          where: { userId: caId },
          data: { 
            isVerified: true,
            verifiedAt: new Date(),
            verifiedBy: decoded.userId,
          },
        }),
      ])

      await prisma.activityLog.create({
        data: {
          userId: decoded.userId,
          action: 'ADMIN_ACTION',
          description: `Admin approved CA Expert ${caId}`,
          metadata: { caId, actionType: 'CA_APPROVED' },
        },
      })

      // Send notification to CA
      await prisma.notification.create({
        data: {
          userId: caId,
          title: 'Account Approved',
          message: 'Congratulations! Your CA Expert account has been approved. You can now start accepting clients.',
          type: 'SUCCESS',
        },
      })

      return NextResponse.json({ message: 'CA Expert approved successfully' })
    }

    if (action === 'reject') {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: caId },
          data: { status: 'INACTIVE' },
        }),
        prisma.cAProfile.update({
          where: { userId: caId },
          data: { 
            isVerified: false,
          },
        }),
      ])

      await prisma.activityLog.create({
        data: {
          userId: decoded.userId,
          action: 'ADMIN_ACTION',
          description: `Admin rejected CA Expert ${caId}`,
          metadata: { caId, reason: rejectionReason, actionType: 'CA_REJECTED' },
        },
      })

      // Send notification to CA
      await prisma.notification.create({
        data: {
          userId: caId,
          title: 'Account Application Rejected',
          message: rejectionReason || 'Your CA Expert application has been rejected. Please contact support for more information.',
          type: 'ERROR',
        },
      })

      return NextResponse.json({ message: 'CA Expert rejected' })
    }

    // Handle status update
    if (status) {
      await prisma.user.update({
        where: { id: caId },
        data: { status },
      })

      return NextResponse.json({ message: 'Status updated successfully' })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Error updating CA expert:', error)
    return NextResponse.json(
      { error: 'Failed to update CA expert' },
      { status: 500 }
    )
  }
}
