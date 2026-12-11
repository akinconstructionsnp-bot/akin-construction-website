import Image from "next/image";
import {
  advantages,
  contactDetails,
  experienceCountries,
  projects,
  projectSteps,
  qualityStandards,
  services,
  teamMembers,
} from "@/lib/site-content";
import { ContactIcon, ServiceIcon } from "@/components/SiteIcons";

export function SiteHeader() {
  return (
    <header className="site-header" id="site-header">
      <div className="nav-wrap">
        <a href="#home" className="nav-logo">
          <Image
            src="/images/brand/noBgLogo.png"
            alt="AKIN Construction & Engineering Consultants Pvt. Ltd."
            width={500}
            height={500}
            className="nav-logo-image"
          />
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#projects">Portfolio</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">
          Get In Touch
        </a>
      </div>
    </header>
  );
}

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner reveal">
        <div className="eyebrow">Born in Birgunj · Built for the World</div>
        <h1>
          Engineering
          <br />
          <em>Excellence</em>
        </h1>
        <p>Construction · Design · Consultancy</p>
        <div className="hero-actions">
          <a className="btn-gold" href="#services">
            Explore Services
          </a>
          <a className="btn-outline" href="#projects">
            View Portfolio
          </a>
        </div>
      </div>
      <div className="scroll-mark">Scroll to explore&nbsp; ↓</div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section reveal" id="about">
      <div className="container about-grid">
        <div
          className="about-photo"
          role="img"
          aria-label="Contemporary home architecture"
        />
        <div>
          <div className="section-kicker">Who We Are</div>
          <h2>
            Born in Birgunj.
            <br />
            Built for the World.
          </h2>
          <p>
            Akin Construction and Engineering Consultants Pvt. Ltd. was
            established in 2025 with a vision to transform Nepal&apos;s
            construction landscape through modern engineering, innovative
            design, and professionalism.
          </p>
          <p>
            Founded by engineers Er. Raj Singh Yadav and Er. Harish Deuba, Akin
            delivers construction, engineering consultancy, architectural
            coordination, interior execution, renovation, project management,
            and controlled demolition.
          </p>
          <p>
            Our professionals bring experience across Nepal, India, the UAE,
            Saudi Arabia, and China.
          </p>
          <div className="stats">
            <div className="stat">
              <strong>2025</strong>
              <span>Year Founded</span>
            </div>
            <div className="stat">
              <strong>6</strong>
              <span>Service Areas</span>
            </div>
            <div className="stat">
              <strong>5</strong>
              <span>Countries of Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section services reveal" id="services">
      <div className="container">
        <div className="section-kicker">What We Do</div>
        <h2>
          Integrated Engineering
          <br />
          &amp; Design Services
        </h2>
        <p>
          From initial concept through final handover, one integrated team
          manages every discipline with precision and accountability.
        </p>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-no">
                {String(index + 1).padStart(2, "0")}
              </div>
              <ServiceIcon name={service.icon} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section reveal" id="process">
      <div className="container">
        <div className="section-kicker">How We Work</div>
        <h2>Our Project Delivery Process</h2>
        <ol className="process-grid" aria-label="Project delivery steps">
          {projectSteps.map((step, index) => (
            <li className="process-card" key={step.title}>
              <span className="process-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AdvantagesSection() {
  return (
    <section className="section advantages" id="why">
      <div className="container">
        <div className="section-kicker">Our Advantage</div>
        <h2>Why Choose Akin?</h2>
        <div className="advantage-grid">
          {advantages.map((advantage) => (
            <article className="advantage-card" key={advantage.title}>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="section projects reveal" id="projects">
      <div className="container">
        <div className="section-kicker">Our Work</div>
        <h2>Project Portfolio</h2>
        <p>
          Residential buildings, commercial spaces, renovations, and interior
          transformations delivered across Nepal with precision and
          craftsmanship.
        </p>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-caption">
                <small>{project.category}</small>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QualitySection() {
  return (
    <section className="section quality" id="quality">
      <div className="container">
        <div className="section-kicker">Our Standards</div>
        <h2>Quality &amp; Safety First</h2>
        <p>
          Akin is committed to quality and safety across every project.
          Accountability and continuous improvement support consistent,
          responsible outcomes.
        </p>
        <p>Our professionals bring experience from:</p>
        <div className="experience-list">
          {experienceCountries.map((country) => (
            <span key={country}>{country}</span>
          ))}
        </div>
        <div className="quality-grid">
          {qualityStandards.map((standard, index) => (
            <article className="quality-card" key={standard.title}>
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <h3>{standard.title}</h3>
              <p>{standard.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnerSection() {
  return (
    <section className="partner-strip">
      <div className="partner-inner">
        <strong>Integrated Design &amp; Engineering</strong>
        <p>
          One coordinated team brings engineering precision and architectural
          thinking together from concept through delivery.
        </p>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section className="section reveal" id="team">
      <div className="container">
        <div className="section-kicker">The People Behind the Work</div>
        <h2>Our Leadership Team</h2>
        <p>
          A multidisciplinary team of engineers and strategists focused on
          precision, integrity, and lasting value.
        </p>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="team-card" key={member.name}>
              <Image
                src={member.image}
                alt={member.name}
                width={member.width}
                height={member.height}
                sizes="(max-width: 760px) 86vw, (max-width: 1100px) 44vw, 23vw"
              />
              <div className="team-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section contact reveal" id="contact">
      <div className="container contact-grid">
        <div>
          <div className="section-kicker">Start a Conversation</div>
          <h2>Let&apos;s Build Something Exceptional</h2>
          <p>
            Whether you have a defined project brief or an idea to explore, our
            team is ready to listen, advise, and deliver.
          </p>
          <address className="company-details">
            Akin Construction and Engineering Consultants Pvt. Ltd.
            <br />
            {contactDetails.location}
            <br />
            {contactDetails.phone}
            <br />
            {contactDetails.email}
          </address>
        </div>
        <div className="contact-panel">
          <h3>Get In Touch</h3>
          <div className="contact-line">
            <ContactIcon name="website" />
            <span>Website</span>
            <a href={`https://${contactDetails.website}`} target="_blank" rel="noopener noreferrer">
              {contactDetails.website}
            </a>
          </div>
          <div className="contact-line">
            <ContactIcon name="location" />
            <span>Headquarters</span>
            {contactDetails.location}
          </div>
          <div className="contact-line">
            <ContactIcon name="email" />
            <span>Email Address</span>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </div>
          <div className="contact-line">
            <ContactIcon name="phone" />
            <span>Phone</span>
            <a href="tel:+9779863666817">{contactDetails.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="reveal">
      <Image
        src="/images/brand/noBgLogo.png"
        alt="AKIN Construction & Engineering Consultants Pvt. Ltd."
        width={500}
        height={500}
        className="footer-logo"
      />
      <div>ENGINEERING EXCELLENCE · BIRGUNJ, NEPAL</div>
      <div>
        © 2025–{new Date().getFullYear()} Akin Construction and Engineering
        Consultants Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
