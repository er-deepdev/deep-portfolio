import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Database,
  Download,
  Layers3,
  Workflow,
} from 'lucide-react'
import { motion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { CaseStudyDialog } from '../components/CaseStudyDialog'
import { SectionIntro } from '../components/SectionIntro'
import { focusAreas, metrics, profile, projects } from '../data/portfolio'

const focusIcons = [Layers3, Database, BrainCircuit, Workflow]
const OrbitalSystem = lazy(() =>
  import('../components/OrbitalSystem').then((module) => ({ default: module.OrbitalSystem })),
)

export function Overview() {
  return (
    <>
      <section className="hero-section hero-section--overview">
        <div className="hero-grid shell">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="hero-identity">
              <span>{profile.name}</span>
              <strong>{profile.role}</strong>
            </h1>
            <p className="hero-statement">{profile.specialization}</p>
            <p className="hero-lead">
              I have 2+ years of experience building enterprise applications for supply-chain planning,
              anti-money laundering, compliance, learning, and customer experience. My work spans backend services,
              database performance, and AI model integration.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" to="/projects">
                Explore the work <ArrowRight size={17} />
              </Link>
              <a className="button button--ghost" href={profile.resume} download>
                Download résumé <Download size={17} />
              </a>
            </div>
            <div className="hero-stack" aria-label="Core technologies">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Python</span>
              <span>Django</span>
              <span>Microservices</span>
              <span>gRPC</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<div className="orbital-loader" aria-hidden="true"><span /></div>}>
              <OrbitalSystem />
            </Suspense>
            <div className="hero-portrait">
              <span className="hero-portrait__halo" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}deependra-singh-profile.png`}
                alt={profile.name}
              />
            </div>
            <div className="hero-art-caption">
              <span>System signal</span>
              <strong>Architecture → Data → Delivery → Impact</strong>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="metric-band" aria-label="Selected engineering outcomes">
        <div className="shell metric-grid">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <div>
                <b>{metric.label}</b>
                <small>{metric.detail}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--light">
        <div className="shell">
          <SectionIntro
            eyebrow="Engineering focus"
            title={<>What I <em>work on</em></>}
            copy="I take features from functional specifications through implementation, testing, and release."
            align="split"
          />
          <div className="focus-grid">
            {focusAreas.map((area, index) => {
              const Icon = focusIcons[index]
              return (
                <article className="focus-card" key={area.title}>
                  <div className="focus-card__head">
                    <Icon size={23} strokeWidth={1.5} />
                    <span>{area.number}</span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionIntro
            eyebrow="Selected case studies"
            title={<>Data, search, and <em>reporting</em></>}
            copy="How I improved planning queries, screened millions of records, and reduced report processing and refresh time."
            align="split"
          />
          <div className="projects-grid projects-grid--featured">
            {projects.slice(0, 3).map((project) => (
              <CaseStudyDialog key={project.id} project={project} />
            ))}
          </div>
          <div className="section-action">
            <Link className="text-link" to="/projects">
              View all case studies <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell closing-grid">
          <div>
            <span className="eyebrow">What I bring</span>
            <h2>Back-end depth.<br />Full-stack range.<br /><em>Production ownership.</em></h2>
          </div>
          <div className="closing-copy">
            <p>
              I translate requirements into technical designs, build APIs and interfaces, and support releases.
              In production I troubleshoot performance, analyze logs, and investigate root causes.
            </p>
            <Link className="button button--dark" to="/experience">
              See the experience <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
