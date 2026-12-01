"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" />

      <motion.div
        className="contact-box"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="contact-content">
          <div className="section-eyebrow">
            <span /> LET&apos;S WORK TOGETHER
          </div>

          <ShieldCheck size={42} className="contact-shield" />

          <h2>
            Let&#39;s Secure
            <br />
            Your <span className="gradient-text">Safety Together.</span>
          </h2>

          <p>
            Every second matters when it comes to safety.
            Connect with our experts and discover the right
            fire protection solution for your business.
          </p>

          <a href="tel:+919922410372" className="primary-btn">
            Contact Our Experts <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="contact-details">
          <a href="tel:+919922410372">
            <span><Phone size={20} /></span>
            <div>
              <small>CALL US</small>
              <strong>+91 9922410372</strong>
            </div>
          </a>

          <a href="mailto:maharastrafire101@gmail.com">
            <span><Mail size={20} /></span>
            <div>
              <small>EMAIL US</small>
              <strong>maharastrafire101@gmail.com</strong>
            </div>
          </a>

          <div className="contact-location">
            <span><MapPin size={20} /></span>
            <div>
              <small>OUR LOCATION</small>
              <strong>
                Plot No. C-112, Near More Chowk,
                MIDC, Waluj, Aurangabad, Maharashtra
              </strong>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}