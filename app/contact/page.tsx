/**
 * Contact Page - NP Equities
 *
 * Secure contact form with compliance messaging.
 */

import ContactForm from '@/components/ui/ContactForm'
import styles from './page.module.css'

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with NP Equities. We welcome inquiries from companies, intermediaries, and service providers.',
}

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.description}>
            We welcome inquiries from companies, intermediaries, and service providers.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.formWrapper}>
            <ContactForm />
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.infoBlock}>
              <h2 className={styles.infoTitle}>Office</h2>
              <address className={styles.address}>
                <p><strong>New York</strong></p>
                <p>[Address Line 1]</p>
                <p>[Address Line 2]</p>
                <p className={styles.email}>
                  <a href="mailto:info@npequities.com">info@npequities.com</a>
                </p>
              </address>
            </div>

            <div className={styles.infoBlock}>
              <h2 className={styles.infoTitle}>Important Notice</h2>
              <p className={styles.notice}>
                NP Equities does not accept unsolicited investment proposals or business plans
                through this form. This form is intended for general inquiries only.
              </p>
              <p className={styles.notice}>
                Information submitted via this form is subject to our{' '}
                <a href="/legal/privacy">Privacy Policy</a>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
