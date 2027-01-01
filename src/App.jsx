import React, { useState } from "react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services & Products", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

const serviceGroups = [
  {
    eyebrow: "01 / PHARMACEUTICAL",
    title: "Pharmaceutical Services",
    description:
      "Research and development support for drug substances and products, from process insight to technology transfer.",
    icon: "flask",
    items: [
      "Drug Substance Trading",
      "Drug Product Trading",
      "API Process Research",
      "Process Development",
      "Technology Transfer",
      "Manufacturing Consultations",
    ],
  },
  {
    eyebrow: "02 / ANALYTICAL",
    title: "Analytical Services",
    description:
      "Specialist consultation to support pharmaceutical analytical requirements and decision-making.",
    icon: "chart",
    items: ["Analytical Expert Consultations"],
  },
  {
    eyebrow: "03 / PRODUCTS",
    title: "Products & Supplies",
    description:
      "Selected analytical products and pharmaceutical supplies for laboratory and research needs.",
    icon: "vial",
    items: [
      "Pharmaceutical Impurities",
      "Reference Standards",
      "HPLC Columns",
      "GC Columns",
    ],
  },
];

function Icon({ name, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const drawings = {
    flask: (
      <>
        <path d="M9 3h6M10 3v6.2L4.9 18a2 2 0 0 0 1.7 3h10.8a2 2 0 0 0 1.7-3L14 9.2V3" />
        <path d="M7.5 15h9M9 18h.01M14.5 17h.01" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5M4 19h17" />
        <path d="m7 15 4-4 3 2 6-7" />
        <path d="M16 6h4v4" />
      </>
    ),
    vial: (
      <>
        <path d="M9 3h6v4l2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-2V3Z" />
        <path d="M9 7h6M7 12h10M10 16h4" />
      </>
    ),
    molecule: (
      <>
        <circle cx="7" cy="7" r="2.4" />
        <circle cx="17" cy="6" r="2" />
        <circle cx="12" cy="17" r="2.7" />
        <path d="m9.2 7 5.7-.7M8 9l2.7 5.5m5.1-6.7-2.6 6.4" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14m-7-7h14" />,
  };

  return <svg {...common}>{drawings[name] || drawings.flask}</svg>;
}

function Brand({ inverse = false }) {
  return (
    <a className={`brand${inverse ? " brand--inverse" : ""}`} href="#home" aria-label="ActChem Pharma Lifesciences home">
      <img className="brand__logo" src={`${import.meta.env.BASE_URL}actchem-logo.png`} alt="" />
    </a>
  );
}

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-heading__copy">{copy}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-nav${menuOpen ? " primary-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <Icon name="arrow" size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__image" aria-hidden="true" />
      <div className="hero__pattern" aria-hidden="true" />
      <div className="container hero__content">
        <div className="hero__copy">
          <p className="hero__eyebrow"><span /> ACTCHEM PHARMA LIFESCIENCES</p>
          <h1>Pharmaceutical Research, Development &amp; Solutions</h1>
          <p className="hero__description">
            Your Partner in Pharmaceutical Research, Process Development and Analytical Solutions.
          </p>
          <div className="hero__actions">
            <a className="button button--accent" href="#services">
              Explore Our Services <Icon name="arrow" size={17} />
            </a>
            <a className="button button--outline" href="#contact">Contact Us</a>
          </div>
        </div>
        <div className="hero__note">
          <span className="hero__note-icon"><Icon name="molecule" size={22} /></span>
          <span>Research-minded.<br /><strong>Solutions-focused.</strong></span>
        </div>
        <a className="hero__scroll" href="#about"><span /> Scroll to explore</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <div className="container about__layout">
        <div className="about__visual">
          <img
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=85"
            alt="Pharmaceutical researcher working with laboratory glassware"
          />
          <div className="about__image-caption">
            <span className="caption-mark"><Icon name="flask" size={22} /></span>
            <span><strong>Science-led support</strong><small>For pharmaceutical needs</small></span>
          </div>
          <div className="about__visual-accent" aria-hidden="true" />
        </div>
        <div className="about__content">
          <SectionHeading
            eyebrow="ABOUT ACTCHEM"
            title="A partner for pharmaceutical progress."
          />
          <p className="about__lead">
            ActChem Pharma Lifesciences is engaged in drug substance and drug product trading, API process research, process development, technology transfer and manufacturing consultations.
          </p>
          <p className="body-copy">
            We also provide analytical expert consultations and supply pharmaceutical analytical products. Our work connects pharmaceutical research and development needs with practical technical and supply support.
          </p>
          <div className="about__points">
            <span><Icon name="check" size={17} /> Research &amp; process development</span>
            <span><Icon name="check" size={17} /> Analytical consultation &amp; products</span>
          </div>
          <a className="text-link" href="#services">Discover our capabilities <Icon name="arrow" size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ group, index }) {
  return (
    <article className={`service-card service-card--${index + 1}`}>
      <div className="service-card__top">
        <span className="service-card__icon"><Icon name={group.icon} size={27} /></span>
        <span className="service-card__number">{group.eyebrow}</span>
      </div>
      <h3>{group.title}</h3>
      <p className="service-card__description">{group.description}</p>
      <ul>
        {group.items.map((item) => (
          <li key={item}><span><Icon name="arrow" size={14} /></span>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="services__heading">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Services & Products"
            copy="Connected expertise and supplies to support pharmaceutical research, development and analytical work."
          />
          <a className="text-link services__link" href="#contact">Discuss your requirements <Icon name="arrow" size={17} /></a>
        </div>
        <div className="services__grid">
          {serviceGroups.map((group, index) => (
            <ServiceCard group={group} index={index} key={group.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="container contact__layout">
        <div className="contact__intro">
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="Let’s start a conversation."
            copy="Tell us what you’re working on. We welcome enquiries about our pharmaceutical services, analytical consultation and products."
          />
          <div className="contact__aside">
            <span className="contact__aside-icon"><Icon name="molecule" size={23} /></span>
            <p>Share a little about your requirements, and our team can follow up with you.</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <div className="contact-form__row">
            <label>
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" placeholder="you@company.com" autoComplete="email" />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input type="text" name="subject" placeholder="How can we help?" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="4" placeholder="Tell us a little about your enquiry..." />
          </label>
          <button className="button button--accent contact-form__submit" type="submit">
            Send enquiry <Icon name="arrow" size={17} />
          </button>
          <p className="contact-form__note">Prototype form — your message will not be sent.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand inverse />
          <p>
            Pharmaceutical research, process development and analytical solutions—alongside pharmaceutical products and supplies.
          </p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          {navigation.slice(0, 4).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-links">
          <h3>Services &amp; Products</h3>
          <a href="#services">Pharmaceutical Services</a>
          <a href="#services">Analytical Services</a>
          <a href="#services">Products &amp; Supplies</a>
          <a href="#contact">Contact Us <Icon name="arrow" size={14} /></a>
        </div>
        <a className="footer-contact" href="#contact" aria-label="Go to contact form">
          <span>Have a requirement?</span>
          <strong>Let’s talk <Icon name="arrow" size={19} /></strong>
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ActChem Pharma Lifesciences. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
