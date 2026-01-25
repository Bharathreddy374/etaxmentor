import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'

// GET - Fetch bank details
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const bankDetails = await prisma.bankDetails.findUnique({
      where: { userId: payload.userId as string },
    })

    return NextResponse.json({ bankDetails })
  } catch (error) {
    console.error('Error fetching bank details:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bank details' },
      { status: 500 }
    )
  }
}

// POST - Create bank details
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      bankName,
      accountNumber,
      ifscCode,
      accountType,
      accountHolder,
      branchName,
      upiId,
    } = body

    // Validate required fields
    if (!bankName || !accountNumber || !ifscCode || !accountHolder) {
      return NextResponse.json(
        { error: 'Missing required fields: bankName, accountNumber, ifscCode, accountHolder' },
        { status: 400 }
      )
    }

    // Validate IFSC code format
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/
    if (!ifscRegex.test(ifscCode.toUpperCase())) {
      return NextResponse.json(
        { error: 'Invalid IFSC code format' },
        { status: 400 }
      )
    }

    // Check if bank details already exist
    const existing = await prisma.bankDetails.findUnique({
      where: { userId: payload.userId as string },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Bank details already exist. Use PUT to update.' },
        { status: 409 }
      )
    }

    const bankDetails = await prisma.bankDetails.create({
      data: {
        userId: payload.userId as string,
        bankName,
        accountNumber,
        ifscCode: ifscCode.toUpperCase(),
        accountType: accountType || 'SAVINGS',
        accountHolder,
        branchName,
        upiId,
      },
    })

    return NextResponse.json({ bankDetails }, { status: 201 })
  } catch (error) {
    console.error('Error creating bank details:', error)
    return NextResponse.json(
      { error: 'Failed to create bank details' },
      { status: 500 }
    )
  }
}

// PUT - Update bank details
export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      bankName,
      accountNumber,
      ifscCode,
      accountType,
      accountHolder,
      branchName,
      upiId,
    } = body

    // Check if bank details exist
    const existing = await prisma.bankDetails.findUnique({
      where: { userId: payload.userId as string },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Bank details not found. Use POST to create.' },
        { status: 404 }
      )
    }

    // Validate IFSC code format if provided
    if (ifscCode) {
      const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/
      if (!ifscRegex.test(ifscCode.toUpperCase())) {
        return NextResponse.json(
          { error: 'Invalid IFSC code format' },
          { status: 400 }
        )
      }
    }

    const bankDetails = await prisma.bankDetails.update({
      where: { userId: payload.userId as string },
      data: {
        ...(bankName && { bankName }),
        ...(accountNumber && { accountNumber }),
        ...(ifscCode && { ifscCode: ifscCode.toUpperCase() }),
        ...(accountType && { accountType }),
        ...(accountHolder && { accountHolder }),
        ...(branchName !== undefined && { branchName }),
        ...(upiId !== undefined && { upiId }),
        // Reset verification when details change
        isVerified: false,
        verifiedAt: null,
      },
    })

    return NextResponse.json({ bankDetails })
  } catch (error) {
    console.error('Error updating bank details:', error)
    return NextResponse.json(
      { error: 'Failed to update bank details' },
      { status: 500 }
    )
  }
}

// DELETE - Remove bank details
export async function DELETE(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const existing = await prisma.bankDetails.findUnique({
      where: { userId: payload.userId as string },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Bank details not found' },
        { status: 404 }
      )
    }

    await prisma.bankDetails.delete({
      where: { userId: payload.userId as string },
    })

    return NextResponse.json({ message: 'Bank details deleted successfully' })
  } catch (error) {
    console.error('Error deleting bank details:', error)
    return NextResponse.json(
      { error: 'Failed to delete bank details' },
      { status: 500 }
    )
  }
}
