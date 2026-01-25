/**
 * Cloudflare Turnstile CAPTCHA verification utility
 */

interface TurnstileVerifyResponse {
  success: boolean
  'error-codes'?: string[]
  challenge_ts?: string
  hostname?: string
}

/**
 * Verify a Turnstile CAPTCHA token server-side
 * @param token - The token from the client-side Turnstile widget
 * @returns Promise<{ success: boolean; error?: string }>
 */
export async function verifyCaptcha(token: string): Promise<{ success: boolean; error?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY

  // If no secret key configured, skip verification in development
  if (!secretKey) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('CAPTCHA verification skipped: TURNSTILE_SECRET_KEY not configured')
      return { success: true }
    }
    return { success: false, error: 'CAPTCHA not configured' }
  }

  if (!token) {
    return { success: false, error: 'CAPTCHA token is required' }
  }

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }),
    })

    const data: TurnstileVerifyResponse = await response.json()

    if (data.success) {
      return { success: true }
    }

    // Map error codes to user-friendly messages
    const errorMessages: Record<string, string> = {
      'missing-input-secret': 'Server configuration error',
      'invalid-input-secret': 'Server configuration error',
      'missing-input-response': 'Please complete the CAPTCHA',
      'invalid-input-response': 'CAPTCHA verification failed. Please try again.',
      'bad-request': 'Invalid request',
      'timeout-or-duplicate': 'CAPTCHA expired. Please try again.',
      'internal-error': 'Verification service error. Please try again.',
    }

    const errorCode = data['error-codes']?.[0] || 'unknown'
    const errorMessage = errorMessages[errorCode] || 'CAPTCHA verification failed'

    return { success: false, error: errorMessage }
  } catch (error) {
    console.error('CAPTCHA verification error:', error)
    return { success: false, error: 'Failed to verify CAPTCHA. Please try again.' }
  }
}
