import { ArrowRight, Check, Heart, Phone, ShieldCheck, Sparkles } from 'lucide-react'
import { center } from '../data'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-blob hero-blob-1" aria-hidden="true" />
      <div className="hero-blob hero-blob-2" aria-hidden="true" />
      <div className="hero-dots" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy reveal">
          <p className="hero-badge">
            <span className="badge-dot" aria-hidden="true" />
            Now enrolling · Abilene, Texas
          </p>

          <h1 className="hero-title">
            Big love for{' '}
            <span className="hero-accent">
              little hearts.
              <svg
                className="hero-underline"
                viewBox="0 0 320 22"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 15C42 5 77 19 116 11C154 3 190 18 226 11C257 5 287 10 316 5"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-lead">
            Warm, joyful childcare where your child can learn, play, and feel right at
            home. We care for infants through school-age children at our licensed center
            on Maple Street.
          </p>

          <div className="hero-actions">
            <a href="#tour" className="btn btn-primary btn-lg">
              Schedule a tour
              <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a href={center.phoneHref} className="btn btn-secondary btn-lg">
              <Phone size={18} aria-hidden="true" />
              {center.phoneDisplay}
            </a>
          </div>

          <ul className="hero-facts" aria-label="Quick facts">
            <li>
              <span className="fact-check" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              Ages 6 weeks–12 years
            </li>
            <li>
              <span className="fact-check" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
              Open Mon–Fri, 6:30 AM–5:30 PM
            </li>
          </ul>
        </div>

        <div className="hero-art reveal d2">
          <div className="hero-art-circle" aria-hidden="true" />

          <div className="hero-logo">
            <img
              src="/images/logo-mark.png"
              alt="Growing Hearts Childcare logo: three overlapping hearts"
              width="240"
              height="195"
            />
          </div>

          <figure className="hero-photo hero-photo-main">
            <img
              src="/images/classroom-paint.webp"
              alt="A teacher helps a young child with a dot painting activity at a bright yellow table."
              width="640"
              height="800"
              fetchPriority="high"
            />
          </figure>

          <figure className="hero-photo hero-photo-sub">
            <img
              src="/images/classroom-smile.webp"
              alt="A smiling young child resting their chin in their hands at a classroom table."
              width="640"
              height="800"
            />
          </figure>

          <div className="hero-sticker">
            <Sparkles size={17} aria-hidden="true" />
            <span>
              Love big.
              <br />
              Shine bright.
            </span>
            <Heart size={14} fill="currentColor" aria-hidden="true" />
          </div>

          <div className="hero-license">
            <span className="hero-license-icon" aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <span>
              <strong>Licensed child care center</strong>
              <small>Texas HHSC · License #1838555</small>
            </span>
          </div>

          <svg className="hero-doodle" viewBox="0 0 90 90" fill="none" aria-hidden="true">
            <path
              d="M45 78C45 78 14 58 14 34C14 21 24 12 36 12C42 12 48 16 51 22C54 15 60 11 67 11C78 12 86 22 85 34C83 56 45 78 45 78Z"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="2 9"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}

const marqueeItems = [
  'Licensed child care center',
  'Ages 6 weeks–12 years',
  'Open Mon–Fri · 6:30 AM–5:30 PM',
  'Meals & snacks provided',
  'Daily lesson plans',
  'Now enrolling',
]

export function Marquee() {
  return (
    <div className="marquee" aria-label="Growing Hearts Childcare at a glance">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <ul className="marquee-group" key={group} aria-hidden={group === 1}>
            {marqueeItems.map((item) => (
              <li className="marquee-item" key={item}>
                <Heart size={14} fill="currentColor" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
