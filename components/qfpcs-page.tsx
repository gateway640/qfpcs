import type { ComponentType } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Bug, Mail, MapPin, MessageCircle, Phone, Rat, ShieldCheck, Waves, Wind } from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  )
}

const services = [
  {
    english: 'Pest Control & Prophylactic Treatment',
    description: 'Preventive, targeted treatments for homes and businesses to stop common pests before they spread.',
    Icon: Bug,
  },
  {
    english: 'Fumigation Services',
    description: 'Professional fumigation for effective pest control in cargo, warehouses and enclosed spaces.',
    Icon: Wind,
  },
  {
    english: 'Termite Protection',
    description: 'Preventive and corrective treatments that help protect your property from termite damage.',
    Icon: ShieldCheck,
  },
  {
    english: 'Rodent Removal',
    description: 'Careful rodent control with practical steps to help prevent future infestations.',
    Icon: Rat,
  },
  {
    english: 'Fly Management',
    description: 'Focused fly control to reduce breeding, nuisance and pest pressure around your premises.',
    Icon: Waves,
  },
]

const requestDetails = [
  ['కస్టమర్ పేరు', 'Customer Name'],
  ['పూర్తి చిరునామా', 'Full Address'],
  ['పట్టణం / గ్రామం', 'Town / Village'],
  ['మొబైల్ నంబర్', 'Mobile Number'],
  ['అవసరమైన సేవ', 'Service Needed'],
  ['పురుగుల సమస్య వివరాలు మరియు ఫోటో / వీడియో', 'Pest problem details and a photo or video'],
  ['ప్రాపర్టీ రకం (ఇల్లు / వ్యాపారం / గిడ్డంగి)', 'Property type (home / business / warehouse)'],
  ['మీ ప్రస్తుత లొకేషన్‌ను Google Maps లో పంపండి', 'Share your current location via Google Maps'],
]

const locations = ['Andhra Pradesh · Kakinada', 'AP · Visakhapatnam', 'Odisha · Bhadrak', 'Gujarat · Kandla']

const whatsappLink =
  'https://wa.me/919848014725?text=' +
  encodeURIComponent('Hello QFPCS, I would like to enquire about pest control services.')

type OfficialLink = {
  href: string
  label: string
  subtitle: string
  Icon: ComponentType<{ className?: string }>
  external?: boolean
  tone: 'brand' | 'blue' | 'default'
  accent?: 'brand' | 'blue'
}

const officialLinks: OfficialLink[] = [
  {
    href: whatsappLink,
    label: 'WhatsApp ద్వారా సంప్రదించండి',
    subtitle: 'Enquire on WhatsApp',
    Icon: MessageCircle,
    external: true,
    tone: 'brand',
  },
  {
    href: 'tel:+919848014725',
    label: 'ఫోన్ చేయండి / +91 98480 14725',
    subtitle: 'Call our team',
    Icon: Phone,
    tone: 'blue',
  },
  {
    href: 'mailto:qfpcskakinada@gmail.com',
    label: 'ఇమెయిల్ / qfpcskakinada@gmail.com',
    subtitle: 'Email QFPCS',
    Icon: Mail,
    tone: 'default',
    accent: 'blue',
  },
  {
    href: 'https://maps.app.goo.gl/VsKDjMHwBikucyge7',
    label: 'Google Maps లొకేషన్‌ను తెరవండి',
    subtitle: 'Open our provided location in Google Maps',
    Icon: MapPin,
    external: true,
    tone: 'default',
    accent: 'brand',
  },
  {
    href: 'https://www.instagram.com/qfpcskakinada/',
    label: 'Instagram ఛానెల్ / @qfpcskakinada',
    subtitle: 'Follow QFPCS on Instagram · instagram.com/qfpcskakinada',
    Icon: InstagramIcon,
    external: true,
    tone: 'default',
    accent: 'blue',
  },
  {
    href: 'https://www.youtube.com/@QFPCS',
    label: 'YouTube ఛానెల్ / @QFPCS',
    subtitle: 'Watch & subscribe on YouTube · youtube.com/@QFPCS',
    Icon: YoutubeIcon,
    external: true,
    tone: 'default',
    accent: 'brand',
  },
]

