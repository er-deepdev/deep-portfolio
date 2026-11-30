import { ArrowRight, Flag, Mountain, Route } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionIntro } from '../components/SectionIntro'
import { journey } from '../data/portfolio'

export function Journey() {
  return (
    <>
      <section className="inner-hero inner-hero--journey">
        <div className="shell journey-hero-grid">
          <div>
            <h1>My <em>engineering journey</em></h1>
            <p>
              From studying computer science in Greater Noida to building compliance and learning
              platforms in New Delhi and supply-chain planning software in Gurugram.
            </p>
          </div>
          <div className="route-map" aria-hidden="true">
            <span className="route-map__path" />
            <div className="route-stop route-stop--one"><span>Study</span></div>
            <div className="route-stop route-stop--two"><span>Compliance</span></div>
            <div className="route-stop route-stop--three"><span>Applied AI</span></div>
            <div className="route-stop route-stop--four"><Flag size={18} /><span>Supply chain</span></div>
            <Mountain className="route-mountain" size={180} strokeWidth={0.6} />
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell">
          <SectionIntro
            eyebrow="Career timeline"
            title={<>Education and <em>work</em></>}
          />

          <div className="journey-list">
            {journey.map((item, index) => (
              <article className="journey-item" key={item.title}>
                <div className="journey-rail" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {index < journey.length - 1 ? <i /> : null}
                </div>
                <div className="journey-period">{item.period}</div>
                <div className="journey-content">
                  <div className="journey-content__heading">
                    <h3>{item.title}</h3>
                    <span>{item.type}</span>
                  </div>
                  <p>{item.description}</p>
                  <div className="journey-tags">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell journey-next">
          <div className="journey-next__icon"><Route size={34} strokeWidth={1.3} /></div>
          <div>
            <h2>See the <em>case studies</em></h2>
          </div>
          <div>
            <Link className="button button--primary" to="/projects">
              Explore the work <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
