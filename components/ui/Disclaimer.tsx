/**
 * Disclaimer Component - NP Equities
 *
 * Reusable compliance disclaimer for content pages.
 * Follows industry standards from top-tier PE firms.
 */

import styles from './Disclaimer.module.css'

interface DisclaimerProps {
  variant?: 'default' | 'compact'
  className?: string
}

export default function Disclaimer({ variant = 'default', className = '' }: DisclaimerProps) {
  const defaultText = `Information provided is for illustrative and educational purposes only and does not constitute an offer to sell or a solicitation to buy any security or investment product. Past performance is not indicative of future results. Nothing contained herein should be construed as investment, legal, or tax advice. Prospective investors should consult with their own advisors before making any investment decisions.`

  const compactText = `For illustrative purposes only. Past performance is not indicative of future results.`

  return (
    <div className={`${styles.disclaimer} ${styles[variant]} ${className}`} role="note">
      <p className={styles.text}>{variant === 'compact' ? compactText : defaultText}</p>
    </div>
  )
}
