import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Flame,
  ClipboardCheck,
  FileCheck,
  DraftingCompass,
  HardHat,
  CheckCircle2,
  Clock,
  Phone,
  Shield,
  Activity,
  Siren,
  Calculator,
  Network,
  Wrench,
  BadgeCheck,
  Zap,
  GraduationCap,
  Building2,
  Settings,
} from "lucide-react";

// ==========================================
// SERVICES DATA
// ==========================================

const services = [
  {
    number: "01",
    icon: DraftingCompass,
    title: "Fire System Design",
    subtitle: "DESIGN & ENGINEERING",
    description:
      "Customized fire protection system designs for residential, commercial and industrial facilities.",
    tags: ["System Layouts", "Risk Assessment", "Hydraulic Calculations"],
    href: "#fire-design",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Fire Systems AMC",
    subtitle: "MAINTENANCE & SUPPORT",
    description:
      "Comprehensive annual maintenance contracts to keep your fire protection equipment reliable.",
    tags: ["Routine Inspection", "Testing", "Preventive Maintenance"],
    href: "#fire-amc",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Fire Audit & NOC",
    subtitle: "AUDIT & COMPLIANCE",
    description:
      "Professional fire safety audits, compliance assessments and assistance with Fire NOC.",
    tags: ["Fire Safety Audit", "Fire NOC", "Compliance"],
    href: "#fire-audit",
  },
  {
    number: "04",
    icon: Network,
    title: "Design & Consultancy",
    subtitle: "TECHNICAL CONSULTANCY",
    description:
      "Expert engineering consultancy for fire protection, industrial piping and project planning.",
    tags: ["Engineering", "Project Planning", "Consultancy"],
    href: "#consultancy",
  },
  {
    number: "05",
    icon: HardHat,
    title: "Industrial Safety Products",
    subtitle: "SAFETY EQUIPMENT & SUPPLIES",
    description:
      "Industrial safety products and personal protective equipment to protect your workforce.",
    tags: ["PPE", "Electrical Safety", "Emergency Equipment"],
    href: "#safety-products",
  },
];

// ==========================================
// FIRE DESIGN FEATURES
// ==========================================

const designFeatures = [
  {
    title: "Customization",
    description: "Solutions tailored to your facility and operational needs.",
  },
  {
    title: "Compliance",
    description: "Designs aligned with applicable fire safety standards.",
  },
  {
    title: "Risk Assessment",
    description: "Identification of hazards and appropriate protection.",
  },
  {
    title: "Innovation",
    description: "Modern technologies for effective fire protection.",
  },
  {
    title: "Integration",
    description: "Seamless integration with existing infrastructure.",
  },
  {
    title: "Scalability",
    description: "Systems designed to accommodate future expansion.",
  },
];

// ==========================================
// AMC SERVICES
// ==========================================

const amcServices = [
  "Fire Extinguisher Refilling & Testing",
  "Fire Hydrant System Servicing",
  "Fire Alarm System Servicing",
  "Fire Diesel Engine Servicing",
  "Fire Suppression System Servicing",
  "Routine Inspection & Testing",
  "Emergency Response Coordination",
  "Compliance Documentation & Reporting",
];

// ==========================================
// CONSULTANCY SERVICES
// ==========================================

const consultancyServices = [
  {
    icon: GraduationCap,
    title: "Basic Fire & Safety Training",
    description:
      "Practical training to prepare employees for fire emergencies.",
  },
  {
    icon: Siren,
    title: "Fire System Layouts",
    description:
      "Hydrant, sprinkler, detection, alarm and public address layouts.",
  },
  {
    icon: Network,
    title: "Industrial Piping Layouts",
    description: "Chilled water and process piping system planning.",
  },
  {
    icon: Calculator,
    title: "Project Budget Estimation",
    description: "Project budget costing and technical planning.",
  },
  {
    icon: Activity,
    title: "Fire Hydraulic Calculations",
    description: "Hydraulic calculations for hydrant and sprinkler systems.",
  },
  {
    icon: Building2,
    title: "Engineering Consultancy",
    description: "Technical guidance for industrial and commercial facilities.",
  },
];

// ==========================================
// INDUSTRIAL SAFETY PRODUCTS
// ==========================================

const productCategories = [
  {
    icon: HardHat,
    title: "Personal Protective Equipment",
    description: "Safety helmets, gloves, jackets, boots and goggles.",
  },
  {
    icon: Zap,
    title: "Electrical Safety",
    description:
      "Essential electrical safety equipment for industrial environments.",
  },
  {
    icon: ShieldCheck,
    title: "Industrial Safety Products",
    description:
      "Workplace protection equipment and industrial safety supplies.",
  },
  {
    icon: Siren,
    title: "Emergency Safety Equipment",
    description: "Emergency exit signage, lighting and safety equipment.",
  },
];

