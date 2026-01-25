import { NextRequest, NextResponse } from 'next/server'
import { sendOTP, sendVoiceOTP } from '@/lib/sms'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber, userId, type = 'sms' } = body

    if (!phoneNumber) {
      return NextResponse.json(
        { success: false, error: 'Phone number is required' },
        { status: 400 }
      )
    }

    // Clean phone number
    const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10)

    if (cleanPhone.length !== 10) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit phone number' },
        { status: 400 }
      )
    }

    // If userId is provided, verify the phone belongs to the user
    if (userId) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { phone: true }
      })

      if (!user) {
        return NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 404 }
        )
      }

      // Check if phone number matches (allowing for formatting differences)
      const userPhone = user.phone?.replace(/\D/g, '').slice(-10)
      if (userPhone && userPhone !== cleanPhone) {
        return NextResponse.json(
          { success: false, error: 'Phone number does not match your account' },
          { status: 400 }
        )
      }
    }

    // Send OTP via SMS or Voice
    const result = type === 'voice' 
      ? await sendVoiceOTP(cleanPhone)
      : await sendOTP(cleanPhone)

    if (result.success && result.sessionId) {
      // Store session ID in a way that can be retrieved later
      // For security, we'll return it encrypted or store in session
      return NextResponse.json({
        success: true,
        sessionId: result.sessionId,
        message: type === 'voice' 
          ? 'You will receive a call with your OTP shortly'
          : 'OTP sent successfully to your phone'
      })
    } else {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to send OTP' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Send OTP error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send OTP. Please try again.' },
      { status: 500 }
    )
  }
}
