import { NextRequest, NextResponse } from 'next/server'
import { verifyOTP } from '@/lib/sms'
import { prisma } from '@/lib/prisma'
import { createToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { sessionId, otp, userId, action } = body

    if (!sessionId || !otp) {
      return NextResponse.json(
        { success: false, error: 'Session ID and OTP are required' },
        { status: 400 }
      )
    }

    // Verify OTP with 2Factor.in
    const result = await verifyOTP(sessionId, otp)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Invalid OTP' },
        { status: 400 }
      )
    }

    // OTP verified successfully
    // Handle different actions based on context

    if (action === 'login' && userId) {
      // Complete 2FA login - generate JWT token
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          phone: true,
        }
      })

      if (!user) {
        return NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 404 }
        )
      }

      // Generate JWT token
      const token = await createToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      })

      // Create response with token
      const response = NextResponse.json({
        success: true,
        message: '2FA verification successful',
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        token
      })

      // Set token as HTTP-only cookie (must match what proxy.ts expects)
      response.cookies.set('auth-token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      })

      return response
    }

    if (action === 'enable2fa' && userId) {
      // Enable 2FA for user
      await prisma.user.update({
        where: { id: userId },
        data: { twoFactorEnabled: true }
      })

      return NextResponse.json({
        success: true,
        message: '2FA has been enabled for your account'
      })
    }

    if (action === 'verifyPhone' && userId) {
      // Mark phone as verified
      await prisma.user.update({
        where: { id: userId },
        data: { phoneVerified: new Date() }
      })

      return NextResponse.json({
        success: true,
        message: 'Phone number verified successfully'
      })
    }

    // Default response for general OTP verification
    return NextResponse.json({
      success: true,
      message: 'OTP verified successfully'
    })

  } catch (error) {
    console.error('Verify OTP error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to verify OTP. Please try again.' },
      { status: 500 }
    )
  }
}
