/**
 * Team Page - NP Equities
 *
 * Executive leadership team profiles
 */

import { Metadata } from 'next'
import styles from './Team.module.css'

export const metadata: Metadata = {
  title: 'Leadership Team | NP Equities',
  description: 'Meet the executive team driving operational excellence and value creation across NP Equities portfolio companies.',
  openGraph: {
    title: 'Leadership Team | NP Equities',
    description: 'Meet the executive team driving operational excellence and value creation across NP Equities portfolio companies.',
  },
}

interface TeamMember {
  name: string
  title: string
  bio: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Edward Tarmey',
    title: 'Chief Executive Officer',
    bio: 'Edward directs overall firm strategy and investment activities. He is responsible for portfolio company selection, capital allocation decisions, and maintaining relationships with institutional investors and limited partners. Edward brings extensive experience in identifying undervalued assets and implementing operational improvements to drive sustainable growth.',
  },
  {
    name: 'Max Aicardi',
    title: 'Chief Financial Officer',
    bio: 'Max oversees all financial operations for NP Equities and its portfolio companies. He is responsible for financial reporting, treasury management, and ensuring compliance with regulatory requirements. Max works closely with portfolio company CFOs to implement best practices in financial planning, analysis, and controls.',
  },
  {
    name: 'Damian Mathews',
    title: 'Director of Marketing and Technology',
    bio: 'Damian leads the NP Equities startup accelerator program and works with the firm\'s venture capital division to deploy capital into high-potential early-stage companies. He identifies emerging technology trends and evaluates investment opportunities in the digital economy. Damian also oversees marketing strategy and technology infrastructure across the firm.',
  },
  {
    name: 'Owen Holland',
    title: 'Director of Capital Markets',
    bio: 'Owen oversees fundraising activities and structures debt facilities for portfolio company acquisitions and growth initiatives. He maintains relationships with banks, mezzanine lenders, and other capital providers to ensure optimal financing terms. Owen is responsible for capital structure design and ongoing liability management.',
  },
  {
    name: 'William Knight',
    title: 'Director of Corporate Finance',
    bio: 'William manages all administrative finance functions, including accounting, tax compliance, and regulatory reporting. He leads the firm\'s financial planning and analysis function, providing detailed performance metrics and forecasts to support investment decision-making. William ensures robust financial controls and operational efficiency across back-office operations.',
  },
  {
    name: 'Aidan Oates',
    title: 'Director of Foreign Investment',
    bio: 'Aidan manages relationships with international investors throughout the entire investment lifecycle, from initial fundraising through acquisition execution, operational value creation, and eventual disposition. He coordinates cross-border transactions and ensures compliance with foreign investment regulations.',
  },
  {
    name: 'Devin MacBain',
    title: 'Director of Public Relations',
    bio: 'Devin manages all external communications, media relations, and public outreach for NP Equities. He cultivates relationships with industry press, coordinates thought leadership initiatives, and serves as a key liaison to investors and lenders. Devin ensures consistent messaging and protects the firm\'s reputation across all stakeholder constituencies.',
  },
  {
    name: 'William Lacamera',
    title: 'Director of FinTech',
    bio: 'William specializes in financial technology investments and oversees performance monitoring for all portfolio companies in the FinTech sector. He evaluates investment opportunities in payments, lending, wealth management, and regulatory technology. William brings deep domain expertise in assessing product-market fit and scalability of financial services technology platforms.',
  },
  {
    name: 'Jackson Slater',
    title: 'Director of Consulting and Strategy',
    bio: 'Jackson develops long-term strategic initiatives for the firm\'s most complex portfolio companies. He specializes in businesses with innovative technologies and focuses on companies addressing significant real-world challenges. Jackson works directly with portfolio company management teams to define strategic roadmaps and overcome execution barriers.',
  },
  {
    name: 'Matthew Kern',
    title: 'Director of Consumer Products',
    bio: 'Matthew oversees investments in the consumer products sector, with particular focus on premium home goods and lifestyle brands. He conducts rigorous product quality assessments and market positioning analysis. Matthew works closely with portfolio company management to optimize supply chains, enhance brand perception, and drive retail distribution expansion.',
  },
  {
    name: 'Timothy Dobies',
    title: 'Director of Operations, Supply Chain and Logistics',
    bio: 'Timothy provides operational oversight for logistics and supply chain management across portfolio companies. He consults with portfolio company executives to implement cost-effective strategies that improve efficiency without compromising service quality. Timothy identifies opportunities for process improvement, vendor consolidation, and technology adoption in operations.',
  },
]

export default function TeamPage() {
  return (
    <main id="main-content">
      <div className="container">
        <div className={styles.hero}>
          <h1 className={styles.title}>Leadership Team</h1>
          <p className={styles.subtitle}>
            {"Meet the executive team that's always working at 200% capacity."}
          </p>
        </div>

        <div className={styles.grid}>
          {teamMembers.map((member) => (
            <div key={member.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <h2 className={styles.name}>{member.name}</h2>
                <p className={styles.title}>{member.title}</p>
              </div>
              <p className={styles.bio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
