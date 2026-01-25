/**
 * 2Factor.in SMS OTP Service
 * Documentation: https://2factor.in/api-docs
 */

const TWOFACTOR_API_KEY = process.env.TWOFACTOR_API_KEY

interface SendOTPResponse {
  Status: string
  Details: string
}

interface VerifyOTPResponse {
  Status: string
  Details: string
}

/**
 * Send OTP to a phone number using 2Factor.in SMS
 * @param phoneNumber - 10-digit Indian mobile number (without +91)
 * @returns Session ID for verification
 */
export async function sendOTP(phoneNumber: string): Promise<{ success: boolean; sessionId?: string; error?: string }> {
  if (!TWOFACTOR_API_KEY) {
    console.error('TWOFACTOR_API_KEY not configured')
    return { success: false, error: 'SMS service not configured' }
  }

  // Clean phone number - remove +91, spaces, etc.
  const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10)
  
  if (cleanPhone.length !== 10) {
    return { success: false, error: 'Invalid phone number' }
  }

  try {
    // Using the SMS OTP endpoint with AUTOGEN
    // AUTOGEN sends via SMS by default
    // If voice is being sent, check your 2Factor.in dashboard settings
    const url = `https://2factor.in/API/V1/${TWOFACTOR_API_KEY}/SMS/${cleanPhone}/AUTOGEN`
    
    console.log('Sending SMS OTP to:', cleanPhone)
    
    const response = await fetch(url, { 
      method: 'GET',
    })

    const data: SendOTPResponse = await response.json()
    console.log('2Factor SMS response:', data)

    if (data.Status === 'Success') {
      return { success: true, sessionId: data.Details }
    } else {
      console.error('2Factor OTP send failed:', data)
      return { success: false, error: data.Details || 'Failed to send OTP' }
    }
  } catch (error) {
    console.error('2Factor API error:', error)
    return { success: false, error: 'Failed to send OTP. Please try again.' }
  }
}

/**
 * Verify OTP using session ID from sendOTP
 * @param sessionId - Session ID returned from sendOTP
 * @param otp - 6-digit OTP entered by user
 */
export async function verifyOTP(sessionId: string, otp: string): Promise<{ success: boolean; error?: string }> {
  if (!TWOFACTOR_API_KEY) {
    return { success: false, error: 'SMS service not configured' }
  }

  if (!sessionId || !otp) {
    return { success: false, error: 'Session ID and OTP are required' }
  }

  // Clean OTP
  const cleanOTP = otp.replace(/\D/g, '')
  
  if (cleanOTP.length !== 6) {
    return { success: false, error: 'OTP must be 6 digits' }
  }

  try {
    const response = await fetch(
      `https://2factor.in/API/V1/${TWOFACTOR_API_KEY}/SMS/VERIFY/${sessionId}/${cleanOTP}`,
      { method: 'GET' }
    )

    const data: VerifyOTPResponse = await response.json()

    if (data.Status === 'Success' && data.Details === 'OTP Matched') {
      return { success: true }
    } else {
      return { success: false, error: data.Details || 'Invalid OTP' }
    }
  } catch (error) {
    console.error('2Factor verify error:', error)
    return { success: false, error: 'Failed to verify OTP. Please try again.' }
  }
}

/**
 * Send OTP via Voice Call (fallback)
 * @param phoneNumber - 10-digit Indian mobile number
 */
export async function sendVoiceOTP(phoneNumber: string): Promise<{ success: boolean; sessionId?: string; error?: string }> {
  if (!TWOFACTOR_API_KEY) {
    return { success: false, error: 'SMS service not configured' }
  }

  const cleanPhone = phoneNumber.replace(/\D/g, '').slice(-10)
  
  if (cleanPhone.length !== 10) {
    return { success: false, error: 'Invalid phone number' }
  }

  try {
    const response = await fetch(
      `https://2factor.in/API/V1/${TWOFACTOR_API_KEY}/VOICE/${cleanPhone}/AUTOGEN`,
      { method: 'GET' }
    )

    const data: SendOTPResponse = await response.json()

    if (data.Status === 'Success') {
      return { success: true, sessionId: data.Details }
    } else {
      return { success: false, error: data.Details || 'Failed to send voice OTP' }
    }
  } catch (error) {
    console.error('2Factor Voice API error:', error)
    return { success: false, error: 'Failed to send voice OTP' }
  }
}
