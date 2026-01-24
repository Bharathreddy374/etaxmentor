'use client'

import { useState, useEffect, Suspense, useRef } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle, Smartphone, RefreshCw } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import { useAuth } from '@/contexts'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'

interface TwoFAState {
  required: boolean
  userId: string
  sessionId: string
  phoneHint: string
}

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, isAuthenticated, isLoading: authLoading, user, setUser } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState(
    searchParams.get('registered') === 'true' 
      ? 'Registration successful! Please sign in.' 
      : ''
  )
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [captchaToken, setCaptchaToken] = useState<string | null>(null)
  const turnstileRef = useRef<TurnstileInstance>(null)
  
  // 2FA state
  const [twoFA, setTwoFA] = useState<TwoFAState | null>(null)
  const [otp, setOtp] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)

  // Redirect if already authenticated based on role
  useEffect(() => {
    if (!authLoading && isAuthenticated && user) {
      if (user.role === 'ADMIN') {
        router.push('/admin')
      } else if (user.role === 'CA_EXPERT') {
        router.push('/ca')
      } else {
        router.push('/dashboard')
      }
    }
  }, [isAuthenticated, authLoading, router, user])

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})
    setSuccessMessage('')

    // Basic validation
    const newErrors: Record<string, string> = {}
    if (!formData.email) newErrors.email = 'Email is required'
    if (!formData.password) newErrors.password = 'Password is required'
    if (!captchaToken && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
      newErrors.captcha = 'Please complete the CAPTCHA'
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    const result = await login(formData.email, formData.password, captchaToken || undefined)
    
    // Reset captcha on failure
    if (!result.success && !result.requires2FA) {
      turnstileRef.current?.reset()
      setCaptchaToken(null)
    }

    // Check if 2FA is required
    if (result.requires2FA) {
      setTwoFA({
        required: true,
        userId: result.userId!,
        sessionId: result.sessionId!,
        phoneHint: result.phoneHint!
      })
      setResendCooldown(60) // 60 second cooldown before resend
      setIsLoading(false)
      return
    }
    
    if (result.success && result.user) {
      // Role-based redirect
      const role = result.user.role
      if (role === 'ADMIN') {
        router.push('/admin')
      } else if (role === 'CA_EXPERT') {
        router.push('/ca')
      } else {
        router.push('/dashboard')
      }
    } else {
      setErrors({ general: result.error || 'Login failed' })
    }
    
    setIsLoading(false)
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!twoFA || !otp) {
      setErrors({ otp: 'Please enter the OTP' })
      return
    }

    if (otp.length !== 6) {
      setErrors({ otp: 'OTP must be 6 digits' })
      return
    }

    setIsLoading(true)
    setErrors({})

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: twoFA.sessionId,
          otp,
          userId: twoFA.userId,
          action: 'login'
        })
      })

      const data = await response.json()

      if (data.success && data.user) {
        // Update auth context with user
        setUser(data.user)
        
        // Role-based redirect
        const role = data.user.role
        if (role === 'ADMIN') {
          router.push('/admin')
        } else if (role === 'CA_EXPERT') {
          router.push('/ca')
        } else {
          router.push('/dashboard')
        }
      } else {
        setErrors({ otp: data.error || 'Invalid OTP' })
      }
    } catch (error) {
      console.error('OTP verification error:', error)
      setErrors({ otp: 'Failed to verify OTP. Please try again.' })
    }

    setIsLoading(false)
  }

  const handleResendOTP = async () => {
    if (resendCooldown > 0 || !twoFA) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: formData.email, // We'll need user's phone - use stored userId
          userId: twoFA.userId
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setTwoFA({ ...twoFA, sessionId: data.sessionId })
        setResendCooldown(60)
        setSuccessMessage('OTP sent successfully!')
      } else {
        setErrors({ otp: data.error || 'Failed to resend OTP' })
      }
    } catch (error) {
      console.error('Resend OTP error:', error)
      setErrors({ otp: 'Failed to resend OTP' })
    }
    setIsLoading(false)
  }

  // 2FA OTP Verification Step
  if (twoFA?.required) {
    return (
      <div className="min-h-screen flex">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <Link href="/" className="inline-flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">eT</span>
                </div>
                <span className="text-2xl font-bold text-[#1E3A8A]">eTaxMentor</span>
              </Link>
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-[#1E3A8A]" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Identity</h1>
              <p className="text-gray-600">
                Enter the 6-digit code sent to <span className="font-medium">{twoFA.phoneHint}</span>
              </p>
            </div>

            {successMessage && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {successMessage}
              </div>
            )}

            {errors.otp && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {errors.otp}
              </div>
            )}

            <form onSubmit={handleVerifyOTP} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="000000"
                  value={otp}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-4 py-3 text-center text-2xl tracking-widest border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
                  autoFocus
                />
              </div>

              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                Verify & Sign In
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm mb-2">Didn&apos;t receive the code?</p>
              <button
                onClick={handleResendOTP}
                disabled={resendCooldown > 0 || isLoading}
                className="inline-flex items-center gap-2 text-[#1E3A8A] font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>

            <div className="mt-4 text-center">
              <button
                onClick={() => {
                  setTwoFA(null)
                  setOtp('')
                  setErrors({})
                }}
                className="text-gray-500 text-sm hover:text-gray-700"
              >
                ← Back to login
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden lg:flex flex-1 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] items-center justify-center p-12">
          <div className="max-w-lg text-white text-center">
            <div className="w-64 h-64 mx-auto mb-8 bg-white/10 rounded-full flex items-center justify-center">
              <Smartphone className="w-32 h-32 text-white/80" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Two-Factor Authentication</h2>
            <p className="text-blue-100 text-lg">
              We&apos;ve sent a verification code to your phone. 
              This extra step helps keep your account secure.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">eT</span>
              </div>
              <span className="text-2xl font-bold text-[#1E3A8A]">eTaxMentor</span>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to continue to your account</p>
          </div>

          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              {successMessage}
            </div>
          )}

          {errors.general && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address<span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
                />

                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password<span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />

              <button
                type="button"
                aria-label="Toggle password visibility"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-[#1E3A8A] hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* CAPTCHA */}
            {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
              <div className="flex flex-col items-center">
                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                  onSuccess={(token) => setCaptchaToken(token)}
                  onError={() => {
                    setCaptchaToken(null)
                    setErrors(prev => ({ ...prev, captcha: 'CAPTCHA failed. Please try again.' }))
                  }}
                  onExpire={() => {
                    setCaptchaToken(null)
                    setErrors(prev => ({ ...prev, captcha: 'CAPTCHA expired. Please verify again.' }))
                  }}
                  options={{ theme: 'light', size: 'normal' }}
                />
                {errors.captcha && (
                  <p className="text-red-500 text-sm mt-1">{errors.captcha}</p>
                )}
              </div>
            )}

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Sign In
              <ArrowRight className="w-5 h-5" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-[#1E3A8A] font-semibold hover:underline">
                Sign Up
              </Link>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500 mb-4">Or continue with</p>
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden lg:flex flex-1 bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] items-center justify-center p-12">
        <div className="max-w-lg text-white text-center">
          <div className="w-64 h-64 mx-auto mb-8 bg-white/10 rounded-full flex items-center justify-center">
            <Lock className="w-32 h-32 text-white/80" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Secure Tax Filing</h2>
          <p className="text-blue-100 text-lg">
            Your financial data is protected with bank-grade encryption. 
            File your taxes with confidence knowing your information is safe.
          </p>
        </div>
      </div>
    </div>
  )
}

function LoginPageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E3A8A]"></div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginPageFallback />}>
      <LoginForm />
    </Suspense>
  )
}
