import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// PUT - Update filing status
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

    if (decoded.role !== 'CA_EXPERT' && decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const filingId = resolvedParams.id
    const body = await request.json()
    const { status, note } = body

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 })
    }

    const validStatuses = [
      'DRAFT',
      'DOCUMENTS_PENDING',
      'UNDER_REVIEW',
      'IN_PROGRESS',
      'CLARIFICATION_NEEDED',
      'READY_FOR_FILING',
      'FILED',
      'COMPLETED',
      'REJECTED',
    ]

    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }

    // Verify filing belongs to this CA
    const existingFiling = await prisma.iTRFiling.findFirst({
      where: {
        id: filingId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
    })

    if (!existingFiling) {
      return NextResponse.json({ error: 'Filing not found' }, { status: 404 })
    }

    const updateData: Record<string, unknown> = {
      status,
    }

    // Set timestamps based on status
    if (status === 'FILED') {
      updateData.filedAt = new Date()
    } else if (status === 'COMPLETED') {
      if (!existingFiling.filedAt) {
        updateData.filedAt = new Date()
      }
    }

    // Append note to internal notes if provided
    if (note) {
      const timestamp = new Date().toLocaleString('en-IN')
      const existingNotes = existingFiling.internalNotes || ''
      updateData.internalNotes = existingNotes + 
        (existingNotes ? '\n\n' : '') + 
        `[${timestamp}] Status changed to ${status}: ${note}`
    }

    const filing = await prisma.iTRFiling.update({
      where: { id: filingId },
      data: updateData,
    })

    // TODO: Send notification to client about status change

    return NextResponse.json({ filing })
  } catch (error) {
    console.error('Error updating filing status:', error)
    return NextResponse.json(
      { error: 'Failed to update status' },
      { status: 500 }
    )
  }
}
