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

    // Verify this client has filings assigned to this CA
    const hasAssignedFilings = await prisma.iTRFiling.findFirst({
      where: {
        userId: clientId,
        assignedCAId: decoded.userId,
      },
    })

    if (!hasAssignedFilings && decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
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

    // Get client's filings assigned to this CA
    const filings = await prisma.iTRFiling.findMany({
      where: {
        userId: clientId,
        ...(decoded.role !== 'ADMIN' && { assignedCAId: decoded.userId }),
      },
      select: {
        id: true,
        filingType: true,
        assessmentYear: true,
        financialYear: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    // Get client's documents
    const documents = await prisma.document.findMany({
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

    return NextResponse.json({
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
