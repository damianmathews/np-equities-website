import styles from '../legal.module.css'

export const metadata = {
  title: 'Privacy Policy',
  description: 'NP Equities privacy policy and data protection practices.',
}

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last Updated: January 2025</p>
        </header>

        <div className={styles.content}>
          <p>
            <strong>NP Equities</strong> (&quot;NP Equities,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your
            privacy. This Privacy Policy describes how we collect, use, and protect information when
            you visit our website or communicate with us.
          </p>

          <h2>Information We Collect</h2>
          <p>
            We may collect personal information you provide directly, such as your name, email
            address, organization, and message content when you submit inquiries via our contact form.
            We also collect certain technical information automatically, including IP address, browser
            type, pages visited, and time spent on the site.
          </p>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and communicate with you</li>
            <li>Improve our website and services</li>
            <li>Analyze site usage and traffic patterns</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell or rent your personal information. We may share information with trusted
            service providers who assist us in operating our website and conducting our business,
            subject to confidentiality obligations. We may also disclose information when required by
            law or to protect our rights.
          </p>

          <h2>Cookies and Analytics</h2>
          <p>
            We use cookies and similar technologies to enhance your experience and analyze site
            usage. You may disable cookies through your browser settings, though this may affect site
            functionality.
          </p>

          <h2>Data Security</h2>
          <p>
            We implement reasonable security measures to protect your information. However, no method
            of transmission over the internet is 100% secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>Your Rights</h2>
          <p>
            Depending on your jurisdiction, you may have rights to access, correct, or delete your
            personal information. To exercise these rights, please contact us at{' '}
            <a href="mailto:info@npequities.com">info@npequities.com</a>.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with an updated &quot;Last Updated&quot; date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:info@npequities.com">info@npequities.com</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
