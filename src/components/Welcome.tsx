import { Heart, HeartHandshake, Puzzle, ShieldCheck, UtensilsCrossed } from 'lucide-react'

const values = [
  {
    tone: 'pink',
    icon: HeartHandshake,
    title: 'Whole-child care',
    text: 'We nurture hearts and minds together—building confidence, kindness, and curiosity.',
  },
  {
    tone: 'teal',
    icon: Puzzle,
    title: 'Play-based learning',
    text: 'Daily lesson plans and hands-on play make discovery feel like fun, not work.',
  },
  {
    tone: 'sun',
    icon: ShieldCheck,
    title: 'Safe & licensed',
    text: 'A licensed Texas child care center with room for up to 86 children.',
  },
  {
    tone: 'plum',
    icon: UtensilsCrossed,
    title: 'Meals & snacks',
    text: 'Meals and snacks are provided each day, so there is one less thing to pack.',
  },
]

export function Welcome() {
  return (
    <section className="section welcome" id="welcome">
      <div className="container welcome-grid">
        <div className="welcome-copy reveal">
          <p className="eyebrow">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            Welcome to Growing Hearts
          </p>
          <h2 className="section-title">
            A second <span className="accent-pink italic">home</span> for your little
            one.
          </h2>
          <p className="section-lead">
            At Growing Hearts Childcare, we believe the early years are worth
            celebrating. Our Abilene center pairs warm, attentive teachers with daily
            lesson plans and plenty of time to play.
          </p>
          <p className="welcome-body">
            Children build confidence, curiosity, and kindness from the very start.
            Parents get a partner who listens, communicates, and truly knows their
            child.
          </p>
          <p className="welcome-signoff">
            <Heart size={18} fill="currentColor" aria-hidden="true" />
            Love big. Shine bright.
          </p>
        </div>

        <div className="values-grid">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <article
                className={`value-card tone-${value.tone} reveal d${Math.min(index + 1, 4)}`}
                key={value.title}
              >
                <span className="value-icon" aria-hidden="true">
                  <Icon size={25} strokeWidth={2.1} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
