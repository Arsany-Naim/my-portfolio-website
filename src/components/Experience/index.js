import { useEffect, useState } from 'react'
import Loader from 'react-loaders'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const EXPERIENCES = [
  {
    category: 'Work',
    items: [
      {
        role: 'Software Engineer Intern',
        company: 'FlairsTech',
        period: 'Jul 2026 – Oct 2026',
        bullets: [
          'Built pre-execution guardrails for an internal AI delivery platform designed for 1,200+ employees. AI agents can’t act on a spec until it passes validation checks and human sign-off.',
          'Designed a 4-layer REST backend with 8+ endpoints and 4 data models. Wrote 3 validation gates as pure, testable functions that fail closed, meaning a missing check blocks execution instead of passing silently.',
          'Developed a RAG pipeline (LangChain.js) that turns project chat history into structured specs and decision records, and connected it to the guardrails through an adapter layer, letting the team build in parallel.',
          'Integrated 15+ feature branches across a 9-person team, validated the system with 20+ Postman API test cases and demoed it to the CEO.',
        ],
      },
      {
        role: 'Software Engineer Intern',
        company: 'Deloitte',
        period: 'Jul 2025 – Sep 2025',
        bullets: [
          'Integrated an internal manufacturing analytics app with the company’s SSO server, replacing separate per-app logins with single sign-on for all employees.',
          'Created an interactive Tableau dashboard that surfaced 10+ recurring failure patterns across 6 global sites, so engineers could triage reliability issues without reading raw logs.',
          'Wrote a client proposal for real-time manufacturing analytics (architecture, timeline, resourcing) that was reused as the template for 2 follow-up engagements.',
          'Completed training sessions in software engineering, AI and cloud, then applied them in an enterprise project.',
        ],
      },
    ],
  },
  {
    category: 'Volunteering',
    items: [
      {
        role: 'Open-Source Contributor',
        company: 'GitHub',
        period: 'May 2025 – Present',
        bullets: [
          'Contributed code fixes and features that reduced bug resolution time by 30% across supported repositories.',
          'Reviewed pull requests and provided documentation updates to improve the stability and clarity of codebases.',
        ],
      },
      {
        role: 'Organizer',
        company: 'TEDxMIU',
        period: 'Oct 2024 – Oct 2025',
        bullets: [
          'Increased event attendance by 50% through marketing outreach and better volunteer planning.',
          'Conducted onboarding and safety training for 20+ volunteers, improving preparation time and event-day coordination.',
        ],
      },
    ],
  },
  {
    category: 'Learning',
    items: [
      {
        role: 'Full-Stack Diploma',
        company: 'Route Academy',
        period: 'Mar 2024 – May 2025',
        bullets: [],
      },
    ],
  },
]

const Experience = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const [activeIdx, setActiveIdx] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const toggle = (idx) => setActiveIdx((prev) => (prev === idx ? null : idx))

  let globalIdx = 0

  return (
    <>
      <div className="container experience-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['E', 'x', 'p', 'e', 'r', 'i', 'e', 'n', 'c', 'e']}
              idx={15}
            />
          </h1>

          {EXPERIENCES.map((group) => (
            <div className="exp-group" key={group.category}>
              <span className="exp-category-label">{group.category}</span>
              {group.items.map((item) => {
                const idx = globalIdx++
                const isOpen = activeIdx === idx
                return (
                  <div
                    className={`exp-card${isOpen ? ' exp-card--open' : ''}`}
                    key={idx}
                    onClick={() => toggle(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && toggle(idx)}
                  >
                    <div className="exp-card__header">
                      <div className="exp-card__left">
                        <span className="exp-card__role">{item.role}</span>
                        <span className="exp-card__company">{item.company}</span>
                      </div>
                      <div className="exp-card__right">
                        <span className="exp-card__period">{item.period}</span>
                        {item.bullets.length > 0 && (
                          <span className="exp-card__chevron">
                            {isOpen ? '▲' : '▼'}
                          </span>
                        )}
                      </div>
                    </div>
                    {item.bullets.length > 0 && (
                      <div className="exp-card__body">
                        <ul>
                          {item.bullets.map((b, bi) => (
                            <li key={bi}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div className="exp-timeline-visual" aria-hidden="true">
          <div className="exp-timeline__line" />
          <div className="exp-timeline__node" data-year="2024" />
          <div className="exp-timeline__node exp-timeline__node--mid" data-year="2025" />
          <div className="exp-timeline__node exp-timeline__node--top" data-year="Now" />
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default Experience
