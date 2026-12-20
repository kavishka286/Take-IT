import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Flame, Mail, MapPin, Menu as MenuIcon, Phone, Utensils, X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { directions, email, isOpen, navigation, phone, phoneLink, photos, photoUrl, whatsApp } from './data'
import FoodMenu from './FoodMenu'
import Modal from './Modal'

function Brand() {
  return <a className="brand" href="#home">
    <img src={photoUrl('logo')} alt="" width="48" height="48" />
    <span><strong>TAKE IT</strong><small>RESTAURANT</small></span>
  </a>
}

function Header() {
  const [expanded, setExpanded] = useState(false)
  return <header className="header">
    <div className="shell header-inner">
      <Brand />
      <button type="button" className="icon mobile-toggle" aria-label={expanded ? 'Close navigation' : 'Open navigation'} aria-expanded={expanded} aria-controls="navigation" onClick={() => setExpanded(!expanded)}>
        {expanded ? <X /> : <MenuIcon />}
      </button>
      <nav id="navigation" className={expanded ? 'expanded' : ''} aria-label="Main navigation" onKeyDown={event => {
        if (event.key === 'Escape' && expanded) {
          setExpanded(false)
          document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus()
        }
      }}>
        {navigation.map(link => <a key={link.id} href={'#' + link.id} onClick={() => setExpanded(false)}>{link.label}</a>)}
      </nav>
      <a href={phoneLink} className="button gold header-contact"><Phone size={17} /> Call Us</a>
    </div>
  </header>
}

function Hero() {
  const slides = [photos[0], photos[4], photos[1]]
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    if (paused || reducedMotion) return
    const timer = window.setInterval(() => setSlide(current => (current + 1) % 3), 8500)
    return () => window.clearInterval(timer)
  }, [paused, reducedMotion])

  return <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="hero-images" aria-hidden="true">
      {slides.map(({ id }, index) => <img key={id}
        src={photoUrl(id)} srcSet={photoUrl(id, true) + ' 800w, ' + photoUrl(id) + ' 1672w'} sizes="100vw"
        alt="" fetchPriority={index === 0 ? 'high' : 'low'}
        className={index === slide ? 'visible' : ''} />)}
    </div>
    <div className="shell hero-inner">
      <motion.div className="hero-copy" initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
        <p className="eyebrow"><MapPin size={14} /> Kirama Town, Sri Lanka</p>
        <h1 id="hero-title" aria-label="TAKE IT Restaurant">Take It<span>Restaurant</span></h1>
        <p className="slogan">Tasty Food. Quick Service.</p>
        <p className="hero-description">Fresh Sri Lankan flavors, a warm welcome, and a seat waiting for you in Kirama Town.</p>
        <div className="actions">
          <a className="button gold" href="#menu">View Menu <ArrowRight size={17} /></a>
        </div>
        <a className="directions-link" href={directions}><MapPin size={16} /> Get Directions <ArrowUpRight size={15} /></a>
      </motion.div>
      <div className="hero-bottom">
        <a className="explore" href="#about" aria-label="Explore the restaurant"><ArrowDown size={19} /></a>
        <div className="slide-controls" aria-label="Restaurant photos">
          {slides.map(({ id, alt }, index) => <button key={id} type="button" className={slide === index ? 'selected' : ''} aria-label={alt} aria-pressed={slide === index} onClick={() => { setSlide(index); setPaused(true) }} />)}
          {!reducedMotion && <button type="button" className="pause" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
        </div>
      </div>
    </div>
  </section>
}

function Status({ open }: { open: boolean }) {
  return <span className={'status ' + (open ? 'open' : 'closed')}><i />{open ? 'Open Now' : 'Closed Now'}</span>
}