// ==========================================
// REUSABLE SECTION LABEL
// ==========================================

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="services-eyebrow">
      <span className="visual-dot" />
      {children}
    </span>
  );
}

// ==========================================
// REUSABLE SERVICE VISUAL
// ==========================================

function ServiceVisual({
  type,
  label,
}: {
  type: "design" | "amc" | "audit" | "consultancy" | "products";
  label: string;
}) {
  const visuals = {
    design: (
      <div className="design-blueprint">
        <DraftingCompass size={95} strokeWidth={1.2} />
        <span>ENGINEERED PROTECTION</span>
      </div>
    ),

    amc: (
      <div className="amc-main-icon">
        <Settings size={110} strokeWidth={1.1} />
        <div className="amc-clock">
          <Clock size={28} />
        </div>
      </div>
    ),

    audit: (
      <div className="audit-document">
        <FileCheck size={85} strokeWidth={1.2} />
        <div className="audit-lines">
          <span />
          <span />
          <span />
        </div>
        <div className="audit-stamp">
          <BadgeCheck size={20} />
          VERIFIED
        </div>
      </div>
    ),

    consultancy: (
      <div className="consultancy-main-icon">
        <Network size={105} strokeWidth={1.2} />
        <div className="consultancy-mini-icon">
          <Calculator size={25} />
        </div>
      </div>
    ),

    products: (
      <div className="products-main-icon">
        <HardHat size={115} strokeWidth={1.2} />
        <div className="products-check">
          <CheckCircle2 size={27} />
        </div>
      </div>
    ),
  };

  return (
    <div className="service-detail-visual">
      <div className="detail-visual-grid" />

      {visuals[type]}

      <div className="visual-label">
        <span className="visual-dot" />
        {label}
      </div>
    </div>
  );
}

// ==========================================
// REUSABLE READ MORE BUTTON
// ==========================================

function ReadMoreButton() {
  return (
    <Link href="/contact" className="service-read-more">
      Discuss Your Requirements
      <ArrowUpRight size={16} />
    </Link>
  );
}

// ==========================================
// SERVICES PAGE COMPONENT
// ==========================================

