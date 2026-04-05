import { useState } from 'react'
import './App.css'

const PRACTICE_AREAS = [
  {
    id: 1,
    title: 'Strategy & Advisory',
    description: 'Long-range strategic planning, competitive positioning, and executive advisory services to help organizations define and achieve their most important goals.',
  },
  {
    id: 2,
    title: 'Digital Transformation',
    description: 'End-to-end guidance on modernizing operations, reimagining customer journeys, and embedding digital capabilities across the enterprise.',
  },
  {
    id: 3,
    title: 'Technology & Innovation',
    description: 'Identifying and implementing emerging technologies — from AI to cloud architecture — that create durable competitive advantage.',
  },
  {
    id: 4,
    title: 'Finance & Risk Management',
    description: 'Financial modeling, capital allocation, risk frameworks, and treasury advisory to strengthen financial resilience and performance.',
  },
  {
    id: 5,
    title: 'Operations Excellence',
    description: 'Process redesign, lean methodology, and performance management systems that drive efficiency and quality at every level of the organization.',
  },
  {
    id: 6,
    title: 'Human Capital',
    description: 'Talent strategy, organizational design, leadership development, and workforce transformation to build the capabilities needed for growth.',
  },
  {
    id: 7,
    title: 'Mergers & Acquisitions',
    description: 'Full M&A lifecycle support — from target screening and due diligence through post-merger integration — to capture deal value.',
  },
  {
    id: 8,
    title: 'Supply Chain & Logistics',
    description: 'Network design, procurement optimization, and resilience planning to create agile, cost-effective supply chains.',
  },
  {
    id: 9,
    title: 'Customer Experience',
    description: 'Voice-of-customer research, journey mapping, and CX strategy to deepen loyalty, reduce churn, and grow revenue.',
  },
  {
    id: 10,
    title: 'Data & Analytics',
    description: 'Data strategy, governance frameworks, and advanced analytics capabilities that convert raw information into actionable business insight.',
  },
  {
    id: 11,
    title: 'Cybersecurity',
    description: 'Threat assessment, security architecture, incident response planning, and compliance programs to protect critical assets and build stakeholder trust.',
  },
  {
    id: 12,
    title: 'Regulatory & Compliance',
    description: 'Regulatory mapping, compliance program design, and audit readiness across industries and jurisdictions.',
  },
  {
    id: 13,
    title: 'Marketing & Growth',
    description: 'Go-to-market strategy, brand positioning, and growth marketing programs that accelerate revenue and expand market share.',
  },
  {
    id: 14,
    title: 'Sustainability & ESG',
    description: 'ESG strategy, materiality assessments, reporting frameworks, and sustainability roadmaps aligned to global standards and investor expectations.',
  },
  {
    id: 15,
    title: 'Healthcare Advisory',
    description: 'Clinical operations, health system strategy, payer-provider dynamics, and life sciences advisory for organizations navigating a complex sector.',
  },
  {
    id: 16,
    title: 'Real Estate & Infrastructure',
    description: 'Portfolio strategy, asset management, and infrastructure planning for owners, developers, and investors across asset classes.',
  },
  {
    id: 17,
    title: 'Legal & Governance',
    description: 'Corporate governance design, legal operations optimization, and contract lifecycle management to reduce risk and improve decision-making.',
  },
  {
    id: 18,
    title: 'Restructuring & Turnaround',
    description: 'Rapid stabilization, operational restructuring, and financial workouts for organizations facing distress or underperformance.',
  },
  {
    id: 19,
    title: 'Private Equity Support',
    description: 'Value creation planning, 100-day programs, and portfolio company performance improvement for PE-backed businesses at every stage.',
  },
  {
    id: 20,
    title: 'Public Sector',
    description: 'Policy design, program delivery, and digital modernization for government agencies, nonprofits, and mission-driven organizations.',
  },
  {
    id: 21,
    title: 'Family Office Services',
    description: 'Governance, investment strategy, succession planning, and operational support tailored to the unique complexities of family enterprises.',
  },
  {
    id: 22,
    title: 'International Expansion',
    description: 'Market entry strategy, cross-border M&A, regulatory navigation, and on-the-ground operational support for organizations expanding globally.',
  },
]

export default function App() {
  const [selected, setSelected] = useState(null)

  const handleSelect = (area) => {
    setSelected(selected?.id === area.id ? null : area)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">Infinity<span>22</span></div>
        <p className="tagline">Our Practice Areas</p>
      </header>

      <main className="main">
        <div className="grid">
          {PRACTICE_AREAS.map((area) => (
            <button
              key={area.id}
              className={`card ${selected?.id === area.id ? 'card--active' : ''}`}
              onClick={() => handleSelect(area)}
              aria-pressed={selected?.id === area.id}
            >
              <span className="card__number">{String(area.id).padStart(2, '0')}</span>
              <span className="card__title">{area.title}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="detail" key={selected.id}>
            <div className="detail__inner">
              <div className="detail__header">
                <span className="detail__number">{String(selected.id).padStart(2, '0')}</span>
                <h2 className="detail__title">{selected.title}</h2>
                <button className="detail__close" onClick={() => setSelected(null)} aria-label="Close">
                  ×
                </button>
              </div>
              <p className="detail__description">{selected.description}</p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
