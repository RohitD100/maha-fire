
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Building2,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Wrench,
  Factory,
  Navigation,
  ShieldCheck,
} from "lucide-react";

// ==========================================
// CONTACT LOCATIONS DATA
// ==========================================

const locations = [
  {
    type: "HEAD OFFICE",
    name: "Maha Fire & Safety Solutions",
    address:
      "Plot No. C-112, MIDC Waluj, Near More Chowk, Chhatrapati Sambhajinagar, Maharashtra - 431136",
    phone: "0240-2991650",
    icon: Building2,
    featured: true,
  },
  {
    type: "WORKSHOP",
    name: "Waluj Workshop",
    address:
      "Plot No. X-135, Backside of Hotel Vrundawan, Colgate Chowk, Bajajnagar, Chhatrapati Sambhajinagar - 431136",
    icon: Wrench,
  },
  {
    type: "BRANCH OFFICE",
    name: "Ahmednagar",
    address:
      "Plot No. W-16(B), Near Supekar Canteen, MIDC Nagapur, Ahmednagar",
    icon: Factory,
  },
  {
    type: "BRANCH OFFICE",
    name: "Pune",
    address:
      "Chakan-Talegaon Road, Opp. Dwarka City, At. Mahalunge Ingle, Tq. Khed, Dist. Pune",
    icon: Building2,
  },
  {
    type: "BRANCH OFFICE",
    name: "Nashik",
    address:
      "Plot No. C-68, Malegaon MIDC, Sinnar, Nashik - 422113",
    icon: Building2,
  },
];

// ==========================================
// SERVICES DATA
// ==========================================

const services = [
  "Fire Protection Systems",
  "Fire Hydrant Systems",
  "Fire Sprinkler Systems",
  "Fire Detection & Alarm Systems",
  "Fire Suppression Systems",
  "Fire System Design & Consultancy",
  "Fire Systems AMC & Maintenance",
  "Fire Audit & NOC Compliance",
  "Industrial Safety Products",
  "Other Enquiry",
];

// ==========================================
// CONTACT COMPONENT
// ==========================================

