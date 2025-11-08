import styles from '../legal.module.css'

export const metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for the NP Equities website.',
}

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Terms of Use</h1>
          <p className={styles.updated}>Last Updated: January 2025</p>
        </header>

        <div className={styles.content}>
          <p>
            Welcome to the NP Equities website. By accessing or using this site, you agree to comply
            with and be bound by these Terms of Use. If you do not agree, please do not use this
            site.
          </p>

          <h2>Use of This Site</h2>
          <p>
            This website is intended for informational and educational purposes only. The content
            provided does not constitute investment, legal, tax, or other professional advice. You
            should consult with qualified advisors before making any investment decisions.
          </p>

          <h2>No Offer or Solicitation</h2>
          <p>
            Nothing on this website constitutes an offer to sell or a solicitation to buy any
            security, investment product, or advisory service. Any such offer or solicitation will be
            made only through formal offering documents and subject to applicable securities laws.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All content on this site, including text, graphics, logos, and software, is the property
            of NP Equities or its licensors and is protected by copyright, trademark, and other
            intellectual property laws. You may not copy, reproduce, distribute, or create derivative
            works without our prior written permission.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            This site may contain links to third-party websites for your convenience. We do not
            endorse or control these sites and are not responsible for their content or privacy
            practices.
          </p>

          <h2>Disclaimers and Limitation of Liability</h2>
          <p>
            This site and its content are provided &quot;as is&quot; without warranties of any kind. We do not
            warrant the accuracy, completeness, or timeliness of the information provided. To the
            fullest extent permitted by law, we disclaim all liability for any damages arising from
            your use of this site.
          </p>

          <h2>Modifications</h2>
          <p>
            We reserve the right to modify these Terms of Use at any time. Your continued use of this
            site following any changes constitutes acceptance of the revised terms.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms of Use are governed by the laws of the State of New York, without regard to
            its conflict of laws principles.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms of Use should be directed to{' '}
            <a href="mailto:info@npequities.com">info@npequities.com</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
