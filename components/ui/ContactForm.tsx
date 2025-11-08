'use client'

/**
 * ContactForm Component - NP Equities
 *
 * Netlify Forms integration with client-side validation and UX enhancements.
 */

import { useState, FormEvent } from 'react'
import styles from './ContactForm.module.css'

interface FormData {
  name: string
  email: string
  organization: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    organization: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setStatus('submitting')
    setErrorMessage('')

    try {
      // Encode form data for Netlify
      const formEncoded = new URLSearchParams({
        'form-name': 'contact',
        name: formData.name,
        email: formData.email,
        organization: formData.organization || '',
        message: formData.message,
      }).toString()

      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formEncoded,
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setStatus('success')
      setFormData({
        name: '',
        email: '',
        organization: '',
        message: '',
      })
    } catch {
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again or email us directly.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (status === 'success') {
    return (
      <div className={styles.successMessage}>
        <h3 className={styles.successTitle}>Thank you for your message</h3>
        <p className={styles.successText}>
          We have received your inquiry and will respond within 2-3 business days.
        </p>
        <p className={styles.note}>
          Please note: NP Equities does not accept unsolicited investment proposals or business
          plans through this form.
        </p>
        <button onClick={() => setStatus('idle')} className={styles.btnSecondary}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.form}
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      {/* Hidden field for Netlify Forms */}
      <input type="hidden" name="form-name" value="contact" />

      {/* Honeypot field for spam prevention */}
      <div className={styles.honeypot}>
        <label>
          Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
        </label>
      </div>

      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className={styles.input}
          disabled={status === 'submitting'}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className={styles.input}
          disabled={status === 'submitting'}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="organization" className={styles.label}>
          Organization
        </label>
        <input
          type="text"
          id="organization"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          className={styles.input}
          disabled={status === 'submitting'}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className={styles.textarea}
          disabled={status === 'submitting'}
        />
      </div>

      {status === 'error' && <p className={styles.error}>{errorMessage}</p>}

      <button type="submit" disabled={status === 'submitting'} className={styles.btnPrimary}>
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      <p className={styles.disclaimer}>
        By submitting this form, you acknowledge that NP Equities does not accept unsolicited
        investment proposals.
      </p>
    </form>
  )
}
