import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch user details by ID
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

    const userId = resolvedParams.id

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        emailVerified: true,
        phoneVerified: true,
        twoFactorEnabled: true,
        image: true,
        createdAt: true,
        updatedAt: true,
        bankDetails: {
          select: {
            bankName: true,
            accountNumber: true,
            ifscCode: true,
            isVerified: true,
          },
        },
        idDocuments: {
          select: {
            id: true,
            type: true,
            documentNumber: true,
            status: true,
            createdAt: true,
          },
        },
        itrFilings: {
          select: {
            id: true,
            itrType: true,
            assessmentYear: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        gstFilings: {
          select: {
            id: true,
            returnType: true,
            period: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        transactions: {
          select: {
            id: true,
            amount: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        tickets: {
          select: {
            id: true,
            subject: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
        logs: {
          select: {
            id: true,
            action: true,
            description: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get counts
    const filingsCount = await prisma.iTRFiling.count({ where: { userId } })
    const gstFilingsCount = await prisma.gSTFiling.count({ where: { userId } })
    const transactionsCount = await prisma.transaction.count({ where: { userId } })
    const totalSpent = await prisma.transaction.aggregate({
      where: { userId, status: 'COMPLETED' },
      _sum: { amount: true },
    })

    return NextResponse.json({
      user,
      stats: {
        totalFilings: filingsCount + gstFilingsCount,
        totalTransactions: transactionsCount,
        totalSpent: totalSpent._sum.amount || 0,
      },
    })
  } catch (error) {
    console.error('Error fetching user details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user details' },
      { status: 500 }
    )
  }
}

// PUT - Update user details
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

    const userId = resolvedParams.id
    const body = await request.json()
    const { name, email, phone, role, status } = body

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(phone !== undefined && { phone }),
        ...(role && { role }),
        ...(status && { status }),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
      },
    })

    // Log the action
    await prisma.activityLog.create({
      data: {
        userId: decoded.userId,
        action: 'ADMIN_ACTION',
        description: `Admin updated user ${updatedUser.email}`,
        metadata: { targetUserId: userId, changes: body, actionType: 'USER_UPDATE' },
      },
    })

    return NextResponse.json({ user: updatedUser })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    )
  }
}

// DELETE - Delete/suspend user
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

    // Check if user is admin
    const adminUser = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { role: true },
    })

    if (adminUser?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const userId = resolvedParams.id
    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action') || 'suspend'

    if (action === 'suspend') {
      await prisma.user.update({
        where: { id: userId },
        data: { status: 'SUSPENDED' },
      })

      await prisma.activityLog.create({
        data: {
          userId: decoded.userId,
          action: 'ADMIN_ACTION',
          description: `Admin suspended user ${userId}`,
          metadata: { targetUserId: userId, actionType: 'USER_SUSPENDED' },
        },
      })

      return NextResponse.json({ message: 'User suspended successfully' })
    } else if (action === 'activate') {
      await prisma.user.update({
        where: { id: userId },
        data: { status: 'ACTIVE' },
      })

      await prisma.activityLog.create({
        data: {
          userId: decoded.userId,
          action: 'ADMIN_ACTION',
          description: `Admin activated user ${userId}`,
          metadata: { targetUserId: userId, actionType: 'USER_ACTIVATED' },
        },
      })

      return NextResponse.json({ message: 'User activated successfully' })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('Error managing user:', error)
    return NextResponse.json(
      { error: 'Failed to manage user' },
      { status: 500 }
    )
  }
}
