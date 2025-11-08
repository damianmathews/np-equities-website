import styles from '../legal.module.css'

export const metadata = {
  title: 'Disclosures',
  description: 'Important disclosures and disclaimers for NP Equities.',
}

export default function DisclosuresPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Disclosures</h1>
          <p className={styles.updated}>Last Updated: January 2025</p>
        </header>

        <div className={styles.content}>
          <h2>General Disclosures</h2>
          <p>
            The information provided on this website is for illustrative and educational purposes
            only. It does not constitute an offer to sell or a solicitation to buy any security,
            investment product, or advisory service. Any such offer or solicitation will be made only
            through formal offering documents, subscription agreements, and other materials subject to
            applicable securities laws.
          </p>

          <h2>No Investment Advice</h2>
          <p>
            Nothing contained on this website should be construed as investment, legal, tax, or
            accounting advice. Prospective investors should consult with their own qualified advisors
            before making any investment decisions.
          </p>

          <h2>Past Performance</h2>
          <p>
            Any references to past performance, whether historical or hypothetical, are not indicative
            of future results. Investment performance can fluctuate, and there is no guarantee that
            any investment will achieve its objectives or avoid losses.
          </p>

          <h2>Forward-Looking Statements</h2>
          <p>
            Certain statements on this website may constitute forward-looking statements based on
            current expectations and assumptions. These statements involve risks, uncertainties, and
            other factors that may cause actual results to differ materially from those expressed or
            implied.
          </p>

          <h2>Case Studies and Examples</h2>
          <p>
            Case studies and investment examples presented on this site are for illustrative purposes
            only. They represent selected transactions and may not be representative of all
            investments. Results portrayed should not be considered typical, and individual
            experiences may vary significantly.
          </p>

          <h2>Risk Factors</h2>
          <p>
            Private equity investments involve substantial risks, including but not limited to:
          </p>
          <ul>
            <li>Loss of capital</li>
            <li>Illiquidity and extended holding periods</li>
            <li>Lack of diversification</li>
            <li>Leverage and market volatility</li>
            <li>Operational and execution risks</li>
          </ul>
          <p>
            Investors should carefully review all offering materials and consider whether an
            investment is suitable for their financial situation and risk tolerance.
          </p>

          <h2>Confidentiality</h2>
          <p>
            Information on this website is confidential and proprietary. Unauthorized use,
            reproduction, or distribution is prohibited.
          </p>

          <h2>Regulatory Status</h2>
          <p>
            NP Equities is a private investment platform. This website is not intended for
            distribution in any jurisdiction where such distribution would be contrary to local laws
            or regulations.
          </p>

          <h2>Contact</h2>
          <p>
            Questions regarding these disclosures should be directed to{' '}
            <a href="mailto:info@npequities.com">info@npequities.com</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
