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
    const { searchParams } = new URL(request.url)
    const filingType = searchParams.get('type') // 'ITR' or 'GST'

    // Try ITR filing first (or if explicitly requested)
    if (filingType !== 'GST') {
      const itrFiling = await prisma.iTRFiling.findFirst({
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

      if (itrFiling) {
        // Get documents for this filing's user
        const documents = await prisma.document.findMany({
          where: { userId: itrFiling.userId },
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
          success: true,
          filing: {
            ...itrFiling,
            type: 'ITR',
            filingType: itrFiling.itrType,
            documents: documents.map(d => ({
              id: d.id,
              documentType: d.type,
              fileName: d.originalName || d.fileName,
              fileUrl: d.path,
              uploadedAt: d.createdAt,
              status: d.status,
            })),
          },
        })
      }
    }

    // Try GST filing
    const gstFiling = await prisma.gSTFiling.findFirst({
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

    if (gstFiling) {
      // Get documents for this filing's user
      const documents = await prisma.document.findMany({
        where: { userId: gstFiling.userId },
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
        success: true,
        filing: {
          ...gstFiling,
          type: 'GST',
          filingType: gstFiling.returnType,
          documents: documents.map(d => ({
            id: d.id,
            documentType: d.type,
            fileName: d.originalName || d.fileName,
            fileUrl: d.path,
            uploadedAt: d.createdAt,
            status: d.status,
          })),
        },
      })
    }

    return NextResponse.json({ error: 'Filing not found' }, { status: 404 })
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

    const {
      totalIncome,
      taxableIncome,
      taxPayable,
      taxPaid,
      refundDue,
      caNotes,
      internalNotes,
      acknowledgementNumber,
      filingType, // 'ITR' or 'GST'
    } = body

    // Try ITR filing first
    const existingITR = await prisma.iTRFiling.findFirst({
      where: {
        id: filingId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
    })

    if (existingITR) {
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

      return NextResponse.json({ success: true, filing })
    }

    // Try GST filing
    const existingGST = await prisma.gSTFiling.findFirst({
      where: {
        id: filingId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
    })

    if (existingGST) {
      const updateData: Record<string, unknown> = {}
      if (taxPayable !== undefined) updateData.taxPayable = taxPayable
      if (caNotes !== undefined) updateData.caNotes = caNotes
      if (internalNotes !== undefined) updateData.internalNotes = internalNotes
      if (acknowledgementNumber !== undefined) updateData.acknowledgmentNo = acknowledgementNumber

      const filing = await prisma.gSTFiling.update({
        where: { id: filingId },
        data: updateData,
      })

      return NextResponse.json({ success: true, filing })
    }

    return NextResponse.json({ error: 'Filing not found' }, { status: 404 })
  } catch (error) {
    console.error('Error updating filing:', error)
    return NextResponse.json(
      { error: 'Failed to update filing' },
      { status: 500 }
    )
  }
}
