
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Lock,
  Database,
  FileText,
  Users,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const sections = [
  {
    id: "information",
    title: "Information We Collect",
    icon: Database,
    content:
      "We may collect personal and professional information that you voluntarily provide to us when inquiring about our services, including:",
    points: [
      {
        title: "Contact Information",
        description:
          "Name, email address, phone number, and physical address.",
      },
      {
        title: "Business Details",
        description:
          "Company name, industry type, and specific fire safety requirements for your assets or facilities.",
      },
      {
        title: "Communication Data",
        description:
          "Records of any correspondence between you and Maha Fire & Safety Solutions.",
      },
    ],
  },
  {
    id: "usage",
    title: "How We Use Your Information",
    icon: FileText,
    content:
      "Driven by our entrepreneurial spirit and commitment to excellence, we use your data to:",
    points: [
      {
        title: "Customized Solutions",
        description:
          "Provide customized turnkey fire protection solutions.",
      },
      {
        title: "Service Management",
        description:
          "Process service requests and manage project installations.",
      },
      {
        title: "Relevant Updates",
        description:
          "Send relevant updates regarding fire safety regulations, training, or system maintenance.",
      },
      {
        title: "Continuous Improvement",
        description:
          "Improve our internal processes and staff training programs to better serve your needs.",
      },
    ],
  },
  {
    id: "protection",
    title: "Data Protection and Ethical Conduct",
    icon: Lock,
    content:
      "In alignment with our decade-long record of ethical conduct, we prioritize the security of your data:",
    points: [
      {
        title: "Confidentiality",
        description:
          "We do not sell, trade, or rent your personal identification information to third parties.",
      },
      {
        title: "Industry Standards",
        description:
          "We implement appropriate data collection, storage, and processing practices to protect against unauthorized access or disclosure.",
      },
      {
        title: "Staff Empowerment",
        description:
          "Our team is trained in data handling to ensure your business information remains secure.",
      },
    ],
  },
  {
    id: "disclosure",
    title: "Third-Party Disclosure",
    icon: Users,
    content:
      "We only share information with trusted partners or consultants necessary to execute your fire protection projects. We ensure these parties adhere to strict confidentiality agreements. We may also disclose information if required by Indian law or to protect our legal rights.",
  },
  {
    id: "rights",
    title: "Your Rights",
    icon: ShieldCheck,
    content: "You have the right to:",
    points: [
      {
        title: "Access",
        description:
          "Access the personal information we hold about you.",
      },
      {
        title: "Correction",
        description:
          "Request corrections to any inaccurate or incomplete data.",
      },
      {
        title: "Communication Preferences",
        description:
          "Opt-out of any future marketing or informational communications.",
      },
    ],
  },
  {
    id: "updates",
    title: "Updates to This Policy",
    icon: FileText,
    content:
      "Maha Fire & Safety Solutions reserves the right to update this privacy policy at any time. We encourage users to frequently check this page for any changes to stay informed about how we are protecting the personal information we collect.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />

      <main className="privacy-page">
        {/* HERO */}
        <section className="privacy-hero">
          <div className="privacy-hero-grid" />

          <div className="privacy-hero-content">
            <div className="privacy-badge">
              <ShieldCheck size={15} />
              YOUR PRIVACY MATTERS
            </div>

            <h1>
              Privacy <span className="gradient-text">Policy.</span>
            </h1>

            <p>
              Your trust is our responsibility. Learn how Maha Fire
              & Safety Solutions collects, uses, and protects your
              personal and business information.
            </p>

            <div className="privacy-date">
              <span>Effective Date</span>
              <strong>April 9, 2026</strong>
            </div>
          </div>

          <div className="privacy-hero-icon">
            <div className="privacy-icon-ring">
              <ShieldCheck size={100} strokeWidth={1} />
            </div>
            <span>DATA PROTECTION</span>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="privacy-content-section">
          <div className="privacy-layout">

            {/* TABLE OF CONTENTS */}
            <aside className="privacy-sidebar">
              <div className="privacy-sidebar-inner">
                <h3>On This Page</h3>

                <nav>
                  {sections.map((section, index) => (
                    <a key={section.id} href={`#${section.id}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </a>
                  ))}

                  <a href="#contact">
                    <span>07</span>
                    Contact Us
                  </a>
                </nav>

                <div className="privacy-sidebar-note">
                  <Lock size={19} />
                  <p>
                    Your information is handled with care,
                    confidentiality, and responsibility.
                  </p>
                </div>
              </div>
            </aside>

            {/* POLICY CONTENT */}
            <div className="privacy-main">

              <div className="privacy-intro">
                <div className="privacy-intro-icon">
                  <ShieldCheck size={25} />
                </div>

                <div>
                  <h2>Your Privacy. Our Commitment.</h2>
                  <p>
                    At Maha Fire & Safety Solutions, we are
                    committed to safeguarding the privacy of our
                    clients and website visitors. This Privacy
                    Policy outlines how we collect, use, and
                    protect your information as we provide turnkey
                    fire protection systems and safety services.
                  </p>
                </div>
              </div>

              {sections.map((section, index) => {
                const Icon = section.icon;

                return (
                  <article
                    className="privacy-card"
                    id={section.id}
                    key={section.id}
                  >
                    <div className="privacy-card-heading">
                      <div className="privacy-card-icon">
                        <Icon size={22} />
                      </div>

                      <div>
                        <span>
                          SECTION {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2>{section.title}</h2>
                      </div>
                    </div>

                    <p className="privacy-description">
                      {section.content}
                    </p>

                    {section.points && (
                      <div className="privacy-points">
                        {section.points.map((point) => (
                          <div
                            className="privacy-point"
                            key={point.title}
                          >
                            <CheckCircle2 size={18} />

                            <div>
                              <h4>{point.title}</h4>
                              <p>{point.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}

              {/* CONTACT */}
              <article className="privacy-card privacy-contact" id="contact">
                <div className="privacy-card-heading">
                  <div className="privacy-card-icon">
                    <Mail size={22} />
                  </div>

                  <div>
                    <span>SECTION 07</span>
                    <h2>Contact Us</h2>
                  </div>
                </div>

                <p className="privacy-description">
                  If you have any questions about this Privacy
                  Policy or our practices, please contact us at:
                </p>

                <div className="privacy-company">
                  <h3>Maha Fire & Safety Solutions</h3>
                  <p>Trusted partner in fire safety and protection since 2009.</p>

                  <div className="privacy-contact-list">
                    <a href="mailto:maharastrafire101@gmail.com">
                      <Mail size={18} />
                      <span>maharastrafire101@gmail.com</span>
                      <ArrowUpRight size={15} />
                    </a>

                    <div>
                      <MapPin size={18} />
                      <span>
                        Plot.No C-112, Near More Chowk, MIDC,
                        Waluj, Chhatrapati Sambhajinagar,
                        Maharashtra - 431136
                      </span>
                    </div>

                    <a href="tel:+919922410372">
                      <Phone size={18} />
                      <span>+91 9922410372</span>
                      <ArrowUpRight size={15} />
                    </a>

                    <a href="tel:+919595550570">
                      <Phone size={18} />
                      <span>+91 9595555070</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </article>

              <div className="privacy-footer-note">
                <ShieldCheck size={20} />
                <p>
                  Thank you for trusting Maha Fire & Safety
                  Solutions. Your privacy and safety are always
                  important to us.
                </p>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
