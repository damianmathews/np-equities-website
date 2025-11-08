/**
 * Footer Component - NP Equities
 *
 * Enterprise-grade footer with legal links, contact info, and compliance language.
 */

import Link from 'next/link'
import styles from './Footer.module.css'

const legalLinks = [
  { name: 'Privacy Policy', href: '/legal/privacy' },
  { name: 'Terms of Use', href: '/legal/terms' },
  { name: 'Disclosures', href: '/legal/disclosures' },
]

const quickLinks = [
  { name: 'Approach', href: '/approach' },
  { name: 'Investment Themes', href: '/investment-themes' },
  { name: 'Insights', href: '/insights' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Contact', href: '/contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Company Info */}
          <div className={styles.section}>
            <h3 className={styles.logo}>NP Equities</h3>
            <p className={styles.tagline}>
              Backing Durable Value
            </p>
            <p className={styles.description}>
              A private investment platform focused on operational excellence and disciplined
              capital deployment across select sectors.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className={styles.link}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Contact</h4>
            <address className={styles.address}>
              <p>New York Office</p>
              <p className={styles.muted}>[Address TBD]</p>
              <p className={styles.email}>
                <a href="mailto:info@npequities.com">info@npequities.com</a>
              </p>
            </address>
          </div>

          {/* Legal */}
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Legal</h4>
            <ul className={styles.linkList}>
              {legalLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className={styles.link}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {currentYear} NP Equities. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            Information provided is for illustrative purposes only and does not constitute an offer
            to sell or a solicitation to buy any security or investment product.
          </p>
        </div>
      </div>
    </footer>
  )
}
