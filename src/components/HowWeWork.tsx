
"use client";

import { useState } from "react";

const workSteps = [
  {
    number: "01",
    title: "SITE SURVEY",
    description:
      "We study the plant or building, understand its requirements and identify potential fire risks.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "SYSTEM LAYOUT",
    description:
      "We prepare hydrant and fire detection system layouts in accordance with applicable safety norms.",
    icon: "📐",
  },
  {
    number: "03",
    title: "SUPPLY",
    description:
      "We supply quality pipes, valves, hydrants, hoses, fire protection equipment and control panels.",
    icon: "📦",
  },
  {
    number: "04",
    title: "INSTALLATION",
    description:
      "Our experienced teams install pump houses, piping networks, detection devices and safety systems.",
    icon: "🛠️",
  },
  {
    number: "05",
    title: "TESTING & HANDOVER",
    description:
      "We test, commission and verify the system before handing over the completed installation.",
    icon: "🛡️",
  },
];

export default function HowWeWork() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0A0D14",
        padding: "clamp(65px, 9vw, 110px) clamp(16px, 4vw, 24px)",
        color: "#FFFFFF",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          right: "-180px",
          width: "min(500px, 80vw)",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(249,115,22,0.08)",
          filter: "blur(130px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "-180px",
          left: "-150px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(255,69,0,0.05)",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Heading */}
        <div
          style={{
            maxWidth: "760px",
            margin: "0 auto clamp(45px, 7vw, 75px)",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              padding: "9px 16px",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: "50px",
              background: "rgba(249,115,22,0.07)",
              color: "#FF8A3D",
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#FF5E36",
                boxShadow: "0 0 12px #FF5E36",
              }}
            />
            HOW WE WORK
          </span>

          <h2
            style={{
              marginTop: "22px",
              fontSize: "clamp(32px, 5.5vw, 64px)",
              lineHeight: 1.12,
              fontWeight: 850,
              letterSpacing: "-2px",
            }}
          >
            From Site Survey
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #FF5E36, #FFAA5B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              To Handover.
            </span>
          </h2>

          <p
            style={{
              maxWidth: "600px",
              margin: "20px auto 0",
              color: "#94A3B8",
              fontSize: "clamp(13px, 1.5vw, 15px)",
              lineHeight: 1.9,
              padding: "0 5px",
            }}
          >
            Every successful fire protection project follows a carefully
            planned process. From the first site visit to final commissioning,
            we focus on quality, reliability and safety at every step.
          </p>
        </div>

        {/* Process cards */}
        <div className="work-process-grid">
          {workSteps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <div
                key={step.number}
                className={`work-process-card ${isActive ? "active" : ""}`}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                onClick={() =>
                  setActiveStep(isActive ? null : index)
                }
              >
                {/* Card top */}
                <div className="work-card-top">
                  <div className="work-icon">
                    {step.icon}
                  </div>

                  <span className="work-number">
                    {step.number}
                  </span>
                </div>

                {/* Step label */}
                <p className="work-step-label">
                  STEP {step.number}
                </p>

                {/* Title */}
                <h3 className="work-step-title">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="work-step-description">
                  {step.description}
                </p>

                {/* Bottom accent */}
                <div className="work-card-accent" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="work-process-cta">
          <div className="work-cta-content">
            <span className="work-cta-label">
              YOUR SAFETY IS OUR PRIORITY
            </span>

            <h3>Safety at Every Stage.</h3>

            <p>
              One complete process. One reliable fire protection partner.
            </p>
          </div>

          <a href="/contact" className="work-cta-button">
            Discuss Your Project
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        .work-process-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .work-process-card {
          position: relative;
          min-width: 0;
          min-height: 290px;
          padding: 25px 20px;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.07);
          background: #111520;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .work-process-card:hover,
        .work-process-card.active {
          border-color: rgba(255, 94, 54, 0.4);
          background: linear-gradient(145deg, #1b202d, #111520);
          box-shadow: 0 18px 40px rgba(249, 115, 22, 0.08);
          transform: translateY(-6px);
        }

        .work-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .work-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          font-size: 24px;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.2);
          transition: transform 0.3s ease;
        }

        .work-process-card:hover .work-icon,
        .work-process-card.active .work-icon {
          transform: scale(1.08);
          background: rgba(249, 115, 22, 0.18);
        }

        .work-number {
          font-size: 32px;
          font-weight: 900;
          color: rgba(255, 255, 255, 0.09);
          transition: color 0.3s ease;
        }

        .work-process-card:hover .work-number,
        .work-process-card.active .work-number {
          color: rgba(255, 94, 54, 0.35);
        }

        .work-step-label {
          margin-bottom: 10px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.8px;
          color: #ff8a3d;
        }

        .work-step-title {
          font-size: 16px;
          font-weight: 850;
          line-height: 1.45;
          color: #ffffff;
          transition: color 0.3s ease;
        }

        .work-process-card:hover .work-step-title,
        .work-process-card.active .work-step-title {
          color: #ff8a3d;
        }

        .work-step-description {
          margin-top: 12px;
          color: #94a3b8;
          font-size: 12px;
          line-height: 1.85;
        }

        .work-card-accent {
          width: 35px;
          height: 3px;
          margin-top: 22px;
          border-radius: 10px;
          background: linear-gradient(90deg, #ff5e36, #ffaa5b);
          transition: width 0.35s ease;
        }

        .work-process-card:hover .work-card-accent,
        .work-process-card.active .work-card-accent {
          width: 100%;
        }

        /* CTA */
        .work-process-cta {
          margin-top: 55px;
          padding: 32px 38px;
          border-radius: 22px;
          border: 1px solid rgba(249, 115, 22, 0.18);
          background: linear-gradient(
            100deg,
            rgba(249, 115, 22, 0.09),
            rgba(17, 21, 32, 0.8)
          );
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .work-cta-label {
          color: #ff8a3d;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .work-cta-content h3 {
          margin-top: 8px;
          font-size: clamp(20px, 2.5vw, 25px);
          font-weight: 850;
          color: #ffffff;
        }

        .work-cta-content p {
          margin-top: 8px;
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.7;
        }

        .work-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-shrink: 0;
          padding: 15px 25px;
          border-radius: 50px;
          background: linear-gradient(90deg, #ff5a1f, #ff3d00);
          color: #ffffff;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 10px 30px rgba(255, 94, 54, 0.18);
          transition: all 0.3s ease;
        }

        .work-cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 35px rgba(255, 94, 54, 0.3);
        }

        .work-cta-button span {
          font-size: 18px;
        }

        /* Tablet */
        @media (max-width: 1100px) {
          .work-process-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .work-process-card {
            min-height: 265px;
          }
        }

        /* Small tablet */
        @media (max-width: 700px) {
          .work-process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 13px;
          }

          .work-process-card {
            min-height: 260px;
            padding: 20px 17px;
          }

          .work-card-top {
            margin-bottom: 23px;
          }

          .work-step-title {
            font-size: 15px;
          }

          .work-step-description {
            font-size: 12px;
          }

          .work-process-cta {
            padding: 25px;
          }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .work-process-grid {
            display: flex;
            flex-direction: column;
            gap: 14px;
            position: relative;
          }

          .work-process-card {
            min-height: auto;
            padding: 20px;
            border-radius: 17px;
            display: grid;
            grid-template-columns: 48px minmax(0, 1fr);
            column-gap: 15px;
            align-items: start;
          }

          .work-process-card:hover,
          .work-process-card.active {
            transform: translateY(-2px);
          }

          .work-card-top {
            grid-column: 1;
            grid-row: 1 / 5;
            display: flex;
            flex-direction: column;
            gap: 12px;
            align-items: center;
            margin: 0;
          }

          .work-icon {
            width: 46px;
            height: 46px;
            border-radius: 13px;
            font-size: 21px;
          }

          .work-number {
            font-size: 18px;
          }

          .work-step-label {
            grid-column: 2;
            margin: 2px 0 6px;
            font-size: 9px;
          }

          .work-step-title {
            grid-column: 2;
            font-size: 15px;
          }

          .work-step-description {
            grid-column: 2;
            margin-top: 7px;
            font-size: 12px;
            line-height: 1.75;
          }

          .work-card-accent {
            grid-column: 2;
            margin-top: 14px;
            width: 30px;
          }

          .work-process-card:hover .work-card-accent,
          .work-process-card.active .work-card-accent {
            width: 65px;
          }

          .work-process-cta {
            margin-top: 35px;
            padding: 24px 20px;
            flex-direction: column;
            align-items: stretch;
            gap: 22px;
            border-radius: 18px;
          }

          .work-cta-content h3 {
            font-size: 22px;
          }

          .work-cta-content p {
            font-size: 12px;
          }

          .work-cta-button {
            width: 100%;
            box-sizing: border-box;
            padding: 15px 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .work-process-card,
          .work-icon,
          .work-number,
          .work-step-title,
          .work-card-accent,
          .work-cta-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
