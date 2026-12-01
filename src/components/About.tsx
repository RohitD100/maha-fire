import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ShieldCheck,
  Target,
  Eye,
  Award,
  BadgeCheck,
  Wallet,
  Settings,
  Flame,
  CheckCircle2,
  Building2,
  Clock,
} from "lucide-react";

// ==========================================
// WHY CHOOSE US DATA
// ==========================================

const advantages = [
  {
    icon: Settings,
    number: "01",
    title: "Customized Solutions",
    description:
      "We pride ourselves on tailoring fire protection solutions to your unique requirements. Your safety is our priority, and every solution is designed around your facility.",
  },
  {
    icon: Wallet,
    number: "02",
    title: "Cost-Effective",
    description:
      "Safety shouldn't break your budget. We deliver dependable fire protection services and quality equipment while keeping your investment in mind.",
  },
  {
    icon: Award,
    number: "03",
    title: "Best-in-Class Pricing",
    description:
      "We offer competitive pricing across our products and services, ensuring exceptional value without compromising on quality or safety.",
  },
];

// ==========================================
// COMPANY STATS
// ==========================================

const companyStats = [
  {
    icon: Clock,
    value: "2009",
    label: "Established Year",
  },
  {
    icon: Building2,
    value: "15+",
    label: "Years of Experience",
  },
  {
    icon: ShieldCheck,
    value: "10+",
    label: "Years of Ethical Conduct",
  },
];

// ==========================================
// COMPANY STORY HIGHLIGHTS
// ==========================================

const storyHighlights = [
  "Turnkey fire protection system solutions",
  "Residential, commercial and industrial expertise",
  "Customized engineering and consultancy",
  "Dedicated installation and maintenance support",
];

// ==========================================
// VISION AND MISSION DATA
// ==========================================

const visionMission = [
  {
    icon: Eye,
    label: "OUR VISION",
    title: "Building a Safer World",
    description:
      "Our vision is to be a leading force in India's fire protection industry. We strive to set new standards in safety, continuously adapt to market needs, and expand our network of satisfied clients. We aim to create a safer world through cost-effective, customized solutions and access to extensive networks and resources.",
  },
  {
    icon: Target,
    label: "OUR MISSION",
    title: "Protecting Lives & Assets",
    description:
      "Our mission is to safeguard lives and protect assets through innovative fire safety solutions. We are dedicated to providing top-quality services, equipment and training, ensuring our clients' peace of mind. We strive to exceed client expectations through ethical conduct and an empowered, well-trained team.",
  },
];

// ==========================================
// REUSABLE SECTION LABEL
// ==========================================

function AboutLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="about-eyebrow">
      <span className="about-eyebrow-dot" />
      {children}
    </span>
  );
}

// ==========================================
// MAIN ABOUT COMPONENT
// ==========================================