function About() {
  return <section className="section about" id="about">
    <div className="shell about-grid">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .15 }} className="about-photos">
        <img src={photoUrl('interior')} alt={photos[1].alt} loading="lazy" width="1672" height="941" />
        <img src={photoUrl('pendants', true)} alt={photos[3].alt} loading="lazy" width="800" height="450" />
      </motion.div>
      <div>
        <p className="eyebrow ruled">About us</p>
        <h2>Good food.<br /><em>A warm welcome.</em></h2>
        <p>At TAKE IT Restaurant, we bring the flavors of Sri Lanka to the table with freshly prepared food and quick, friendly service.</p>
        <p>Settle into a striped booth under our warm pendant lights for chicken kottu, fried rice, or a quick bite with friends. You can also stop by to pick up takeaway.</p>
        <div className="about-brand">
          <img src={photoUrl('branding', true)} alt="Original TAKE IT Restaurant logo" width="507" height="540" loading="lazy" />
          <div>
            <strong>TAKE IT Restaurant</strong>
            <p>Powered by KTM</p>
            <a className="text-link" href="#gallery">Take a look inside <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
}

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const step = (by: number) => setActive(current => current === null ? null : (current + by + photos.length) % photos.length)

  return <section className="section gallery" id="gallery">
    <div className="shell">
      <p className="eyebrow ruled">Gallery</p>
      <h2>Step <em>inside.</em></h2>
      <div className="gallery-grid">
        {photos.map((photo, index) => <button key={photo.id} type="button" className="gallery-photo" onClick={() => setActive(index)} aria-label={'Enlarge: ' + photo.alt}>
          <img src={photoUrl(photo.id, true)} alt={photo.alt} loading="lazy" />
          <span aria-hidden="true"><ArrowUpRight size={21} /></span>
        </button>)}
      </div>
    </div>
    {active !== null && <Modal title="Restaurant gallery" className="lightbox" onClose={() => setActive(null)} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
      <figure>
        <img src={photoUrl(photos[active].id)} alt={photos[active].alt} />
        <figcaption aria-live="polite">{photos[active].alt} · {active + 1} / {photos.length}</figcaption>
      </figure>
      <div className="lightbox-controls">
        <button className="icon" type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
        <button className="icon" type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
      </div>
    </Modal>}
  </section>
}

function Contact({ open }: { open: boolean }) {
  return <section className="section contact" id="contact">
    <div className="shell">
      <div className="visit-panel">
        <div className="visit-copy">
          <p className="eyebrow ruled">Contact &amp; location</p>
          <h2>See you <em>in Kirama.</em></h2>
          <p>Visit us in Kirama Town, Sri Lanka, for a quick lunch, dinner in a booth, or a takeaway on your way home.</p>
          <a className="button gold" href={directions}><MapPin size={17} /> Get Directions</a>
        </div>
        <img className="visit-banner" src={photoUrl('banner')} alt="Official TAKE IT Restaurant banner with the restaurant phone number and Powered by KTM branding" width="1080" height="514" loading="lazy" />
      </div>
      <div className="contact-grid">
        <article><Clock3 /><h3>Opening hours</h3><p>Monday – Sunday<br />9:00 AM – 12:00 Midnight</p><Status open={open} /></article>
        <article><Phone /><h3>Get in touch</h3><p><a href={phoneLink}>{phone}</a><br /><a href={'mailto:' + email}>{email}</a></p>
          <div className="contact-actions">
            <a className="text-link" href={phoneLink}>Call the Restaurant <ArrowUpRight size={16} /></a>
            <a className="text-link" href={whatsApp()}>Chat on WhatsApp <ArrowUpRight size={16} /></a>
            <a className="text-link" href={'mailto:' + email}>Send Email <Mail size={16} /></a>
          </div>
        </article>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer>
    <div className="shell">
      <div className="footer-grid">
        <div><Brand /><p>Tasty Food. Quick Service.</p><small>Powered by KTM</small></div>
        <div><h3>Explore</h3><nav aria-label="Footer navigation">{navigation.map(link => <a key={link.id} href={'#' + link.id}>{link.label}</a>)}</nav></div>
        <div><h3>Visit</h3><a href={directions}>Kirama Town, Sri Lanka</a><p>Monday – Sunday<br />9:00 AM – 12:00 Midnight</p></div>
        <div><h3>Contact</h3><a href={phoneLink}>{phone}</a><a href={whatsApp()}>WhatsApp · {phone}</a><a href={'mailto:' + email}>{email}</a></div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} TAKE IT Restaurant.</p>
    </div>
  </footer>
}

export default function App() {
  const [open, setOpen] = useState(() => isOpen())
  useEffect(() => {
    const timer = window.setInterval(() => setOpen(isOpen()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <div className="service-strip">
        <div className="shell">
          <div><Flame size={22} /><span><strong>Freshly Made</strong><small>Sri Lankan flavors</small></span></div>
          <div><Utensils size={22} /><span><strong>Dine In &amp; Takeaway</strong><small>Fast &amp; convenient</small></span></div>
          <div><Clock3 size={22} /><span><strong>Open Every Day</strong><small>9:00 AM – 12:00 Midnight</small></span><Status open={open} /></div>
        </div>
      </div>
      <About />
      <FoodMenu />
      <Gallery />
      <Contact open={open} />
    </main>
    <Footer />
  </>
}