export default function Services() {
  return (
    <main className="services-page">
      {/* HERO SECTION */}
      <section className="services-hero">
        <div className="services-hero-grid" />
        <div className="services-hero-glow" />

        <div className="services-hero-inner">
          <div className="services-hero-content">
            <SectionLabel>OUR SERVICES</SectionLabel>

            <h1>
              Complete Fire
              <br />
              Protection.
              <br />
              <span className="services-gradient">Total Safety.</span>
            </h1>

            <p>
              Discover a range of professional fire protection and industrial
              safety solutions. At Maha Fire & Safety Solutions, we combine
              engineering expertise, innovative technology and dependable
              service to protect lives and valuable assets.
            </p>

            <div className="services-hero-actions">
              <Link href="#all-services" className="services-primary-btn">
                Explore Our Services
                <ArrowUpRight size={17} />
              </Link>

              <Link href="/contact" className="services-secondary-btn">
                Talk to Our Experts
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="services-trust-line">
              <span>
                <ShieldCheck size={15} />
                Safety First
              </span>

              <span>
                <CheckCircle2 size={15} />
                Expert Solutions
              </span>

              <span>
                <Activity size={15} />
                Reliable Support
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}

          <div className="services-hero-visual">
            <div className="services-orbit orbit-one" />
            <div className="services-orbit orbit-two" />

            <div className="services-shield">
              <div className="services-shield-inner">
                <Shield size={115} strokeWidth={1.1} />
              </div>
            </div>

            <div className="services-floating-card floating-card-one">
              <Flame size={24} />

              <div>
                <strong>Fire Protection</strong>
                <span>Advanced Safety Systems</span>
              </div>
            </div>

            <div className="services-floating-card floating-card-two">
              <ShieldCheck size={24} />

              <div>
                <strong>Complete Safety</strong>
                <span>Protection You Can Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* // ========================================== // SERVICES OVERVIEW //
      ========================================== */}
      <section className="services-overview" id="all-services">
        <div className="services-container">
          <div className="services-section-heading">
            <SectionLabel>WHAT WE DO</SectionLabel>

            <h2>
              Discover a Range of
              <br />
              <span className="services-gradient">Professional Solutions</span>
            </h2>

            <p>
              At Maha Fire & Safety Solutions, we take pride in offering a
              comprehensive suite of fire and safety services designed to
              protect lives and safeguard valuable assets. Our expert team
              delivers tailored solutions to meet the unique needs of various
              industries.
            </p>
          </div>
          {/* // ========================================== // SERVICE OVERVIEW
          CARDS // ========================================== */}
          <div className="services-card-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href={service.href}
                  key={service.number}
                  className="services-overview-card"
                >
                  <div className="services-card-top">
                    <div className="services-card-icon">
                      <Icon size={27} />
                    </div>

                    <span>{service.number}</span>
                  </div>

                  <h4>{service.subtitle}</h4>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="services-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="services-card-link">
                    Explore Service
                    <ArrowUpRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      {/* // ========================================== // FIRE SYSTEM DESIGN //
      ========================================== */}
      <section className="service-detail-section" id="fire-design">
        <div className="services-container service-detail-layout">
          <ServiceVisual type="design" label="FIRE SYSTEM ENGINEERING" />

          <div className="service-detail-content">
            <SectionLabel>01 / FIRE SYSTEMS DESIGN</SectionLabel>

            <h2>
              Comprehensive
              <br />
              <span className="services-gradient">Fire System Design</span>
              Services
            </h2>

            <p>
              At Maha Fire & Safety Solutions, we provide comprehensive fire
              system design services tailored to your specific requirements.
              Whether residential, commercial or industrial, our expertise helps
              create effective fire protection systems for your property.
            </p>

            <p>
              Fire system design is more than engineering for us. It is a
              commitment to safety, reliability and the protection of your
              people and assets.
            </p>

            <h3 className="service-subheading">
              Key Aspects of Our Design Services
            </h3>

            <div className="design-feature-grid">
              {designFeatures.map((feature, index) => (
                <div className="design-feature" key={feature.title}>
                  <span>0{index + 1}</span>

                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <ReadMoreButton />
          </div>
        </div>
      </section>
      {/* // ========================================== // FIRE SYSTEM AMC //
      ========================================== */}
      <section className="service-detail-section service-alt" id="fire-amc">
        <div className="services-container service-detail-layout reverse-layout">
          <div
            style={{ marginBottom: "20px" }}
            className="service-detail-content"
          >
            <SectionLabel>02 / MAINTENANCE & SERVICE</SectionLabel>

            <h2>
              Comprehensive
              <br />
              <span className="services-gradient">Fire Systems AMC</span>
            </h2>

            <p>
              Ensuring the optimal performance of your fire protection systems
              is crucial for the safety and security of your premises. Our
              comprehensive Annual Maintenance Contract services help keep your
              equipment and systems in peak operating condition.
            </p>

            <p>
              Our skilled professionals provide proactive inspections,
              maintenance and servicing to support dependable system performance
              throughout the year.
            </p>

            <h3 className="service-subheading">
              What&#39;s Included in Our AMC Service?
            </h3>

            <div className="service-check-list">
              {amcServices.map((service) => (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginBottom: "15px",
                    alignItems: "center",
                  }}
                  className="service-check-item"
                  key={service}
                >
                  <CheckCircle2 size={18} style={{ marginRight: "20px" }} />
                  {service}
                </div>
              ))}
            </div>

            <ReadMoreButton />
          </div>

          <ServiceVisual type="amc" label="PREVENTIVE MAINTENANCE" />
        </div>
      </section>
      {/* // ========================================== // FIRE AUDIT & NOC //
      ========================================== */}
      <section className="service-detail-section" id="fire-audit">
        <div className="services-container service-detail-layout">
          <ServiceVisual type="audit" label="FIRE SAFETY COMPLIANCE" />

          <div className="service-detail-content">
            <SectionLabel>03 / FIRE AUDIT & NOC</SectionLabel>

            <h2>
              Comprehensive Fire
              <br />
              <span className="services-gradient">Audits & Compliance</span>
            </h2>

            <p>
              We offer specialized fire safety auditing and compliance
              assistance to help businesses and establishments assess their fire
              protection arrangements and work towards meeting applicable
              regulations.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                marginBottom: "15px",
                alignItems: "center",
              }}
              className="audit-service-block"
            >
              <h3>
                <ClipboardCheck size={20} />
              </h3>
              <div style={{ marginLeft: "20px" }}>
                <h3 style={{ fontWeight: "bold" }}>Fire & Safety Audits</h3>
                <p>
                  Our experienced team assesses your facility&#39;s fire safety
                  measures, identifies potential risks and provides
                  recommendations for improvements.
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                marginBottom: "15px",
                alignItems: "center",
              }}
              className="audit-service-block"
            >
              <h3>
                <FileCheck size={20} />
              </h3>
              <div style={{ marginLeft: "20px" }}>
                <h3 style={{ fontWeight: "bold" }}>Fire NOC Services</h3>
                <p>
                  Assistance with the Fire No Objection Certificate application
                  process and supporting documentation required for your
                  establishment.
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                marginBottom: "15px",
                alignItems: "center",
              }}
              className="audit-service-block"
            >
              <h3>
                <BadgeCheck size={20} />
              </h3>
              <div style={{ marginLeft: "20px" }}>
                <h3 style={{fontWeight:'bold'}}> FORM A & B Compliance</h3>
                <p>
                  Assistance with applicable fire safety compliance
                  documentation and related requirements.
                </p>
              </div>
            </div>

            <ReadMoreButton />
          </div>
        </div>
      </section>
      {/* // ========================================== // DESIGN & CONSULTANCY //
      ========================================== */}
      <section className="service-detail-section service-alt" id="consultancy">
        <div className="services-container service-detail-layout reverse-layout">
          <div style={{marginBottom:"30px"}} className="service-detail-content">
            <SectionLabel>04 / DESIGN & CONSULTANCY</SectionLabel>

            <h2>
              Expert Engineering
              <br />
              <span className="services-gradient">Design & Consultancy</span>
            </h2>

            <p>
              At Maha Fire & Safety Solutions, we provide expert engineering and
              consultancy services for fire alarm, firefighting and industrial
              infrastructure systems.
            </p>

            <p>
              Our team combines technical knowledge, practical experience and
              innovative planning to deliver solutions suited to commercial,
              residential and industrial environments.
            </p>

            <h3 className="service-subheading">
              Our Design & Consultancy Services
            </h3>

            <div className="consultancy-grid">
              {consultancyServices.map((service) => {
                const Icon = service.icon;

                return (
                  <div style={{display:'flex', gap:'20px', alignItems:'center', marginBottom:"20px"}} className="consultancy-item" key={service.title}>
                    <Icon size={23} />
                    <div>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="consultancy-conclusion">
              <p style={{marginBottom:"20px"}}>
                Let us partner with you to build a safer and more efficient
                future through reliable engineering and consultancy solutions.
              </p>
            </div>

            <ReadMoreButton />
          </div>

          <ServiceVisual type="consultancy" label="ENGINEERING CONSULTANCY" />
        </div>
      </section>
      {/* // ========================================== // INDUSTRIAL SAFETY
      PRODUCTS // ========================================== */}
      <section className="service-detail-section" id="safety-products">
        <div className="services-container service-detail-layout">
          <ServiceVisual type="products" label="INDUSTRIAL SAFETY EQUIPMENT" />

          <div className="service-detail-content">
            <SectionLabel>05 / SAFETY PRODUCTS</SectionLabel>

            <h2>
              Trusted Source for
              <br />
              <span className="services-gradient">
                Industrial Safety Products
              </span>
            </h2>

            <p>
              Maha Fire & Safety Solutions is your reliable partner for fire
              alarms, firefighting systems and essential industrial safety
              equipment.
            </p>

            <p>
              We offer a wide range of protective equipment and workplace safety
              products designed to help safeguard your workforce, facilities and
              valuable assets.
            </p>

            <h3 className="service-subheading">Our Product Categories</h3>

            <div className="product-category-grid">
              {productCategories.map((product) => {
                const Icon = product.icon;

                return (
                  <div style={{display:'flex', gap:"20px", marginBottom:"20px", alignItems:'center'}} className="product-category" key={product.title}>
                    <div>
                      <Icon size={22} />
                    </div>

                    <section>
                      <h4>{product.title}</h4>

                      <p>{product.description}</p>
                    </section>
                  </div>
                );
              })}
            </div>

            <ReadMoreButton />
          </div>
        </div>
      </section>
      {/* // ========================================== // FINAL CONTACT CTA //
      ========================================== */}
      {/* <section className="services-bottom-banner" id="contact">
        <div className="services-container">
          <div className="services-bottom-inner">
            <div>
              <SectionLabel>LET&#39;S WORK TOGETHER</SectionLabel>

              <h2>
                Get in Touch Today.
                <br />
                <span className="services-gradient">
                  Let&#39;s Secure Your Safety.
                </span>
              </h2>

              <p>
                Contact us to discuss your fire protection and industrial safety
                requirements. Our team is ready to help you protect your people,
                property and assets. Your safety is our priority.
              </p>
            </div>

            <div className="services-bottom-action">
              <div className="bottom-shield">
                <ShieldCheck size={55} />
              </div>

              <Link href="tel:+919922410372" className="services-primary-btn">
                <Phone size={17} />
                Contact Us Now
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="mailto:maharastrafire101@gmail.com"
                className="services-phone-link"
              >
                Email Our Team
                <ArrowUpRight size={14} />
              </Link>

              <span className="services-phone-link">
                +91 9922410372 | 9595555070
              </span>
            </div>
          </div>
        </div>
      </section> */}
    </main>
  );
}
