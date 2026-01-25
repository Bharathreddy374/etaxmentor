import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch client details by ID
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

    const clientId = resolvedParams.id

    // For CA experts, verify this client has filings assigned to them
    // For admins, allow access to any client
    if (decoded.role === 'CA_EXPERT') {
      const hasAssignedFilings = await prisma.iTRFiling.findFirst({
        where: {
          userId: clientId,
          assignedCAId: decoded.userId,
        },
      })

      // Also check GST filings
      const hasAssignedGSTFilings = await prisma.gSTFiling.findFirst({
        where: {
          userId: clientId,
          assignedCAId: decoded.userId,
        },
      })

      if (!hasAssignedFilings && !hasAssignedGSTFilings) {
        return NextResponse.json({ error: 'Client not found or not assigned to you' }, { status: 404 })
      }
    }

    // Get client details
    const client = await prisma.user.findUnique({
      where: { id: clientId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        idDocuments: {
          where: { type: 'PAN_CARD' },
          select: {
            documentNumber: true,
          },
          take: 1,
        },
      },
    })

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }

    // Get client's ITR filings assigned to this CA
    const itrFilings = await prisma.iTRFiling.findMany({
      where: {
        userId: clientId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
      select: {
        id: true,
        itrType: true,
        assessmentYear: true,
        financialYear: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    // Get client's GST filings assigned to this CA
    const gstFilings = await prisma.gSTFiling.findMany({
      where: {
        userId: clientId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
      select: {
        id: true,
        returnType: true,
        gstin: true,
        period: true,
        financialYear: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    // Combine and format filings
    const filings = [
      ...itrFilings.map(f => ({
        id: f.id,
        type: 'ITR' as const,
        filingType: f.itrType,
        assessmentYear: f.assessmentYear,
        financialYear: f.financialYear,
        status: f.status,
        createdAt: f.createdAt,
        updatedAt: f.updatedAt,
      })),
      ...gstFilings.map(f => ({
        id: f.id,
        type: 'GST' as const,
        filingType: f.returnType,
        gstin: f.gstin,
        period: f.period,
        financialYear: f.financialYear,
        status: f.status,
        createdAt: f.createdAt,
        updatedAt: f.updatedAt,
      })),
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Get client's documents
    const documentsData = await prisma.document.findMany({
      where: {
        userId: clientId,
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

    // Format documents for frontend
    const documents = documentsData.map(doc => ({
      id: doc.id,
      documentType: doc.type,
      fileName: doc.originalName || doc.fileName,
      fileUrl: doc.path,
      uploadedAt: doc.createdAt,
      status: doc.status,
    }))

    return NextResponse.json({
      success: true,
      client: {
        ...client,
        pan: client.idDocuments?.[0]?.documentNumber || null,
        filings,
        documents,
      },
    })
  } catch (error) {
    console.error('Error fetching client details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch client details' },
      { status: 500 }
    )
  }
}
