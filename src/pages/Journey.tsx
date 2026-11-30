import { ArrowDownRight, ArrowRight, BriefcaseBusiness, Factory, GraduationCap, MapPin } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SectionIntro } from '../components/SectionIntro'
import { journey } from '../data/portfolio'
import './Journey.css'

const stageIcons = {
  education: GraduationCap,
  mente: BriefcaseBusiness,
  sca: Factory,
}

export function Journey() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash.startsWith('#journey-')) return
    const stage = document.getElementById(hash.slice(1))
    if (!stage) return

    const frame = window.requestAnimationFrame(() => {
      stage.focus({ preventScroll: true })
      stage.scrollIntoView({ block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash, key])

  return (
    <>
      <section className="inner-hero inner-hero--journey">
        <div className="shell journey-hero-grid">
          <div>
            <h1>My engineering <em>journey</em></h1>
            <p>
              I studied computer science in Greater Noida, then worked on compliance and learning platforms
              in New Delhi and supply-chain planning software in Gurugram.
            </p>
          </div>
          <nav className="journey-stage-nav" aria-labelledby="journey-nav-heading">
            <h2 id="journey-nav-heading">Explore the timeline</h2>
            <ol role="list">
              {journey.map((stage) => {
                const Icon = stageIcons[stage.id]
                const target = `#journey-${stage.id}`
                return (
                  <li key={stage.id}>
                    <Link to={{ hash: target }} aria-current={hash === target ? 'location' : undefined}>
                      <Icon size={21} aria-hidden="true" />
                      <span><strong>{stage.navLabel}</strong><small>{stage.period}</small></span>
                      <ArrowDownRight size={18} aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ol>
          </nav>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell">
          <SectionIntro title={<>Education and <em>work</em></>} />
          <ol className="journey-timeline" role="list">
            {journey.map((stage) => {
              const Icon = stageIcons[stage.id]
              const stageId = `journey-${stage.id}`
              const titleId = `${stageId}-title`

              return (
                <li key={stage.id}>
                  <div className="journey-timeline__mark" aria-hidden="true"><Icon size={22} /></div>
                  <article className="journey-stage" id={stageId} tabIndex={-1} aria-labelledby={titleId}>
                    <header className="journey-stage__header">
                      <div>
                        <p className="journey-stage__subtitle">{stage.subtitle}</p>
                        <h3 id={titleId}>{stage.title}</h3>
                      </div>
                      <div className="journey-stage__meta">
                        <strong>{stage.period}</strong>
                        <span><MapPin size={15} aria-hidden="true" /> {stage.location}</span>
                      </div>
                    </header>
                    <p className="journey-stage__summary">{stage.summary}</p>
                    {stage.milestones && (
                      <ul className="journey-milestones" role="list">
                        {stage.milestones.map((milestone) => (
                          <li key={milestone.title}>
                            <h4>{milestone.title}</h4>
                            <p>{milestone.description}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                    {stage.outcomes && (
                      <section className="journey-outcomes" aria-label={`Measured outcomes at ${stage.title}`}>
                        <h4>Measured outcomes</h4>
                        <ul role="list">
                          {stage.outcomes.map((outcome) => (
                            <li key={outcome.label}>
                              <strong>{outcome.value}</strong>
                              <span>{outcome.label}</span>
                              <small>{outcome.detail}</small>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell journey-case-link">
          <div>
            <h2>Explore the <em>case studies</em></h2>
            <p>See how I approached the data, screening, and workflow problems behind these roles.</p>
          </div>
          <Link className="button button--primary" to="/projects">
            View case studies <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
