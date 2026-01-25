import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch CA's clients (users with assigned filings)
export async function GET(request: NextRequest) {
  try {
    const decoded = await verifyRequestToken(request)
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (decoded.role !== 'CA_EXPERT' && decoded.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')

    // Get all ITR filings assigned to this CA with user details
    const itrFilings = await prisma.iTRFiling.findMany({
      where: {
        assignedCAId: decoded.userId,
      },
      include: {
        user: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })

    // Get all GST filings assigned to this CA with user details
    const gstFilings = await prisma.gSTFiling.findMany({
      where: {
        assignedCAId: decoded.userId,
      },
      include: {
        user: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })

    // Combine and deduplicate clients from both ITR and GST filings
    const clientMap = new Map()
    
    itrFilings.forEach(filing => {
      const existingClient = clientMap.get(filing.userId)
      if (existingClient) {
        existingClient.itrFilings.push({
          id: filing.id,
          itrType: filing.itrType,
          assessmentYear: filing.assessmentYear,
          financialYear: filing.financialYear,
          status: filing.status,
          createdAt: filing.createdAt,
          updatedAt: filing.updatedAt,
        })
      } else {
        clientMap.set(filing.userId, {
          id: filing.user.id,
          name: filing.user.name,
          email: filing.user.email,
          phone: filing.user.phone,
          itrFilings: [{
            id: filing.id,
            itrType: filing.itrType,
            assessmentYear: filing.assessmentYear,
            financialYear: filing.financialYear,
            status: filing.status,
            createdAt: filing.createdAt,
            updatedAt: filing.updatedAt,
          }],
          gstFilings: [],
        })
      }
    })

    gstFilings.forEach(filing => {
      const existingClient = clientMap.get(filing.userId)
      if (existingClient) {
        existingClient.gstFilings.push({
          id: filing.id,
          returnType: filing.returnType,
          gstin: filing.gstin,
          period: filing.period,
          financialYear: filing.financialYear,
          status: filing.status,
          createdAt: filing.createdAt,
          updatedAt: filing.updatedAt,
        })
      } else {
        clientMap.set(filing.userId, {
          id: filing.user.id,
          name: filing.user.name,
          email: filing.user.email,
          phone: filing.user.phone,
          itrFilings: [],
          gstFilings: [{
            id: filing.id,
            returnType: filing.returnType,
            gstin: filing.gstin,
            period: filing.period,
            financialYear: filing.financialYear,
            status: filing.status,
            createdAt: filing.createdAt,
            updatedAt: filing.updatedAt,
          }],
        })
      }
    })

    let clients = Array.from(clientMap.values())

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase()
      clients = clients.filter(client => 
        client.name?.toLowerCase().includes(searchLower) ||
        client.email?.toLowerCase().includes(searchLower) ||
        client.phone?.includes(search)
      )
    }

    // Calculate stats from both ITR and GST filings
    const allFilings = [...itrFilings, ...gstFilings]
    const stats = {
      totalClients: clients.length,
      activeFilings: allFilings.filter(f => 
        !['COMPLETED', 'REJECTED', 'FILED'].includes(f.status)
      ).length,
      completedFilings: allFilings.filter(f => 
        ['COMPLETED', 'FILED'].includes(f.status)
      ).length,
      pendingDocuments: allFilings.filter(f => 
        f.status === 'DOCUMENTS_PENDING'
      ).length,
      itrCount: itrFilings.length,
      gstCount: gstFilings.length,
    }

    return NextResponse.json({ success: true, clients, stats })
  } catch (error) {
    console.error('Error fetching CA clients:', error)
    return NextResponse.json(
      { error: 'Failed to fetch clients' },
      { status: 500 }
    )
  }
}
