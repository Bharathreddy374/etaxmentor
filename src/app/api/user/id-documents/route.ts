import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyToken } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'

const validDocTypes = [
  'PAN_CARD',
  'AADHAAR_CARD',
  'PASSPORT',
  'DRIVING_LICENSE',
  'VOTER_ID',
  'GST_CERTIFICATE',
  'BUSINESS_REGISTRATION',
  'FORM_16',
  'TAN_CARD',
  'EMPLOYEE_ID_CARD',
]

// GET - Fetch all ID documents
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

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    const whereClause: any = { userId: payload.userId as string }
    if (type && validDocTypes.includes(type)) {
      whereClause.type = type
    }

    const idDocuments = await prisma.idDocument.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ idDocuments })
  } catch (error) {
    console.error('Error fetching ID documents:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ID documents' },
      { status: 500 }
    )
  }
}

// POST - Upload ID document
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

    const formData = await request.formData()
    const file = formData.get('file') as File
    const type = formData.get('type') as string
    const documentNumber = formData.get('documentNumber') as string | null
    const issueDate = formData.get('issueDate') as string | null
    const expiryDate = formData.get('expiryDate') as string | null

    if (!file || !type) {
      return NextResponse.json(
        { error: 'Missing required fields: file, type' },
        { status: 400 }
      )
    }

    if (!validDocTypes.includes(type)) {
      return NextResponse.json(
        { error: `Invalid document type. Must be one of: ${validDocTypes.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    if (!allowedMimeTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, WebP, and PDF are allowed' },
        { status: 400 }
      )
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB limit' },
        { status: 400 }
      )
    }

    // Check if document of this type already exists
    const existing = await prisma.idDocument.findUnique({
      where: {
        userId_type: {
          userId: payload.userId as string,
          type: type as any,
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Document of this type already exists. Delete the existing one first or use a different type.' },
        { status: 409 }
      )
    }

    // Create upload directory
    const uploadDir = path.join(process.cwd(), 'uploads', 'id-documents', payload.userId as string)
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const ext = path.extname(file.name) || '.pdf'
    const fileName = `${type.toLowerCase()}_${timestamp}${ext}`
    const filePath = path.join(uploadDir, fileName)

    // Write file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filePath, buffer)

    // Store relative path in database
    const relativePath = `/uploads/id-documents/${payload.userId}/${fileName}`

    const idDocument = await prisma.idDocument.create({
      data: {
        userId: payload.userId as string,
        type: type as any,
        documentNumber: documentNumber || null,
        fileName,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        path: relativePath,
        issueDate: issueDate ? new Date(issueDate) : null,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
      },
    })

    return NextResponse.json({ idDocument }, { status: 201 })
  } catch (error) {
    console.error('Error uploading ID document:', error)
    return NextResponse.json(
      { error: 'Failed to upload ID document' },
      { status: 500 }
    )
  }
}

// DELETE - Remove ID document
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

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Missing document ID' },
        { status: 400 }
      )
    }

    const document = await prisma.idDocument.findFirst({
      where: {
        id,
        userId: payload.userId as string,
      },
    })

    if (!document) {
      return NextResponse.json(
        { error: 'Document not found' },
        { status: 404 }
      )
    }

    // Only allow deletion of pending documents
    if (document.status === 'VERIFIED') {
      return NextResponse.json(
        { error: 'Cannot delete verified documents. Contact support.' },
        { status: 403 }
      )
    }

    await prisma.idDocument.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Document deleted successfully' })
  } catch (error) {
    console.error('Error deleting ID document:', error)
    return NextResponse.json(
      { error: 'Failed to delete ID document' },
      { status: 500 }
    )
  }
}
