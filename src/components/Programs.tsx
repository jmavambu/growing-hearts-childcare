import { Baby, Backpack, BookOpen, Phone, Puzzle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { center } from '../data'

type Program = {
  tone: string
  icon: LucideIcon
  number: string
  tag: string
  title: string
  kicker: string
  text: string
}

const programs: Program[] = [
  {
    tone: 'pink',
    icon: Baby,
    number: '01',
    tag: 'From 6 weeks',
    title: 'Infants',
    kicker: 'Gentle days, held close.',
    text: "A calm, loving space for your baby's first months. Teachers follow your little one's cues for feeding, resting, and playful connection.",
  },
  {
    tone: 'teal',
    icon: Puzzle,
    number: '02',
    tag: 'Busy explorers',
    title: 'Toddlers',
    kicker: 'Big steps, busy hands.',
    text: 'Toddlers learn by doing. Sensory play, songs, movement, and hands-on activities turn every day into a new discovery.',
  },
  {
    tone: 'sun',
    icon: BookOpen,
    number: '03',
    tag: 'Preschool years',
    title: 'Pre-K',
    kicker: "Ready for what's next.",
    text: 'Playful lessons in early literacy, numbers, and problem-solving help preschoolers grow confident and ready for kindergarten.',
  },
  {
    tone: 'plum',
    icon: Backpack,
    number: '04',
    tag: 'Before & after school',
    title: 'School age',
    kicker: 'A soft place to land.',
    text: 'A supervised space to unwind, finish homework, and have fun before and after the school day. Ask us about school-age care.',
  },
]

export function Programs() {
  return (
    <section className="section programs" id="programs">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Programs &amp; classrooms
            </p>
            <h2 className="section-title">
              Room to grow at <span className="accent-teal italic">every age.</span>
            </h2>
          </div>
          <p className="section-head-aside">
            From first giggles to big school days, we offer one loving center for every
            stage from 6 weeks through 12 years.
          </p>
        </div>

        <div className="programs-grid">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <article
                className={`program-card tone-${program.tone} reveal d${Math.min(index + 1, 4)}`}
                key={program.title}
              >
                <div className="program-top">
                  <span className="program-icon" aria-hidden="true">
                    <Icon size={27} strokeWidth={2} />
                  </span>
                  <span className="program-number" aria-hidden="true">
                    {program.number}
                  </span>
                </div>
                <span className="program-tag">{program.tag}</span>
                <h3>{program.title}</h3>
                <p className="program-kicker">{program.kicker}</p>
                <p className="program-desc">{program.text}</p>
                <a className="program-link" href="#tour">
                  Ask about this room
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            )
          })}
        </div>

        <p className="programs-foot reveal">
          Not sure which room fits your child?{' '}
          <a href={center.phoneHref}>
            <Phone size={15} aria-hidden="true" />
            Call or text {center.phoneDisplay}
          </a>{' '}
          and we will help.
        </p>
      </div>
    </section>
  )
}
