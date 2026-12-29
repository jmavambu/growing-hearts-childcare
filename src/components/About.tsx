import { ArrowRight, Heart, Quote } from 'lucide-react'

const credentials = [
  { strong: '15+ years', span: 'in early childhood' },
  { strong: 'CDA', span: 'Child Development Associate' },
  { strong: 'Associate degree', span: 'earned by Miss Amy' },
]

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="about-backdrop" aria-hidden="true" />
          <div className="about-photo-frame">
            <img
              src="/images/director.webp"
              alt="Amy Boykin, director of Growing Hearts Childcare, standing beside the colorful Growing Hearts wall sign."
              loading="lazy"
              width="340"
              height="561"
            />
          </div>
          <span className="about-name">
            <Heart size={13} fill="currentColor" aria-hidden="true" />
            Miss Amy · Director
          </span>
          <figure className="about-quote">
            <Quote className="about-quote-mark" size={26} aria-hidden="true" />
            <blockquote>We are committed to growing little hearts!</blockquote>
            <figcaption>Growing Hearts Childcare</figcaption>
          </figure>
        </div>

        <div className="about-copy reveal d1">
          <p className="eyebrow">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            Meet our director
          </p>
          <h2 className="section-title">
            A big heart for <span className="accent-teal italic">little learners.</span>
          </h2>
          <p className="section-lead">
            Growing Hearts is led by <strong>Amy Boykin</strong>, an early childhood
            educator with more than 15 years of experience caring for and teaching
            young children.
          </p>
          <p className="about-body">
            Amy earned her Child Development Associate credential and an associate
            degree, and has devoted her career to helping children feel safe, capable,
            and loved. As director, she supports our teachers, partners with families,
            and makes sure every child is greeted with a smile.
          </p>

          <div className="cred-grid">
            {credentials.map((credential) => (
              <div className="cred-card" key={credential.strong}>
                <strong>{credential.strong}</strong>
                <span>{credential.span}</span>
              </div>
            ))}
          </div>

          <a href="#tour" className="btn btn-primary">
            Meet Miss Amy on a tour
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
