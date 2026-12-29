import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Instagram, MapPin, Phone } from 'lucide-react';
import SiteHeader from './components/SiteHeader.jsx';
import TrainingSchedule, { Status } from './components/TrainingSchedule.jsx';
import InquiryDialog from './components/InquiryDialog.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import Photo from './components/Photo.jsx';
import { gym } from './config/gym.js';
import { facilities } from './data/facilities.js';
import { schedule } from './data/schedule.js';
import { offers } from './data/offers.js';
import { gallery } from './data/gallery.js';
import { approach } from './data/approach.js';
import { getGymStatus, weeklyHours } from './utils/openingHours.js';
import { getActiveOffers } from './utils/offers.js';
import { getInquiry, getWhatsAppUrl } from './utils/whatsapp.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes } from './utils/projects.js';

function money(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

const pad = (number) => String(number).padStart(2, '0');

// Motion is opt-in: hidden starting states in index.css only apply under html.motion,
// which is skipped when the visitor prefers reduced motion.
const motionAllowed = typeof window !== 'undefined' && 'IntersectionObserver' in window
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionAllowed) document.documentElement.classList.add('motion');

// Adds .is-in to [data-reveal] elements the first time they scroll into view.
// refreshKey changes when the rendered list changes (project filter).
function useReveal(refreshKey) {
  useEffect(() => {
    if (!motionAllowed) return undefined;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [refreshKey]);
}

// Moves the round "View" chip with the pointer inside a project photo (desktop only, see CSS).
function followPointer(event) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', event.clientX - box.left + 'px');
  event.currentTarget.style.setProperty('--y', event.clientY - box.top + 'px');
}

// Offers are off for NORTHLINE but kept so the master's offers data still renders if enabled.
function OfferCard({ offer, onClaim }) {
  return (
    <article className="offer-card">
      <div className="offer-content">
        {(offer.label || offer.discountPercent != null) && (
          <p className="eyebrow">{offer.label || offer.discountPercent + '% off'}</p>
        )}
        <h3>{offer.title}</h3>
        <p>{offer.description}</p>
        {(offer.price != null || offer.originalPrice != null) && (
          <div className="offer-price">
            {offer.originalPrice != null && (offer.price == null
              ? <strong>{money(offer.originalPrice, offer.currency)}</strong>
              : <del>{money(offer.originalPrice, offer.currency)}</del>)}
            {offer.price != null && <strong>{money(offer.price, offer.currency)}</strong>}
          </div>
        )}
        <button type="button" className="button button-dark" onClick={() => onClaim(offer)}
          aria-label={'Ask about offer: ' + offer.title}>Ask about this offer <ArrowUpRight size={15} aria-hidden="true" /></button>
      </div>
      <div className="offer-photo"><Photo image={offer} /></div>
    </article>
  );
}

