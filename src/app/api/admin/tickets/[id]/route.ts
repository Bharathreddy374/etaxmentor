import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch ticket details by ID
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

    const ticket = await prisma.ticket.findUnique({
      where: { id: resolvedParams.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            createdAt: true,
          },
        },
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 })
    }

    // Get user's other tickets count
    const userTicketsCount = await prisma.ticket.count({
      where: { userId: ticket.userId },
    })

    return NextResponse.json({
      ticket,
      userTicketsCount,
    })
  } catch (error) {
    console.error('Error fetching ticket details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ticket details' },
      { status: 500 }
    )
  }
}

// PUT - Update ticket (status, priority, add response)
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
      select: { role: true, name: true },
    })

    if (adminUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { status, priority, response } = body

    const updateData: Record<string, unknown> = {}
    
    if (status) {
      updateData.status = status
      if (status === 'RESOLVED' || status === 'CLOSED') {
        updateData.resolvedAt = new Date()
      }
    }
    
    if (priority) {
      updateData.priority = priority
    }

    const ticket = await prisma.ticket.update({
      where: { id: resolvedParams.id },
      data: updateData,
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    })

    // If there's a response, create a TicketMessage
    if (response) {
      await prisma.ticketMessage.create({
        data: {
          ticketId: resolvedParams.id,
          senderId: decoded.userId,
          senderType: 'ADMIN',
          message: response,
        },
      })
    }

    // Log the action
    await prisma.activityLog.create({
      data: {
        userId: decoded.userId,
        action: 'ADMIN_ACTION',
        description: `Admin updated ticket ${resolvedParams.id}: ${status ? `status to ${status}` : ''} ${response ? 'and added response' : ''}`,
        metadata: { ticketId: resolvedParams.id, status, response: response ? 'added' : undefined, actionType: 'TICKET_UPDATED' },
      },
    })

    // Notify user if response was added or status changed
    if (response || status) {
      await prisma.notification.create({
        data: {
          userId: ticket.userId,
          title: response ? 'Support Response Received' : 'Ticket Status Updated',
          message: response 
            ? `Your support ticket "${ticket.subject}" has received a response.`
            : `Your support ticket "${ticket.subject}" status has been updated to ${status}.`,
          type: 'INFO',
        },
      })
    }

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error('Error updating ticket:', error)
    return NextResponse.json(
      { error: 'Failed to update ticket' },
      { status: 500 }
    )
  }
}
