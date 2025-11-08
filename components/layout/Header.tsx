'use client'

/**
 * Header Component - NP Equities
 *
 * Sticky top navigation with enterprise-grade UX.
 * Desktop: Horizontal nav with dropdowns
 * Mobile: Hamburger menu
 */

import Link from 'next/link'
import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Approach', href: '/approach' },
  { name: 'Investment Themes', href: '/investment-themes' },
  { name: 'Team', href: '/team' },
  { name: 'Insights', href: '/insights' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className="container">
          <div className={styles.headerInner}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoText}>NP Equities</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className={styles.nav} aria-label="Main navigation">
              <ul className={styles.navList}>
                {navigation.map(item => (
                  <li key={item.name}>
                    <Link href={item.href} className={styles.navLink}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Investor Login (placeholder, disabled) */}
            <div className={styles.actions}>
              <button className={styles.investorBtn} disabled aria-label="Investor login (coming soon)">
                Investor Login
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={styles.mobileToggle}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className={styles.hamburger}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <nav aria-label="Mobile navigation">
              <ul className={styles.mobileNavList}>
                {navigation.map(item => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
