import Image from 'next/image'
import { Bug, Rat, ShieldCheck, Waves, Wind } from 'lucide-react'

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
          <p><strong>70+ clients</strong><span>happy clients</span></p>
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
        <h2 id="links-title">మా లింక్లు / Our Links</h2>
        <nav className="official-links" aria-label="Official contact links">
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            <span>WhatsApp ద్వారా సంప్రదించండి</span><small>Enquire on WhatsApp</small>
          </a>
          <a href="tel:+919848014725">
            <span>ఫోన్ చేయండి / +91 98480 14725</span><small>Call our team</small>
          </a>
          <a href="mailto:qfpcskakinada@gmail.com">
            <span>ఇమెయిల్ / qfpcskakinada@gmail.com</span><small>Email QFPCS</small>
          </a>
          <a
            href="https://maps.app.goo.gl/VsKDjMHwBikucyge7"
            target="_blank"
            rel="noreferrer"
          >
            <span>Google Maps లొకేషన్‌ను తెరవండి</span><small>Open our provided location in Google Maps</small>
          </a>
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
