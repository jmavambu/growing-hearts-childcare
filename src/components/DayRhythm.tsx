import { ArrowRight, BookOpen, Heart, Palette, Smile, Sun, Sunrise, UtensilsCrossed } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type DayStep = {
  time: string
  color: string
  icon: LucideIcon
  title: string
  text: string
}

const daySteps: DayStep[] = [
  {
    time: '6:30 AM',
    color: 'sun',
    icon: Sunrise,
    title: 'A warm welcome',
    text: 'Doors open at 6:30 AM. Children settle in with a friendly hello and a calm start to the day.',
  },
  {
    time: 'Morning',
    color: 'pink',
    icon: BookOpen,
    title: 'Circle time & learning',
    text: 'Songs, stories, and teacher-planned activities get everyone thinking, talking, and giggling.',
  },
  {
    time: 'Midday',
    color: 'teal',
    icon: UtensilsCrossed,
    title: 'Meals & rest',
    text: 'Children refuel with a meal, then recharge with quiet rest or calm, cozy activities.',
  },
  {
    time: 'Afternoon',
    color: 'leaf',
    icon: Palette,
    title: 'Play & discover',
    text: 'Creative projects, sensory play, and plenty of movement keep little minds and bodies busy.',
  },
  {
    time: 'Until 5:30 PM',
    color: 'lilac',
    icon: Smile,
    title: 'Pickup & one more smile',
    text: 'We wrap up the day, share a highlight or two, and send your child home happy.',
  },
]

export function DayRhythm() {
  return (
    <section className="section day" id="our-day">
      <div className="day-blob" aria-hidden="true" />
      <div className="container day-grid">
        <div className="day-copy reveal">
          <p className="eyebrow eyebrow-light">
            <Sun size={15} aria-hidden="true" />
            A day at Growing Hearts
          </p>
          <h2 className="section-title">
            A gentle rhythm to <span className="accent-sun italic">every day.</span>
          </h2>
          <p className="day-lead">
            Little ones thrive when they know what comes next. Our days mix learning,
            play, meals, and rest—with enough flexibility for every child to feel
            comfortable.
          </p>

          <div className="day-note">
            <span className="day-note-icon" aria-hidden="true">
              <Heart size={18} fill="currentColor" />
            </span>
            <p>
              <strong>Every classroom is a little different.</strong> Ask to see your
              child&rsquo;s daily schedule when you visit.
            </p>
          </div>

          <a href="#tour" className="btn btn-sun">
            Come see for yourself
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <ol className="day-list">
          {daySteps.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                className={`day-item reveal d${Math.min(index + 1, 4)}`}
                key={step.title}
              >
                <span className={`day-icon c-${step.color}`} aria-hidden="true">
                  <Icon size={21} strokeWidth={2.1} />
                </span>
                <div className="day-text">
                  <span className="day-time">{step.time}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
