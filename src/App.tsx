import { contact, cvs, events, leadership, natom } from './content';

const base = import.meta.env.BASE_URL;
const nav = [
  { href: '#work', text: 'Event work' },
  { href: '#leadership', text: 'Leadership' },
  { href: '#about', text: 'About' },
  { href: '#cv', text: 'CV' },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className={diagonal ? "arrow diagonal" : "arrow"}>→</span>;
}

function Header() {
  return (
    <header className="site-header" id="top">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Carlo Barone, home">
          <img className="brand-mark" src={base + 'favicon.svg?v=2'} alt="" width="44" height="44" />
          <span>Carlo Barone<small>EVENT & PROJECT COORDINATION</small></span>
        </a>
        <nav aria-label="Main navigation">
          {nav.map(item => <a key={item.href} href={item.href}>{item.text}</a>)}
        </nav>
        <a className="button header-contact" href="#contact">Get in touch <Arrow diagonal /></a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Event & project coordinator · Stockholm</p>
        <h1 id="hero-title">Bringing people <em>together.</em><br />Making it work.</h1>
        <p className="hero-intro">I’m Carlo. I help turn ambitious ideas into events that work — from concerts and orchestra tours to a three-day Nordic music festival.</p>
        <div className="actions">
          <a className="button primary" href="#work">Explore my event work <Arrow /></a>
          <a className="text-link" href="#cv">View my CV <Arrow diagonal /></a>
        </div>
      </div>
      <figure className="hero-photo">
        <div className="portrait-frame">
          <img src={base + 'portrait.jpg'} alt="Portrait of Carlo Barone" width="3934" height="3953" fetchPriority="high" />
        </div>
        <figcaption><span>Carlo Barone</span><span>Photo © Allan Kamuran</span></figcaption>
        <div className="portrait-accent" aria-hidden="true"><span /><span /><span /></div>
      </figure>
    </section>
  );
}

function Natom() {
  return (
    <section className="feature" id="work" aria-labelledby="feature-title">
      <div className="wrap feature-inner">
        <div className="section-top light">
          <p className="eyebrow">Featured event</p>
          <span>{natom.dates}</span>
        </div>
        <div className="feature-heading">
          <div>
            <p className="role-label">{natom.role}</p>
            <h2 id="feature-title">{natom.title}<span aria-hidden="true">.</span></h2>
            <h3>{natom.subtitle}</h3>
          </div>
          <p>{natom.overview}</p>
        </div>
        <dl className="stats">
          {natom.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
        </dl>
        <div className="feature-details">
          <article>
            <h3>What I coordinated</h3>
            <ul className="responsibilities">
              {natom.responsibilities.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p>{natom.contribution}</p>
          </article>
          <article className="outcome">
            <p className="eyebrow">Preliminary outcome</p>
            <h3>~SEK 50,000 <span>surplus</span></h3>
            <p>{natom.outcome}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function EventWork() {
  return (
    <section className="wrap section events-section" aria-labelledby="events-title">
      <div className="section-heading">
        <div><p className="eyebrow">Selected experience</p><h2 id="events-title">More events,<br />more ways to connect.</h2></div>
        <p>Different scales and formats, with the same focus on planning, people and delivery.</p>
      </div>
      <div className="event-grid">
        {events.map(event => (
          <article className={'event-card ' + event.color} key={event.id}>
            <div className="card-meta"><span>{event.category}</span><span>{event.dates}</span></div>
            <div className="card-title"><h3>{event.title}</h3><span className="card-motif" aria-hidden="true"><i /><i /><i /></span></div>
            <div className="card-body"><p className="event-role">{event.role}</p><p>{event.description}</p></div>
            <p className="card-highlight"><span aria-hidden="true">→</span> {event.highlight}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="leadership" id="leadership" aria-labelledby="leadership-title">
      <div className="wrap section leadership-layout">
        <div>
          <p className="eyebrow">Continuing responsibilities</p>
          <h2 id="leadership-title">Leading beyond a single event.</h2>
          <p>Alongside individual events, I’ve held elected and operational roles involving planning, communication and responsibility for groups in student music organizations.</p>
        </div>
        <ul className="role-list">
          {leadership.map(item => (
            <li key={item.role + item.organization}>
              <div><h3>{item.role}</h3><p>{item.organization}</p></div><span>{item.dates}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="wrap section about" id="about" aria-labelledby="about-title">
      <div><p className="eyebrow">About me</p><h2 id="about-title">A people-first approach to planning.</h2></div>
      <div className="about-copy">
        <p>I plan and coordinate concerts, festivals and community events. My experience covers budgets, team coordination, communication and logistics, with a background in frontend development and human-centred interaction design.</p>
        <p>From 2023–2026 I worked as a frontend developer and UX designer at Neovici AB, collaborating across product, design and engineering teams. I hold an MSc in Interactive Media Technology from KTH and a BSc in Cinema and Media Engineering from Politecnico di Torino.</p>
        <p className="languages"><strong>Languages:</strong> Swedish and English (professional), Italian (native), Spanish (fluent).</p>
        <a href={contact.technicalPortfolio} className="text-link" target="_blank" rel="noreferrer">Explore my design & engineering portfolio <Arrow diagonal /></a>
      </div>
    </section>
  );
}

function Cv() {
  return (
    <section className="wrap cv-section" id="cv" aria-labelledby="cv-title">
      <div><p className="eyebrow">Résumé</p><h2 id="cv-title">Take my experience with you.</h2><p>Event coordination, logistics, budgets and organizational leadership.</p></div>
      <div className="cv-links">
        {cvs.map(cv => <a className="cv-link" key={cv.filename} href={base + 'cv/' + cv.filename} download><span><strong>{cv.language}</strong><small>PDF · Event coordination CV</small></span><span className="download-icon" aria-hidden="true">↓</span></a>)}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <div className="contact-body">
          <div><p className="eyebrow">Let's work together</p><h2>Planning an event<br />or building a team?</h2><p>I’m interested in event coordination, project coordination and workplace roles.</p></div>
          <div className="contact-actions">
            <a className="button primary" href={'mailto:' + contact.email}>Email me <Arrow diagonal /></a>
            <a className="button outline" href={contact.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow diagonal /></a>
            <a className="email" href={'mailto:' + contact.email}>{contact.email}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Carlo Barone</span><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Natom />
        <EventWork />
        <Leadership />
        <About />
        <Cv />
      </main>
      <Contact />
    </>
  );
}
