import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch document requests for a client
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

    const requests = await prisma.documentRequest.findMany({
      where: {
        userId: clientId,
        requestedById: decoded.userId,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ requests })
  } catch (error) {
    console.error('Error fetching document requests:', error)
    return NextResponse.json(
      { error: 'Failed to fetch document requests' },
      { status: 500 }
    )
  }
}

// POST - Create a new document request
export async function POST(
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
    const body = await request.json()
    const { documentType, message } = body

    if (!documentType) {
      return NextResponse.json(
        { error: 'Document type is required' },
        { status: 400 }
      )
    }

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

    const documentRequest = await prisma.documentRequest.create({
      data: {
        userId: clientId,
        requestedById: decoded.userId,
        documentType,
        message: message || null,
        status: 'PENDING',
      },
    })

    // TODO: Send notification to client about document request

    return NextResponse.json({ request: documentRequest }, { status: 201 })
  } catch (error) {
    console.error('Error creating document request:', error)
    return NextResponse.json(
      { error: 'Failed to create document request' },
      { status: 500 }
    )
  }
}
