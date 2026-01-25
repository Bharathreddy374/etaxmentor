import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch single appointment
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

    const appointment = await prisma.appointment.findUnique({
      where: { id: resolvedParams.id },
    })

    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 })
    }

    // Verify permission
    if (
      decoded.role !== 'ADMIN' &&
      appointment.caId !== decoded.userId &&
      appointment.clientId !== decoded.userId
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get client info
    const client = await prisma.user.findUnique({
      where: { id: appointment.clientId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
      },
    })

    return NextResponse.json({
      appointment: {
        ...appointment,
        client,
      },
    })
  } catch (error) {
    console.error('Error fetching appointment:', error)
    return NextResponse.json(
      { error: 'Failed to fetch appointment' },
      { status: 500 }
    )
  }
}

// PUT - Update appointment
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

    const existingAppointment = await prisma.appointment.findUnique({
      where: { id: resolvedParams.id },
    })

    if (!existingAppointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 })
    }

    // Verify permission
    if (
      decoded.role !== 'ADMIN' &&
      existingAppointment.caId !== decoded.userId &&
      existingAppointment.clientId !== decoded.userId
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { status, scheduledAt, duration, purpose, notes, meetingLink, summary } = body

    const updateData: Record<string, unknown> = {}
    if (status) updateData.status = status
    if (scheduledAt) updateData.scheduledAt = new Date(scheduledAt)
    if (duration) updateData.duration = duration
    if (purpose) updateData.purpose = purpose
    if (notes !== undefined) updateData.notes = notes
    if (meetingLink !== undefined) updateData.meetingLink = meetingLink
    if (summary !== undefined) updateData.summary = summary
    if (status === 'COMPLETED') updateData.completedAt = new Date()

    const appointment = await prisma.appointment.update({
      where: { id: resolvedParams.id },
      data: updateData,
    })

    // Notify the other party about the update
    const notifyUserId = decoded.userId === existingAppointment.caId 
      ? existingAppointment.clientId 
      : existingAppointment.caId

    await prisma.notification.create({
      data: {
        userId: notifyUserId,
        type: 'INFO',
        title: 'Appointment Updated',
        message: status 
          ? `Appointment status changed to ${status.toLowerCase().replace('_', ' ')}`
          : 'Your appointment details have been updated',
        entityType: 'APPOINTMENT',
        entityId: appointment.id,
      },
    })

    return NextResponse.json({ appointment })
  } catch (error) {
    console.error('Error updating appointment:', error)
    return NextResponse.json(
      { error: 'Failed to update appointment' },
      { status: 500 }
    )
  }
}

// DELETE - Cancel appointment
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const decoded = await verifyRequestToken(request)
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const existingAppointment = await prisma.appointment.findUnique({
      where: { id: resolvedParams.id },
    })

    if (!existingAppointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 })
    }

    // Verify permission
    if (
      decoded.role !== 'ADMIN' &&
      existingAppointment.caId !== decoded.userId
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Update status to cancelled instead of deleting
    const appointment = await prisma.appointment.update({
      where: { id: resolvedParams.id },
      data: { status: 'CANCELLED' },
    })

    // Notify client about cancellation
    await prisma.notification.create({
      data: {
        userId: existingAppointment.clientId,
        type: 'WARNING',
        title: 'Appointment Cancelled',
        message: `Your appointment "${existingAppointment.purpose}" has been cancelled`,
        entityType: 'APPOINTMENT',
        entityId: appointment.id,
      },
    })

    return NextResponse.json({ success: true, appointment })
  } catch (error) {
    console.error('Error cancelling appointment:', error)
    return NextResponse.json(
      { error: 'Failed to cancel appointment' },
      { status: 500 }
    )
  }
}
