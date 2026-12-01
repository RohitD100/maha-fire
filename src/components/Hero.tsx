"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Flame,
  Activity,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />

      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-badge"
        >
          <span className="status-dot" />
          Everything About Fire & Safety
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          Engineering
          <br />
          <span className="gradient-text">Safety.</span>
          Protecting
          <br />
          What Matters.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Advanced fire protection, industrial safety and intelligent
          security solutions. We design, install and maintain systems
          that protect lives, properties and businesses.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link href="#projects" className="primary-btn">
            Explore Our Projects <ArrowUpRight size={18} />
          </Link>

          <Link href="#contact" className="secondary-btn">
            Talk to Our Experts
          </Link>
        </motion.div>

        <motion.div
          className="hero-features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div>
            <ShieldCheck />
            <span>Reliable Protection</span>
          </div>
          <div>
            <Flame />
            <span>Fire Safety Experts</span>
          </div>
          <div>
            <Activity />
            <span>Complete Solutions</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="visual-ring ring-one" />
        <div className="visual-ring ring-two" />

        <div className="visual-center">
          <div className="visual-icon">
            <ShieldCheck size={65} strokeWidth={1.3} />
          </div>
          <span>SAFETY FIRST</span>
          <small>Protection engineered for tomorrow.</small>
        </div>

        <div className="floating-card card-top">
          <span className="mini-icon"><Flame size={19} /></span>
          <div>
            <strong>Fire Protection</strong>
            <small>Advanced Systems</small>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span className="mini-icon"><Activity size={19} /></span>
          <div>
            <strong>Smart Integration</strong>
            <small>Complete Solutions</small>
          </div>
        </div>
      </motion.div>

      <Link href="#projects" className="scroll-indicator">
        <ArrowDown size={17} />
        SCROLL TO EXPLORE
      </Link>

      <div className="hero-bottom-line" />
    </section>
  );
}