export function QfpcsPage() {
  return (
    <main className="info-page">
      <header className="page-header">
        <div className="brand-lockup">
          <Image
            className="brand-logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xfyIhiHs3VxGhfmHdtr8JNE5M5Sqvf.png"
            alt="QFPCS logo with a pest inside a red and blue shield"
            width={150}
            height={168}
            priority
            unoptimized
          />
          <h1>Quality Fumigation &amp; Pest Control Services</h1>
        </div>
        <p className="business-type">Pest Control <span aria-hidden="true">·</span> Fumigation <span aria-hidden="true">·</span> Termite Protection</p>
        <ul className="location-list" aria-label="Service locations">
          {locations.map((location) => (
            <li className="location-pill" key={location}>{location}</li>
          ))}
        </ul>
      </header>

      <section className="info-card services-card" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">WHAT WE DO</p>
            <h2 id="services-title">మా సేవలు <span aria-hidden="true">/</span> Our Services</h2>
          </div>
          <span className="service-count">5 specialist services</span>
        </div>
        <div className="service-grid">
          {services.map(({ english, description, Icon }) => (
            <article className="service-tile" key={english}>
              <span className="service-icon" aria-hidden="true"><Icon /></span>
              <h3>{english}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="business-facts">
          <p><strong>16 years</strong><span>in business</span></p>
          <p><strong>70+</strong><span>happy clients</span></p>
          <p><strong>Experienced</strong><span>professionals</span></p>
          <p><strong>Eco-friendly</strong><span>solutions</span></p>
        </div>
      </section>

      <section className="info-card request-card" aria-labelledby="request-title">
        <h2 id="request-title">WhatsApp లో పంపాల్సిన వివరాలు / Details to Share on WhatsApp</h2>
        <ol className="request-list">
          {requestDetails.map(([telugu, english]) => (
            <li key={english}>
              <span className="telugu-line">{telugu}</span>
              <span className="english-line">{english}</span>
            </li>
          ))}
        </ol>
        <p className="request-note">
          దయచేసి పై వివరాలను పంపండి. / Please share these details so our team can understand your request.
        </p>
      </section>

      <section className="info-card links-card" aria-labelledby="links-title">
        <div className="section-heading links-heading">
          <div>
            <p className="section-kicker">CONNECT WITH US</p>
            <h2 id="links-title">మా లింక్లు <span aria-hidden="true">/</span> Our Links</h2>
          </div>
          <span className="service-count">{officialLinks.length} official links</span>
        </div>
        <nav className="official-links" aria-label="Official contact and social links">
          {officialLinks.map(({ href, label, subtitle, Icon, external, tone, accent }) => {
            const tileClass =
              tone === 'brand'
                ? 'link-tile link-tile--brand'
                : tone === 'blue'
                  ? 'link-tile link-tile--blue'
                  : 'link-tile'
            const iconClass =
              tone === 'default' && accent === 'brand'
                ? 'link-icon link-icon--brand'
                : 'link-icon'

            return (
              <a
                key={href}
                className={tileClass}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <span className={iconClass} aria-hidden="true">
                  <Icon />
                </span>
                <span className="link-copy">
                  <span className="link-title">{label}</span>
                  <small className="link-subtitle">{subtitle}</small>
                </span>
                {external && (
                  <span className="link-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                )}
              </a>
            )
          })}
        </nav>
        <div className="office-address">
          <strong>Office Address</strong>
          <p>D.No. 41-8-25, The Cocanada Chamber of Commerce Premises, East Block, Commercial Road, Kakinada, Andhra Pradesh 533001</p>
        </div>
        <div className="coverage">
          <strong>Service Locations</strong>
          <p>{locations.join(' · ')}</p>
        </div>
      </section>

      <footer className="page-footer">
        <strong>ధన్యవాదాలు | Thank You</strong>
        <p>QFPCS · Quality Fumigation &amp; Pest Control Services</p>
      </footer>
    </main>
  )
}
