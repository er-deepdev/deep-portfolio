import { ArrowRight, BrainCircuit, GraduationCap, Target, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionIntro } from '../components/SectionIntro'
import { education, focusAreas } from '../data/portfolio'

const principles = [
  {
    icon: BrainCircuit,
    title: 'Understand before optimizing',
    text: 'I map the data path, workload, and failure modes before choosing the fix.',
  },
  {
    icon: Target,
    title: 'Measure the outcome',
    text: 'I look at matching latency, batch processing time, or report refresh time to evaluate performance changes.',
  },
  {
    icon: UsersRound,
    title: 'Design for the team',
    text: 'Clear boundaries, readable code, and useful documentation make systems easier to evolve.',
  },
]

export function About() {
  return (
    <>
      <section className="inner-hero inner-hero--about">
        <div className="shell inner-hero-grid">
          <div>
            <span className="eyebrow">About the engineer</span>
            <h1>About <em>Deependra Singh</em></h1>
            <p>
              I&apos;m a senior software engineer with 2+ years of experience in Java, Spring Boot,
              and Python. I build backend services and full-stack workflows and integrate AI/ML models into enterprise applications.
            </p>
            <Link className="button button--primary" to="/journey">
              Follow my journey <ArrowRight size={17} />
            </Link>
          </div>
          <div className="about-system" aria-label="Four parts of Deependra's engineering approach">
            <div className="about-system__core">DS</div>
            <span className="about-system__orbit about-system__orbit--one" />
            <span className="about-system__orbit about-system__orbit--two" />
            <div className="about-system__node about-system__node--one">Think in systems</div>
            <div className="about-system__node about-system__node--two">Measure impact</div>
            <div className="about-system__node about-system__node--three">Own delivery</div>
            <div className="about-system__node about-system__node--four">Keep learning</div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell about-story-grid">
          <div>
            <span className="eyebrow">My story</span>
            <h2>From software fundamentals to <em>enterprise systems</em></h2>
          </div>
          <div className="prose-stack">
            <p className="prose-lead">
              I studied computer science and engineering before joining Mente Consultancies,
              where I worked on AML, compliance, learning, and customer-experience platforms.
            </p>
            <p>
              At Mente, I trained Python models for name screening and connected them to Spring Boot services
              over gRPC. I also built a learning-platform support chatbot and integrated AI for soft-skills training
              and customer-message intent classification.
            </p>
            <p>
              At SCA Technologies, I built full-stack supply-chain planning features, designed a historical data
              archive, and automated reporting workflows.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="shell">
          <SectionIntro
            eyebrow="How I work"
            title={<>A reliable process for <em>ambiguous problems</em></>}
            copy="Good engineering is as much about framing the problem as writing the code."
            align="split"
          />
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <article className="principle-card" key={title}>
                <span className="principle-card__number">0{index + 1}</span>
                <Icon size={28} strokeWidth={1.35} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="shell">
          <SectionIntro
            eyebrow="Current focus"
            title={<>Building for the <em>whole lifecycle</em></>}
            copy="The areas where I create the most leverage in an engineering team."
            align="split"
          />
          <div className="focus-list">
            {focusAreas.map((area) => (
              <article key={area.title}>
                <span>{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="shell education-card">
          <div className="education-icon"><GraduationCap size={34} strokeWidth={1.4} /></div>
          <div>
            <span className="eyebrow">Education</span>
            <h2>{education.degree}</h2>
            <p>{education.institution}, {education.location}</p>
          </div>
          <strong>{education.period}</strong>
        </div>
      </section>
    </>
  )
}
