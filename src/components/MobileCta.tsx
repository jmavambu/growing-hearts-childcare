import { CalendarDays, MessageCircle, Phone } from 'lucide-react'
import { center } from '../data'

export function MobileCta() {
  return (
    <div className="mobile-cta" aria-label="Quick contact actions">
      <a href={center.phoneHref} className="mobile-cta-btn">
        <Phone size={18} aria-hidden="true" />
        Call
      </a>
      <a href={center.smsHref} className="mobile-cta-btn">
        <MessageCircle size={18} aria-hidden="true" />
        Text
      </a>
      <a href="#tour" className="mobile-cta-btn primary">
        <CalendarDays size={18} aria-hidden="true" />
        Tour
      </a>
    </div>
  )
}
