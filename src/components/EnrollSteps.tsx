import { ArrowRight, CalendarDays, HeartHandshake, Phone } from 'lucide-react'
import { center } from '../data'

const steps = [
  {
    number: '1',
    tone: 'sun',
    icon: Phone,
    title: 'Say hello',
    text: "Call, text, or send a quick note. Tell us your child's age and what you are looking for.",
  },
  {
    number: '2',
    tone: 'pink',
    icon: CalendarDays,
    title: 'Take a tour',
    text: 'Meet our director, walk through the classrooms, and ask anything that is on your mind.',
  },
  {
    number: '3',
    tone: 'mint',
    icon: HeartHandshake,
    title: 'Join our family',
    text: "When you are ready, we will help you complete enrollment and choose your child's start date.",
  },
]

export function EnrollSteps() {
  return (
    <section className="section steps" id="enroll">
      <div className="container">
        <div className="steps-panel reveal">
          <div className="steps-head">
            <div>
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" aria-hidden="true" />
                Now enrolling
              </p>
              <h2 className="section-title">
                Three simple steps to{' '}
                <span className="accent-sun italic">your first day.</span>
              </h2>
            </div>
            <p>
              We keep enrollment personal and easy, with a real person ready to answer
              your questions along the way.
            </p>
          </div>

          <ol className="steps-grid">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <li className="step-card" key={step.number}>
                  <div className="step-top">
                    <span className={`step-num tone-${step.tone}`}>{step.number}</span>
                    <span className={`step-icon tone-${step.tone}`} aria-hidden="true">
                      <Icon size={23} />
                    </span>
                  </div>
                  <div className="step-body">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="steps-cta">
            <div className="steps-cta-copy">
              <strong>We would love to meet your family.</strong>
              <span>Call, text, or send a tour request online.</span>
            </div>
            <div className="steps-cta-actions">
              <a href="#tour" className="btn btn-sun">
                Schedule a tour
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href={center.phoneHref} className="btn btn-outline-light">
                <Phone size={17} aria-hidden="true" />
                {center.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
