import Image from "next/image";
import Link from "next/link";
import {
  advantages,
  contactDetails,
  experienceCountries,
  faqs,
  projects,
  projectSteps,
  qualityStandards,
  services,
  teamMembers,
} from "@/lib/site-content";
import { ServiceIcon } from "@/components/SiteIcons";
import ContactForm from "@/components/ContactForm";

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner reveal">
        <div className="eyebrow">
          Construction &amp; Engineering in Birgunj, Nepal
        </div>
        <h1>
          Engineering
          <br />
          <em>Excellence</em>
        </h1>
        <p>Construction · Design · Consultancy</p>
        <div className="hero-actions">
          <Link className="btn-gold" href="/services">
            Explore Services
          </Link>
          <Link className="btn-outline" href="/projects">
            View Portfolio
          </Link>
        </div>
      </div>
      <div className="scroll-mark">Scroll to explore&nbsp; ↓</div>
    </section>
  );
}

export function HomeOverviewSection() {
  const pages = [
    {
      href: "/about",
      title: "About Akin",
      description:
        "Learn about our Birgunj-based construction and engineering consultancy.",
    },
    {
      href: "/services",
      title: "Our Services",
      description:
        "Explore construction, engineering, architecture, interiors, renovation, and demolition.",
    },
    {
      href: "/process",
      title: "Project Process",
      description:
        "See the stages we use to take a project from consultation to handover.",
    },
    {
      href: "/projects",
      title: "Portfolio",
      description:
        "Browse the project categories represented in our portfolio.",
    },
    {
      href: "/team",
      title: "Leadership Team",
      description: "Meet Akin's co-founders and leadership team.",
    },
    {
      href: "/contact",
      title: "Contact Akin",
      description:
        "Send a project enquiry by preparing a message for WhatsApp or email.",
    },
  ] as const;

  return (
    <section className="section home-overview">
      <div className="container">
        <div className="section-kicker">
          Construction Company in Birgunj, Serving Nepal
        </div>
        <h2>Affordable and Premium Construction Options</h2>
        <p>
          Akin Construction and Engineering Consultants Pvt. Ltd. is based in
          Birgunj, Madhesh Province, and accepts projects throughout Nepal,
          including Pokhara. Services include residential, commercial, and
          resort construction, engineering consultancy, in-house architectural
          design, interior solutions, renovation, and controlled demolition.
          Akin discusses affordable options and premium specifications based
          on project scope.
        </p>
        <div className="home-page-links">
          {pages.map((page) => (
            <Link
              className="home-page-link"
              href={page.href}
              key={page.href}
            >
              <h3>{page.title}</h3>
              <p>{page.description}</p>
              <span aria-hidden="true">Explore&nbsp; →</span>
            </Link>
          ))}
        </div>
      </div>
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
            provides construction, engineering consultancy, architectural
            coordination through in-house architects, interior execution,
            renovation, project management, and controlled demolition.
          </p>
          <p>
            Based in Birgunj, Akin accepts projects across Nepal, including
            Pokhara. Our professionals bring experience from Nepal, India, the
            UAE, Saudi Arabia, and China.
          </p>
          <div className="stats">
            <div className="stat">
              <strong>2025</strong>
              <span>Year Founded</span>
            </div>
            <div className="stat">
              <strong>7</strong>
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
          Akin is a private construction company based in Birgunj, providing
          residential, commercial, institutional, and resort construction
          across Nepal, including Pokhara. We discuss cost-conscious options
          and premium specifications according to each project's scope, site,
          and material choices.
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

export function HomeRenovationIdeasSection() {
  const ideas = [
    "Start with a structural inspection before planning cosmetic changes.",
    "Review room layouts, circulation, and storage for the way the household uses the home.",
    "Prioritize kitchen, bathroom, plumbing, and electrical updates in the early plan.",
    "Consider natural light, ventilation, and durable, maintainable finishes.",
    "Set priorities and phase work to keep the renovation aligned with the project budget.",
  ] as const;

  return (
    <section className="section renovation-ideas">
      <div className="container">
        <div className="section-kicker">Home Renovation</div>
        <h2>Full-House Renovation Ideas</h2>
        <p>
          A successful full-house renovation starts with the building&apos;s
          condition and the people who use it. These ideas can help organize an
          early conversation with a renovation company in Birgunj or elsewhere
          in Nepal.
        </p>
        <ul className="renovation-ideas-list">
          {ideas.map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
        <p>
          Akin provides home renovation services in Birgunj and across Nepal.
          Final recommendations depend on a site assessment and project scope.
        </p>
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
          In-house architects work with Akin&apos;s engineering and project
          professionals to coordinate design and delivery for projects across
          Nepal.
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

export function FaqSection() {
  return (
    <section className="section faq-section reveal" id="faq">
      <div className="container">
        <div className="section-kicker">Clear Answers</div>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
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
            <a href={`tel:${contactDetails.phone.replace(/[\s-]/g, "")}`}>
              {contactDetails.phone}
            </a>
            <br />
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </address>
        </div>
        <div className="contact-panel">
          <h3>Send an Enquiry</h3>
          <ContactForm />
          <a
            className="contact-whatsapp-link"
            href={`https://wa.me/${contactDetails.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message us directly on WhatsApp
          </a>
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