function SectionLabel({ number, children }) {
  return <p className="section-label" data-reveal><span>{pad(number)}</span>{children}</p>;
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [inquiry, setInquiry] = useState(null);
  const [projectType, setProjectType] = useState('');
  const [openProject, setOpenProject] = useState(null);

  const heroJoin = useRef(null);
  const [showMobileJoin, setShowMobileJoin] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !heroJoin.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowMobileJoin(!entry.isIntersecting);
    });
    observer.observe(heroJoin.current);
    return () => observer.disconnect();
  }, []);

  // Refresh the clock each second so the open/closed status stays current.
  useEffect(() => {
    let timer;
    function tick() {
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(tick, 1000 - current.getMilliseconds());
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  const status = getGymStatus(schedule, gym.timezone, now);
  const activeOffers = gym.sections.offers ? getActiveOffers(offers, gym.timezone, now) : [];
  const showServices = gym.sections.facilities && facilities.length > 0;
  const showProjects = gym.sections.gallery && gallery.length > 0;
  const showApproach = gym.sections.approach !== false && approach?.steps?.length > 0;
  const types = projectTypes(gallery);
  const visibleProjects = filterProjects(gallery, projectType);

  const links = [
    { id: 'studio', label: 'Studio', visible: true },
    { id: 'services', label: gym.sectionTitles?.facilities ?? 'Services', visible: showServices },
    { id: 'projects', label: 'Projects', visible: showProjects },
    { id: 'approach', label: 'Approach', visible: showApproach },
    { id: 'schedule', label: 'Hours', visible: gym.sections.schedule },
    { id: 'offers', label: 'Offers', visible: activeOffers.length > 0 },
    { id: 'contact', label: 'Contact', visible: true },
  ].filter(({ visible }) => visible);

  // Live businesses open WhatsApp directly; demos (and missing numbers) show a copyable preview.
  function showInquiry(draft, title) {
    if (draft.url) {
      window.open(draft.url, '_blank', 'noopener,noreferrer');
      return;
    }
    setInquiry({ ...draft, title });
  }

  const start = () => showInquiry(getInquiry(gym), 'Start a project');
  const claimOffer = (offer) => showInquiry(getInquiry(gym, offer), offer.title);
  function askAboutProject(project) {
    setOpenProject(null);
    showInquiry(getProjectInquiry(gym, project), 'A project like ' + project.title);
  }

  const whatsappUrl = getWhatsAppUrl(gym);
  const contacts = [
    { label: 'WhatsApp', url: whatsappUrl },
    { label: 'Call ' + gym.contacts.phone, url: gym.contacts.phone && 'tel:' + gym.contacts.phone, icon: Phone },
    { label: 'Instagram', url: gym.contacts.instagram, icon: Instagram },
  ].filter(({ url }) => url);
  const sloganLines = gym.slogan.split('\n');
  useReveal(projectType + visibleProjects.length);
  let sectionNumber = 0;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader gym={gym} links={links} status={status} onJoin={start} />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="hero-grid-lines" aria-hidden="true" />
            <p className="eyebrow">Architecture &amp; Interiors — {gym.location}</p>
            <h1 id="hero-title" aria-label={sloganLines.join(' ')}>
              {sloganLines.map((line, index) => (
                <span className="line" key={index} aria-hidden="true"><span style={{ '--i': index }}>{line}</span></span>
              ))}
            </h1>
            <p className="hero-description">{gym.description}</p>
            <div className="hero-actions">
              <button ref={heroJoin} type="button" className="button button-dark" onClick={start}>Start a project <ArrowRight size={16} aria-hidden="true" /></button>
              {showProjects && <a className="text-link" href="#projects">View selected work <ArrowDown size={16} aria-hidden="true" /></a>}
            </div>
          </div>
          <figure className="hero-photo">
            <Photo image={gym.hero} eager />
            <figcaption className="hero-status"><Status status={status} /></figcaption>
          </figure>
        </section>

        <section id="studio" className="section studio" aria-labelledby="studio-title">
          <div className="shell studio-grid">
            <SectionLabel number={++sectionNumber}>Studio</SectionLabel>
            <div>
              <h2 id="studio-title" className="sr-only">The studio</h2>
              <p className="studio-statement" data-reveal>{gym.introduction}</p>
              <p className="studio-place"><MapPin size={16} aria-hidden="true" /> Studio in {gym.address}. Working across Lebanon.</p>
            </div>
          </div>
        </section>

        {showServices && (
          <section id="services" className="section services" aria-labelledby="services-title">
            <div className="shell">
              <div className="section-head">
                <SectionLabel number={++sectionNumber}>What we do</SectionLabel>
                <h2 id="services-title">{gym.sectionTitles?.facilities ?? 'Services'}</h2>
              </div>
              <ol className="service-grid">
                {facilities.map((service, index) => (
                  <li className="service" key={service.id} data-reveal style={{ '--i': index }}>
                    <div className="service-photo"><Photo image={service} /></div>
                    <span className="service-number" aria-hidden="true">{pad(index + 1)}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {showProjects && (
          <section id="projects" className="section projects" aria-labelledby="projects-title">
            <div className="shell">
              <div className="section-head projects-head">
                <div>
                  <SectionLabel number={++sectionNumber}>Portfolio</SectionLabel>
                  <h2 id="projects-title">{gym.sectionTitles?.gallery ?? 'Selected projects'}</h2>
                </div>
                {types.length > 1 && (
                  <div className="project-filter" role="group" aria-label="Filter projects by type">
                    {['', ...types].map((type) => (
                      <button key={type || 'all'} type="button" aria-pressed={projectType === type} onClick={() => setProjectType(type)}>
                        {type || 'All'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <ul className="project-grid">
                {visibleProjects.map((project, index) => (
                  <li key={project.id} className={'project project-' + (index % 4)} data-reveal style={{ '--i': index % 2 }}>
                    <button type="button" className="project-button" aria-haspopup="dialog" onClick={() => setOpenProject(index)}>
                      <span className="project-photo" onPointerMove={followPointer}><Photo image={project} /><span className="project-chip" aria-hidden="true">View</span></span>
                      {project.title && (
                        <span className="project-caption">
                          <span className="project-title">{project.title}</span>
                          <span className="project-meta">{projectMeta(project)}</span>
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">{visibleProjects.length} projects shown</p>
            </div>
          </section>
        )}

        {showApproach && (
          <section id="approach" className="section approach" aria-labelledby="approach-title">
            <div className="shell approach-grid">
              <div className="approach-copy">
                <SectionLabel number={++sectionNumber}>{approach.title}</SectionLabel>
                <h2 id="approach-title">{approach.statement}</h2>
              </div>
              {approach.file && <div className="approach-photo" data-reveal><Photo image={approach} /></div>}
              <ol className="approach-steps" data-reveal>
                {approach.steps.map((step, index) => (
                  <li key={step.id} style={{ '--i': index }}>
                    <span aria-hidden="true">{pad(index + 1)}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {gym.sections.schedule && <TrainingSchedule schedule={schedule} status={status} timezone={gym.timezone} />}

        {activeOffers.length > 0 && (
          <section id="offers" className="section offers-section" aria-labelledby="offers-title">
            <div className="shell">
              <h2 id="offers-title">Offers</h2>
              <div className="offers-grid">
                {activeOffers.map((offer) => <OfferCard key={offer.id} offer={offer} onClaim={claimOffer} />)}
              </div>
            </div>
          </section>
        )}

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="shell">
            <div className="section-head">
              <SectionLabel number={++sectionNumber}>Contact</SectionLabel>
              <h2 id="contact-title">Start a conversation.</h2>
            </div>
            <div className="contact-grid">
              <div className="contact-visit" data-reveal>
                <h3>Visit the studio</h3>
                <p className="contact-line"><MapPin size={16} aria-hidden="true" /> {gym.address}</p>
                <p className="contact-note">Studio visits are by appointment.</p>
                <dl className="contact-hours" aria-label="Opening hours">
                  {weeklyHours(schedule).map((group, index) => (
                    <div key={group.id}>
                      <dt>{index === 0 && <Clock3 size={15} aria-hidden="true" />}{group.label}</dt><dd>{group.text}</dd>
                    </div>
                  ))}
                </dl>
                {contacts.length > 0 && <div className="contact-links">{contacts.map(({ label, url, icon: Icon }) => (
                  <a key={label} href={url}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</a>
                ))}</div>}
                {gym.contacts.directions && (
                  <a className="text-link" href={gym.contacts.directions} target="_blank" rel="noopener noreferrer">
                    Get directions <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div className="contact-start" data-reveal style={{ '--i': 1 }}>
                <h3>Tell us about your project</h3>
                <p>A new home, an apartment interior, a restaurant or a renovation: share the location, the size and your timing, and we will suggest the next step.</p>
                <button className="button button-light" type="button" onClick={start}>Start a project <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-top">
            <a className="wordmark" href="#home">{gym.logo ? <img src={gym.logo} alt={gym.name} /> : gym.name}</a>
            <nav aria-label="Footer navigation">{links.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
          </div>
          {contacts.length > 0 && <div className="contact-links footer-contacts">{contacts.map(({ label, url }) => <a key={label} href={url}>{label}</a>)}</div>}
          <div className="footer-bottom">
            <span>© {now.getFullYear()} {gym.name} · {gym.address}</span>
            <span>{gym.demo && gym.name + ' is a fictional studio. '}Website concept by Safhatech</span>
          </div>
        </div>
      </footer>

      {showMobileJoin && (
        <div className="mobile-action">
          <button className="button button-dark" type="button" onClick={start}>Start a project <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}

      {openProject !== null && (
        <ProjectDialog projects={visibleProjects} index={openProject} onNavigate={setOpenProject}
          onClose={() => setOpenProject(null)} onInquire={askAboutProject} />
      )}
      {inquiry && <InquiryDialog name={gym.name} demo={gym.demo} inquiry={inquiry} onClose={() => setInquiry(null)} />}
    </>
  );
}
