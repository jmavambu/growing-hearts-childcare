import { Heart, Sparkles } from 'lucide-react'
import { center } from '../data'

export function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="section-head gallery-head reveal">
          <div className="section-head-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Life at Growing Hearts
            </p>
            <h2 className="section-title">
              Little moments. <span className="accent-pink italic">Big growth.</span>
            </h2>
          </div>
          <div className="gallery-head-aside">
            <p>
              A peek inside our classrooms, straight from our Facebook page. Follow
              along for new photos, projects, and everyday wins.
            </p>
            <a
              className="gallery-link"
              href={center.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Visit us on Facebook
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="gallery-grid">
          <figure className="gallery-photo g-paint reveal">
            <img
              src="/images/classroom-paint.webp"
              alt="A teacher and toddler work together on a dot painting activity at a yellow classroom table."
              loading="lazy"
              width="500"
              height="625"
            />
            <figcaption>Dot painting in the toddler room</figcaption>
          </figure>

          <figure className="gallery-photo g-smile reveal d1">
            <img
              src="/images/classroom-smile.webp"
              alt="A young child smiles with their chin resting on their hands at a classroom table."
              loading="lazy"
              width="500"
              height="625"
            />
            <figcaption>A happy learner</figcaption>
          </figure>

          <aside className="g-quote reveal d2" aria-label="Our motto">
            <span className="g-quote-icon" aria-hidden="true">
              <Sparkles size={22} />
            </span>
            <p className="g-quote-text">
              Love big.
              <br />
              Shine bright.
            </p>
            <p className="g-quote-sub">
              <Heart size={13} fill="currentColor" aria-hidden="true" />
              Our promise, every day.
            </p>
          </aside>

          <figure className="gallery-photo g-play reveal d2">
            <img
              src="/images/classroom-play.webp"
              alt="Toddlers and a teacher have fun with dot painting and cotton-swab crafts at a blue table."
              loading="lazy"
              width="500"
              height="625"
            />
            <figcaption>Hands-on fun for our 2s and up</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