export default function Contact() {

  // Form state

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website: "",
  });

  // Submission status

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [feedback, setFeedback] = useState("");


  // ==========================================
  // FORM CHANGE HANDLER
  // ==========================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // ==========================================
  // FORM SUBMISSION HANDLER
  // ==========================================

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Something went wrong."
        );
      }

      setStatus("success");

      setFeedback(
        "Thank you! Your enquiry has been sent successfully. Our team will contact you soon."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
        website: "",
      });

    } catch (error) {
      setStatus("error");

      setFeedback(
        error instanceof Error
          ? error.message
          : "Unable to send your enquiry. Please try again."
      );
    }
  };

  // ==========================================
  // CONTACT PAGE JSX
  // ==========================================

  return (
    <main className="contact-page">

      {/* ======================================
          CONTACT HERO SECTION
      ====================================== */}

      <section className="contact-hero">

        <div className="contact-hero-grid" />

        <div className="contact-container contact-hero-content">

          <span className="contact-eyebrow">
            <span className="visual-dot" />
            CONNECT WITH US
          </span>

          <h1>
            Let&apos;s Talk About
            <span> Your Safety.</span>
          </h1>

          <p>
            Schedule a consultation with our experts.
            Whether you need fire protection systems,
            technical consultancy or maintenance,
            we&apos;re here to help.
          </p>

          <div className="contact-hero-actions">

            <Link
              href="#contact-form"
              className="contact-primary-btn"
            >
              Schedule a Consultation
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="tel:+919922410372"
              className="contact-outline-btn"
            >
              <Phone size={17} />
              Call Our Experts
            </a>

          </div>

          <div className="contact-hero-info">

            <div>
              <Phone size={16} />
              <span>+91 9922410372</span>
            </div>

            <div>
              <Mail size={16} />
              <span>maharashtrafire101@gmail.com</span>
            </div>

          </div>

        </div>

      </section>

      {/* ======================================
          OUR LOCATIONS SECTION
      ====================================== */}

      <section className="contact-locations-section">

        <div className="contact-container">

          <div className="contact-section-heading">

            <span className="contact-eyebrow">
              <span className="visual-dot" />
              OUR LOCATIONS
            </span>

            <h2>
              Find Us <span>Across Maharashtra.</span>
            </h2>

            <p>
              Connect with our team at any of our offices
              and facilities. We are always ready to assist
              you with your fire protection requirements.
            </p>

          </div>

          <div className="contact-locations-grid">

            {locations.map((location, index) => {
              const LocationIcon = location.icon;

              const mapQuery = encodeURIComponent(
                `${location.address}, Maharashtra, India`
              );

              const directionsUrl =
                `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

              return (

                <div
                  className={`contact-location-card ${
                    location.featured
                      ? "featured-location"
                      : ""
                  }`}
                  key={location.name}
                >

                  {/* Card Top */}

                  <div className="location-card-top">

                    <div className="location-icon">
                      <LocationIcon size={24} />
                    </div>

                    <span className="location-number">
                      0{index + 1}
                    </span>

                  </div>

                  {/* Location Details */}

                  <div className="location-card-content">

                    <span className="location-type">
                      {location.type}
                    </span>

                    <h3>{location.name}</h3>

                    <p>
                      <MapPin size={16} />
                      <span>{location.address}</span>
                    </p>

                    {location.phone && (
                      <a
                        href="tel:02402991650"
                        className="location-phone"
                      >
                        <Phone size={15} />
                        {location.phone}
                      </a>
                    )}

                  </div>

                  {/* Directions */}

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-directions"
                  >
                    Get Directions
                    <ArrowUpRight size={17} />
                  </a>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ======================================
          CONTACT FORM SECTION
      ====================================== */}

      <section className="contact-form-section" id="contact-form">

        <div className="contact-container">

          <div className="contact-form-layout">

            {/* LEFT: CONTACT INFORMATION */}

            <div className="contact-info-panel">

              <span className="contact-eyebrow">
                <span className="visual-dot" />
                GET IN TOUCH
              </span>

              <h2>
                Let&apos;s Secure
                <span> Your Safety Together.</span>
              </h2>

              <p className="contact-info-description">
                Have a project in mind or need expert guidance
                on fire protection? Share your requirements
                with us. Our team will be happy to assist you.
              </p>

              {/* Phone */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <Phone size={21} />
                </div>

                <div>
                  <span>CALL OUR EXPERTS</span>

                  <a href="tel:+919922410372">
                    +91 9922410372
                  </a>

                  <a href="tel:+919595550570">
                    +91 9595555070
                  </a>
                </div>

              </div>

              {/* Email */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <span>EMAIL US</span>

                  <a href="mailto:maharashtrafire101@gmail.com">
                    maharashtrafire101@gmail.com
                  </a>
                </div>

              </div>

              {/* Office Address */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <span>HEAD OFFICE</span>

                  <p>
                    Plot No. C-112, MIDC Waluj,
                    Near More Chowk, Chhatrapati
                    Sambhajinagar, Maharashtra - 431136
                  </p>
                </div>

              </div>

              {/* Working Hours */}

              <div className="contact-info-item">

                <div className="contact-info-icon">
                  <Clock size={21} />
                </div>

                <div>
                  <span>WORKING HOURS</span>

                  <p>
                    Monday – Friday
                    <br />
                    9:00 AM – 6:00 PM
                  </p>
                </div>

              </div>

              {/* Trust Element */}

              <div className="contact-trust-card">

                <ShieldCheck size={27} />

                <div>
                  <h4>Your Safety Is Our Priority</h4>

                  <p>
                    Trusted fire protection solutions
                    since 2009.
                  </p>
                </div>

              </div>

            </div>

            {/* RIGHT: ENQUIRY FORM */}

            <div className="contact-form-card">

              <div className="contact-form-heading">

                <span>LET&apos;S START A CONVERSATION</span>

                <h3>
                  Schedule a Consultation
                </h3>

                <p>
                  Fill in the details below and our
                  experts will get back to you.
                </p>

              </div>

              <form onSubmit={handleSubmit}>

                {/* Name + Email */}

                <div className="contact-input-row">

                  <div className="contact-field">

                    <label htmlFor="contact-name">
                      Your Name *
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                    />

                  </div>

                  <div className="contact-field">

                    <label htmlFor="contact-email">
                      Your Email *
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      maxLength={254}
                    />

                  </div>

                </div>

                {/* Phone + Service */}

                <div className="contact-input-row">

                  <div className="contact-field">

                    <label htmlFor="contact-phone">
                      Contact Number *
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="+91 Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      maxLength={20}
                    />

                  </div>

                  <div className="contact-field">

                    <label htmlFor="contact-service">
                      Select Service *
                    </label>

                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select a service
                      </option>

                      {services.map((service) => (
                        <option
                          key={service}
                          value={service}
                        >
                          {service}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

                {/* Message */}

                <div className="contact-field">

                  <label htmlFor="contact-message">
                    Your Message *
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project or requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={3000}
                  />

                </div>

                {/* Honeypot Spam Protection */}

                <div
                  className="contact-honeypot"
                  aria-hidden="true"
                >

                  <label htmlFor="contact-website">
                    Website
                  </label>

                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />

                </div>

                {/* Feedback */}

                {feedback && (

                  <div
                    className={`contact-feedback ${
                      status === "success"
                        ? "feedback-success"
                        : "feedback-error"
                    }`}
                    role="status"
                    aria-live="polite"
                  >

                    {status === "success" && (
                      <CheckCircle2 size={19} />
                    )}

                    <span>{feedback}</span>

                  </div>

                )}

                {/* Submit Button */}

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={status === "loading"}
                >

                  {status === "loading" ? (
                    <>
                      Sending Enquiry...
                      <span className="contact-spinner" />
                    </>
                  ) : (
                    <>
                      Send Your Enquiry
                      <Send size={18} />
                    </>
                  )}

                </button>

                <p className="contact-form-note">
                  <ShieldCheck size={15} />
                  Your information is kept confidential.
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================
          GOOGLE MAPS SECTION
      ====================================== */}

      <section className="contact-map-section">

        <div className="contact-container">

          {/* Section Heading */}

          <div className="contact-section-heading contact-map-heading">

            <span className="contact-eyebrow">
              <span className="visual-dot" />
              FIND OUR OFFICE
            </span>

            <h2>
              Visit Our <span>Head Office.</span>
            </h2>

            <p>
              We welcome you to connect with our team.
              Visit our head office to discuss your fire
              protection and industrial safety requirements.
            </p>

          </div>

          {/* Map Layout */}

          <div className="contact-map-layout">

            {/* Map Information */}

            <div className="contact-map-info">

              <div className="map-info-icon">
                <MapPin size={30} />
              </div>

              <span className="map-info-label">
                MAHA FIRE & SAFETY SOLUTIONS
              </span>

              <h3>
                Our Head Office
              </h3>

              <p>
                Plot No. C-112, MIDC Waluj,
                Near More Chowk, Chhatrapati
                Sambhajinagar, Maharashtra - 431136.
              </p>

              <div className="map-info-divider" />

              <div className="map-detail-item">
                <Phone size={18} />

                <div>
                  <span>Call Us</span>

                  <a href="tel:+919922410372">
                    +91 9922410372
                  </a>
                </div>
              </div>

              <div className="map-detail-item">
                <Clock size={18} />

                <div>
                  <span>Office Hours</span>
                  <p>Monday – Friday | 9 AM – 6 PM</p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Plot+No+C-112+MIDC+Waluj+Near+More+Chowk+Chhatrapati+Sambhajinagar+Maharashtra+431136"
                target="_blank"
                rel="noopener noreferrer"
                className="map-directions-btn"
              >
                Get Directions
                <Navigation size={18} />
              </a>

            </div>

            {/* Google Map */}

            <div className="contact-map-frame">

              <iframe
                title="Maha Fire & Safety Solutions Head Office Map"
                src="https://maps.google.com/maps?q=MIDC%20Waluj%2C%20Near%20More%20Chowk%2C%20Chhatrapati%20Sambhajinagar%2C%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <div className="map-overlay-label">
                <MapPin size={17} />
                <span>Visit Our Head Office</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================
          FINAL CONTACT CTA SECTION
      ====================================== */}

      <section className="contact-final-cta">

        <div className="contact-container">

          <div className="contact-final-cta-inner">

            {/* Decorative Elements */}

            <div className="cta-decoration cta-decoration-one" />
            <div className="cta-decoration cta-decoration-two" />

            {/* CTA Content */}

            <div className="contact-final-cta-content">

              <span className="contact-cta-eyebrow">
                <ShieldCheck size={16} />
                YOUR SAFETY IS OUR PRIORITY
              </span>

              <h2>
                Let&apos;s Build a
                <span> Safer Tomorrow.</span>
              </h2>

              <p>
                From fire protection system design to
                installation, maintenance and industrial
                safety solutions, Maha Fire & Safety
                Solutions is ready to support your needs.
              </p>

              <div className="contact-final-cta-actions">

                <Link
                  href="#contact-form"
                  className="contact-primary-btn"
                >
                  Get In Touch Today
                  <ArrowUpRight size={18} />
                </Link>

                <a
                  href="tel:+919922410372"
                  className="contact-final-phone"
                >
                  <Phone size={18} />
                  +91 9922410372
                </a>

              </div>

            </div>

            {/* CTA Visual */}

            <div className="contact-final-cta-visual">

              <div className="cta-shield-circle">

                <ShieldCheck
                  size={100}
                  strokeWidth={1.2}
                />

              </div>

              <div className="cta-floating-badge">

                <CheckCircle2 size={19} />

                <span>
                  Trusted Since 2009
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
