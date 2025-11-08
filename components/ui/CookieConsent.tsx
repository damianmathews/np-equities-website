'use client'

/**
 * Cookie Consent Component - NP Equities
 *
 * Lightweight, privacy-respecting consent banner for analytics.
 * GDPR/CCPA-aware.
 */

import { useState, useEffect } from 'react'
import styles from './CookieConsent.module.css'

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('np-cookie-consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('np-cookie-consent', 'accepted')
    setIsVisible(false)
    // Initialize analytics here when ready
    // Example: window.gtag('consent', 'update', { analytics_storage: 'granted' })
  }

  const handleDecline = () => {
    localStorage.setItem('np-cookie-consent', 'declined')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className={styles.banner} role="region" aria-label="Cookie consent">
      <div className={styles.content}>
        <p className={styles.text}>
          We use cookies to analyze site usage and improve your experience. By continuing to use
          this site, you consent to our use of cookies.{' '}
          <a href="/legal/privacy" className={styles.link}>
            Privacy Policy
          </a>
        </p>
        <div className={styles.actions}>
          <button onClick={handleDecline} className={styles.btnSecondary}>
            Decline
          </button>
          <button onClick={handleAccept} className={styles.btnPrimary}>
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
