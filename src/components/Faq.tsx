import { useState } from 'react'
import { MessageCircle, Minus, Plus } from 'lucide-react'
import { center } from '../data'

const faqs = [
  {
    question: 'What ages does Growing Hearts Childcare serve?',
    answer:
      'We care for infants, toddlers, preschoolers, and school-age children—from 6 weeks through 12 years old.',
  },
  {
    question: 'What are your hours?',
    answer:
      'We are open Monday through Friday from 6:30 AM to 5:30 PM. We are closed on Saturday and Sunday.',
  },
  {
    question: 'Where are you located?',
    answer:
      'You will find us at 2450 Maple St, Abilene, TX 79602. Use the directions link on this page for turn-by-turn navigation.',
  },
  {
    question: 'Are meals and snacks provided?',
    answer:
      'Yes. Meals and snacks are provided each day as part of our regular routine.',
  },
  {
    question: 'Is Growing Hearts licensed?',
    answer:
      'Yes. Growing Hearts Childcare is a licensed child care center with the Texas Health and Human Services Commission (License #1838555), with space for up to 86 children.',
  },
  {
    question: 'How do I schedule a tour or enroll?',
    answer:
      'Call or text (325) 349-7882, email growingheartschildren@gmail.com, or send a tour request through the form below. We will be glad to talk through availability for your child and the next steps.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section faq" id="faqs">
      <div className="container faq-grid">
        <div className="faq-intro reveal">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Good to know
          </p>
          <h2 className="section-title">
            Good questions. <span className="accent-teal italic">Happy answers.</span>
          </h2>
          <p className="section-lead">
            Choosing childcare is a big decision. Here are the details families ask
            about most. If yours is not here, just ask—we are happy to help.
          </p>

          <div className="faq-help">
            <span className="faq-help-icon" aria-hidden="true">
              <MessageCircle size={22} />
            </span>
            <div>
              <strong>Still wondering something?</strong>
              <p>
                Call or text <a href={center.phoneHref}>{center.phoneDisplay}</a> or
                email <a href={`mailto:${center.email}`}>{center.email}</a>.
              </p>
            </div>
          </div>
        </div>

        <div className="faq-list reveal d1">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    id={`faq-question-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