export default function About() {
  return (
    <main className="about-page">
      {/* ==================================
          01. ABOUT HERO
      ================================== */}

      <section className="about-hero">
        <div className="about-hero-grid" />

        <div className="about-container">
          <div className="about-hero-content">
            <AboutLabel>ABOUT MAHA FIRE & SAFETY SOLUTIONS</AboutLabel>

            <h1>
              Protecting What
              <br />
              <span>Matters Most.</span>
            </h1>

            <p>
              Your trusted partner in comprehensive fire protection and
              industrial safety solutions. Delivering reliability, innovation
              and excellence since 2009.
            </p>

            <div className="about-hero-actions">
              <Link href="/#contact" className="about-primary-btn">
                Work With Us
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/#projects" className="about-secondary-btn">
                Explore Our Projects
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="about-hero-trust">
              <span>
                <ShieldCheck size={17} />
                Safety First
              </span>

              <span>
                <BadgeCheck size={17} />
                Ethical Conduct
              </span>

              <span>
                <Flame size={17} />
                Since 2009
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div className="about-hero-visual">
            <div className="about-hero-orbit orbit-one" />

            <div className="about-hero-orbit orbit-two" />

            <div className="about-hero-shield">
              <ShieldCheck size={125} strokeWidth={1.1} />
            </div>

            {/* FLOATING CARD TOP */}

            <div className="about-floating-card about-card-top">
              <div className="about-floating-icon">
                <Award size={22} />
              </div>

              <div>
                <strong>Trusted Excellence</strong>
                <span>Committed to your safety</span>
              </div>
            </div>

            {/* FLOATING CARD BOTTOM */}

            <div className="about-floating-card about-card-bottom">
              <div className="about-floating-icon">
                <CheckCircle2 size={22} />
              </div>

              <div>
                <strong>Established 2009</strong>
                <span>Years of dedication</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-establishment">
        <div className="about-container">
          <div className="establishment-card">
            {/* COMPANY IMAGE */}

            <div className="establishment-image">
              <Image
                src="/images/image1.jpg"
                alt="Maha Fire and Safety Solutions company"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="establishment-photo"
              />

              <div className="establishment-image-overlay" />

              <div className="establishment-image-caption">
                <ShieldCheck size={19} />

                <span>Committed to Safety Since 2009</span>
              </div>
            </div>

            {/* ESTABLISHMENT CONTENT */}

            <div className="establishment-content">
              <AboutLabel>OUR FOUNDATION</AboutLabel>

              <h2>
                A Legacy Built on
                <span> Trust & Protection.</span>
              </h2>

              <p>
                Maha Fire & Safety Solutions has been committed to delivering
                dependable fire protection and industrial safety solutions since
                its establishment in 2009.
              </p>

              {/* ESTABLISHMENT YEAR */}

              <div className="establishment-year">
                <div className="establishment-year-number">2009</div>

                <div>
                  <span>ESTABLISHED YEAR</span>

                  <strong>Our Journey Begins</strong>
                </div>
              </div>

              {/* GOVERNMENT AUTHORIZATION */}

              <div className="establishment-license">
                <div className="license-icon">
                  <BadgeCheck size={27} />
                </div>

                <div>
                  <strong>Authorized License Holder</strong>

                  <p>Government of Maharashtra Fire Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-story">
        <div className="about-container">
          <div className="about-story-grid">
            {/* STORY CONTENT */}

            <div className="about-story-content">
              <AboutLabel>WHO WE ARE</AboutLabel>

              <h2>
                Dedicated to Excellence
                <span> in Fire Protection.</span>
              </h2>

              <h3>Maha Fire & Safety Solution: A Commitment to Your Safety</h3>

              <p>
                At Maha Fire & Safety Solution, we are more than just a fire
                protection company; we are your dedicated partner in ensuring
                the safety of lives and assets.
              </p>

              <p>
                Established with a vision of delivering turnkey fire protection
                systems that cater to all facets of your industry, we have grown
                and evolved since our inception in 2009.
              </p>

              <div className="about-core-principle">
                <div className="principle-icon">
                  <Flame size={25} />
                </div>

                <div>
                  <span>OUR CORE PRINCIPLE</span>

                  <h4>&quot;GIVING MORE THAN WHAT YOU CONSUME&quot;</h4>
                </div>
              </div>
            </div>

            {/* STORY HIGHLIGHTS / TIMELINE */}

            <div className="about-story-panel">
              <div className="story-panel-heading">
                <span>OUR JOURNEY</span>

                <h3>
                  Our Evolution
                  <br />& Growth
                </h3>

                <p>
                  From humble beginnings to comprehensive fire protection
                  solutions.
                </p>
              </div>

              {/* TIMELINE */}

              <div className="story-timeline">
                <div className="timeline-item">
                  <span className="timeline-dot" />

                  <div>
                    <strong>2009 — Our Beginning</strong>

                    <p>
                      Started with a commitment to quality products and reliable
                      fire protection services.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot" />

                  <div>
                    <strong>Growth & Expansion</strong>

                    <p>
                      Expanded our capabilities and developed relationships with
                      industries and clients.
                    </p>
                  </div>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot" />

                  <div>
                    <strong>Today — Complete Solutions</strong>

                    <p>
                      Offering comprehensive fire protection, engineering and
                      industrial safety solutions.
                    </p>
                  </div>
                </div>
              </div>

              {/* TIMELINE FOOTER */}

              <div className="story-panel-footer">
                <ShieldCheck size={21} />

                <span>Reliability. Integrity. Safety.</span>
              </div>
            </div>
          </div>

          {/* STORY HIGHLIGHTS */}

          <div className="about-story-highlights">
            {storyHighlights.map((item) => (
              <div className="story-highlight" key={item}>
                <CheckCircle2 size={18} />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="about-advantages">
        <div className="about-container">
          {/* SECTION HEADING */}

          <div className="about-section-heading">
            <AboutLabel>WHY CHOOSE US</AboutLabel>

            <h2>
              Why Businesses Trust
              <span> Maha Fire.</span>
            </h2>

            <p>
              We believe that effective fire protection combines technical
              expertise, dependable service and genuine value for our clients.
            </p>
          </div>

          {/* ADVANTAGE CARDS */}

          <div className="about-advantages-grid">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div className="about-advantage-card" key={item.number}>
                  <div className="advantage-top">
                    <div className="advantage-icon">
                      <Icon size={27} />
                    </div>

                    <span>{item.number}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  {/* CARD FOOTER */}

                  <div className="advantage-bottom">
                    <span>MAHA FIRE ADVANTAGE</span>

                    <ArrowUpRight size={18} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="about-vision-mission">
        <div className="about-container">
          {/* SECTION HEADING */}

          <div className="vision-mission-heading">
            <AboutLabel>OUR PURPOSE & DIRECTION</AboutLabel>

            <h2>
              Our Vision
              <span> & Mission.</span>
            </h2>

            <p>
              Driven by purpose. Guided by integrity. Committed to a safer
              tomorrow.
            </p>
          </div>

          <div className="vision-mission-layout">
            {/* LARGE COMPANY LOGO */}

            <div className="vision-logo-panel">
              <div className="vision-logo-glow" />

              <div className="vision-logo-orbit" />
              <div className="vision-logo-divider" />

              <span className="vision-logo-tagline">
                EVERYTHING ABOUT FIRE & SAFETY
              </span>

              <div className="vision-logo-established">
                <ShieldCheck size={17} />

                <span>ESTABLISHED 2009</span>
              </div>
            </div>

            {/* VISION & MISSION CONTENT */}

            <div
              style={{ marginTop: "10px" }}
              className="vision-mission-content"
            >
              {visionMission.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="vision-mission-card" key={item.label}>
                    <div className="vision-mission-icon">
                      <Icon size={27} />
                    </div>

                    <div className="vision-mission-text">
                      <span>{item.label}</span>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="about-contact-cta" id="contact">
        <div className="about-cta-glow" />

        <div className="about-container">
          <div className="about-cta-inner">
            {/* CTA CONTENT */}

            <div className="about-cta-content">
              <AboutLabel>LET&apos;S BUILD A SAFER FUTURE</AboutLabel>

              <h2>
                <span>Let&apos;s Secure Your Safety Together.</span>
              </h2>

              <span>
                Contact us today to discuss your fire protection needs. Our
                experts are ready to help safeguard your property, assets and
                people.
              </span>
            </div>

            {/* CTA BUTTON */}

            <div className="about-cta-action">
              <Link href="/#contact" className="about-primary-btn">
                Get in Touch Today
                <ArrowUpRight size={19} />
              </Link>

              <span>Your safety is our priority.</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
