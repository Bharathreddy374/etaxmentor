import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch filing details by ID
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

    const filingId = resolvedParams.id
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'ITR'

    if (type === 'ITR') {
      const filing = await prisma.iTRFiling.findUnique({
        where: { id: filingId },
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
      })

      if (!filing) {
        return NextResponse.json({ error: 'Filing not found' }, { status: 404 })
      }

      // Get assigned CA details if exists
      let assignedCA = null
      if (filing.assignedCAId) {
        assignedCA = await prisma.user.findUnique({
          where: { id: filing.assignedCAId },
          select: {
            id: true,
            name: true,
            email: true,
          },
        })
      }

      // Get user's documents
      const documents = await prisma.document.findMany({
        where: { userId: filing.userId },
        select: {
          id: true,
          type: true,
          fileName: true,
          status: true,
          createdAt: true,
        },
      })

      // Get available CAs for assignment
      const availableCAs = await prisma.user.findMany({
        where: {
          role: 'CA_EXPERT',
          status: 'ACTIVE',
          caProfile: {
            isVerified: true,
            isAvailable: true,
          },
        },
        select: {
          id: true,
          name: true,
          email: true,
          caProfile: {
            select: {
              specializations: true,
              experience: true,
            },
          },
        },
        take: 20,
      })

      return NextResponse.json({
        filing: { ...filing, type: 'ITR', assignedCA },
        documents,
        availableCAs,
      })
    } else {
      const filing = await prisma.gSTFiling.findUnique({
        where: { id: filingId },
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
      })

      if (!filing) {
        return NextResponse.json({ error: 'Filing not found' }, { status: 404 })
      }

      return NextResponse.json({
        filing: { ...filing, type: 'GST' },
        documents: [],
        availableCAs: [],
      })
    }
  } catch (error) {
    console.error('Error fetching filing details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch filing details' },
      { status: 500 }
    )
  }
}

// PUT - Update filing (assign CA, change status)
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

    const filingId = resolvedParams.id
    const body = await request.json()
    const { assignedCAId, status, type = 'ITR' } = body

    if (type === 'ITR') {
      const updateData: Record<string, unknown> = {}

      if (assignedCAId !== undefined) {
        updateData.assignedCAId = assignedCAId
        updateData.assignedAt = assignedCAId ? new Date() : null
        if (assignedCAId) {
          updateData.status = 'CA_ASSIGNED'
        }
      }

      if (status) {
        updateData.status = status
      }

      const filing = await prisma.iTRFiling.update({
        where: { id: filingId },
        data: updateData,
        include: {
          user: {
            select: { name: true, email: true },
          },
        },
      })

      // Get assigned CA name for notifications
      let assignedCAName = ''
      if (assignedCAId) {
        const assignedCA = await prisma.user.findUnique({
          where: { id: assignedCAId },
          select: { name: true },
        })
        assignedCAName = assignedCA?.name || 'Unknown'
      }

      // Log the action
      await prisma.activityLog.create({
        data: {
          userId: decoded.userId,
          action: 'ADMIN_ACTION',
          description: assignedCAId 
            ? `Admin assigned CA ${assignedCAName} to filing ${filingId}`
            : `Admin updated filing ${filingId} status to ${status}`,
          metadata: { filingId, assignedCAId, status, actionType: assignedCAId ? 'FILING_CA_ASSIGNED' : 'FILING_STATUS_UPDATED' },
        },
      })

      // Send notification to CA if assigned
      if (assignedCAId) {
        await prisma.notification.create({
          data: {
            userId: assignedCAId,
            title: 'New Filing Assigned',
            message: `A new ITR filing for ${filing.user.name} has been assigned to you.`,
            type: 'INFO',
          },
        })

        // Send notification to user
        await prisma.notification.create({
          data: {
            userId: filing.userId,
            title: 'CA Expert Assigned',
            message: `A CA Expert (${assignedCAName}) has been assigned to your ITR filing.`,
            type: 'SUCCESS',
          },
        })
      }

      return NextResponse.json({ filing })
    } else {
      const filing = await prisma.gSTFiling.update({
        where: { id: filingId },
        data: { status },
      })

      return NextResponse.json({ filing })
    }
  } catch (error) {
    console.error('Error updating filing:', error)
    return NextResponse.json(
      { error: 'Failed to update filing' },
      { status: 500 }
    )
  }
}
