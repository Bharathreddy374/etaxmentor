import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRequestToken } from '@/lib/auth'

// GET - Fetch platform settings
export async function GET(request: NextRequest) {
  try {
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

    // Fetch platform settings
    const settings = await prisma.platformSetting.findMany({
      orderBy: { category: 'asc' },
    })

    // Group settings by category
    const groupedSettings: Record<string, Record<string, string>> = {}
    settings.forEach(setting => {
      if (!groupedSettings[setting.category]) {
        groupedSettings[setting.category] = {}
      }
      groupedSettings[setting.category][setting.key] = setting.value
    })

    // Get platform stats for display
    const stats = {
      totalUsers: await prisma.user.count({ where: { role: 'USER' } }),
      totalCAs: await prisma.user.count({ where: { role: 'CA_EXPERT' } }),
      totalFilings: await prisma.iTRFiling.count(),
      activeTickets: await prisma.ticket.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
    }

    return NextResponse.json({
      success: true,
      settings: groupedSettings,
      stats,
    })
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

// PUT - Update platform settings
export async function PUT(request: NextRequest) {
  try {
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

    const body = await request.json()
    const { settings } = body

    // Update each setting
    const updates = []
    for (const [category, categorySettings] of Object.entries(settings as Record<string, Record<string, string>>)) {
      for (const [settingKey, value] of Object.entries(categorySettings)) {
        // Use category_settingKey as the unique key
        const uniqueKey = `${category}_${settingKey}`
        updates.push(
          prisma.platformSetting.upsert({
            where: {
              key: uniqueKey,
            },
            update: { value: String(value) },
            create: { category, key: uniqueKey, value: String(value) },
          })
        )
      }
    }

    await prisma.$transaction(updates)

    // Log the action
    await prisma.activityLog.create({
      data: {
        userId: decoded.userId,
        action: 'ADMIN_ACTION',
        description: 'Admin updated platform settings',
        metadata: { settingsUpdated: Object.keys(settings), actionType: 'SETTINGS_UPDATED' },
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Settings updated successfully',
    })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}
