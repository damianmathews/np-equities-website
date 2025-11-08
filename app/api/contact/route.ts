/**
 * Contact Form API Route - NP Equities
 *
 * Serverless handler with rate limiting, validation, and spam prevention.
 * In production, integrate with email service (SendGrid, AWS SES, etc.)
 */

import { NextRequest, NextResponse } from 'next/server'

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = 5 // max requests
  const window = 60 * 60 * 1000 // 1 hour

  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + window })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Get IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const { name, email, organization, message } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    if (typeof name !== 'string' || name.length < 2 || name.length > 100) {
      return NextResponse.json({ error: 'Invalid name.' }, { status: 400 })
    }

    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    if (typeof message !== 'string' || message.length < 10 || message.length > 2000) {
      return NextResponse.json({ error: 'Message must be between 10 and 2000 characters.' }, { status: 400 })
    }

    // In production, send email via SendGrid, AWS SES, etc.
    // Example:
    // await sendEmail({
    //   to: 'info@npequities.com',
    //   from: 'noreply@npequities.com',
    //   subject: `Contact Form: ${name}`,
    //   text: `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'N/A'}\n\nMessage:\n${message}`,
    // })

    // For now, just log (in production, replace with actual email service)
    console.log('Contact form submission:', { name, email, organization, message })

    return NextResponse.json({ success: true, message: 'Your message has been sent successfully.' })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'An error occurred. Please try again later.' }, { status: 500 })
  }
}
