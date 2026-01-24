import { NextRequest, NextResponse } from 'next/server'
import { loginUser, validateCredentials } from '@/lib/auth'
import { loginSchema } from '@/lib/validations'
import { cookies } from 'next/headers'
import { verifyCaptcha } from '@/lib/captcha'
import { sendOTP } from '@/lib/sms'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate input
    const validatedData = loginSchema.safeParse(body)
    
    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }
    
    const { email, password, captchaToken } = validatedData.data
    
    // Verify CAPTCHA
    if (process.env.TURNSTILE_SECRET_KEY) {
      const captchaResult = await verifyCaptcha(captchaToken || '')
      if (!captchaResult.success) {
        return NextResponse.json(
          { error: captchaResult.error || 'CAPTCHA verification failed' },
          { status: 400 }
        )
      }
    }
    
    // First validate credentials without creating session
    const validationResult = await validateCredentials(email, password)
    
    // Check if 2FA is enabled for this user
    if (validationResult.user.twoFactorEnabled && validationResult.user.phone) {
      // Send OTP to user's phone
      const otpResult = await sendOTP(validationResult.user.phone)
      
      if (!otpResult.success) {
        return NextResponse.json(
          { error: otpResult.error || 'Failed to send OTP' },
          { status: 500 }
        )
      }
      
      // Return 2FA required response (don't complete login yet)
      return NextResponse.json({
        requires2FA: true,
        userId: validationResult.user.id,
        sessionId: otpResult.sessionId,
        phoneHint: `******${validationResult.user.phone.slice(-4)}`,
        message: 'OTP sent to your registered phone number'
      }, { status: 200 })
    }
    
    // No 2FA - proceed with normal login
    const { user, token } = await loginUser(email, password)
    
    // Set auth cookie
    const cookieStore = await cookies()
    cookieStore.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    })
    
    return NextResponse.json(
      { 
        message: 'Login successful', 
        user 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Login error:', error)
    
    if (error instanceof Error) {
      if (error.message.includes('Invalid email or password')) {
        return NextResponse.json(
          { error: 'Invalid email or password' },
          { status: 401 }
        )
      }
      if (error.message.includes('suspended')) {
        return NextResponse.json(
          { error: 'Your account has been suspended. Please contact support.' },
          { status: 403 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Login failed. Please try again.' },
      { status: 500 }
    )
  }
}
