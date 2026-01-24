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

    if (decoded.role !== 'CA_EXPERT' && decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const filingId = resolvedParams.id

    const filing = await prisma.iTRFiling.findFirst({
      where: {
        id: filingId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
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

    // Get documents for this filing's user
    const documents = await prisma.document.findMany({
      where: {
        userId: filing.userId,
      },
      select: {
        id: true,
        type: true,
        fileName: true,
        originalName: true,
        path: true,
        createdAt: true,
        status: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      filing: {
        ...filing,
        documents,
      },
    })
  } catch (error) {
    console.error('Error fetching filing details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch filing details' },
      { status: 500 }
    )
  }
}

// PUT - Update filing details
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

    const {
      totalIncome,
      taxableIncome,
      taxPayable,
      taxPaid,
      refundDue,
      caNotes,
      internalNotes,
      acknowledgementNumber,
    } = body

    const updateData: Record<string, unknown> = {}
    if (totalIncome !== undefined) updateData.totalIncome = totalIncome
    if (taxableIncome !== undefined) updateData.taxableIncome = taxableIncome
    if (taxPayable !== undefined) updateData.taxPayable = taxPayable
    if (taxPaid !== undefined) updateData.taxPaid = taxPaid
    if (refundDue !== undefined) updateData.refundDue = refundDue
    if (caNotes !== undefined) updateData.caNotes = caNotes
    if (internalNotes !== undefined) updateData.internalNotes = internalNotes
    if (acknowledgementNumber !== undefined) updateData.acknowledgementNumber = acknowledgementNumber

    const filing = await prisma.iTRFiling.update({
      where: { id: filingId },
      data: updateData,
    })

    return NextResponse.json({ filing })
  } catch (error) {
    console.error('Error updating filing:', error)
    return NextResponse.json(
      { error: 'Failed to update filing' },
      { status: 500 }
    )
  }
}
