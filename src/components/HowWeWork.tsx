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
        padding: "110px 24px",
        color: "#FFFFFF",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          right: "-180px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(249,115,22,0.09)",
          filter: "blur(130px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          left: "-150px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(255,69,0,0.06)",
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* Heading */}
        <div
          style={{
            maxWidth: "760px",
            margin: "0 auto 75px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              border: "1px solid rgba(249,115,22,0.25)",
              borderRadius: "50px",
              background: "rgba(249,115,22,0.07)",
              color: "#FF8A3D",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "2.5px",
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
              marginTop: "28px",
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 1.12,
              fontWeight: 850,
              letterSpacing: "-2.5px",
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
              maxWidth: "620px",
              margin: "24px auto 0",
              color: "#94A3B8",
              fontSize: "15px",
              lineHeight: 1.9,
            }}
          >
            Every successful fire protection project follows a carefully planned
            process. From the first site visit to final commissioning, we focus
            on quality, reliability and safety at every step.
          </p>
        </div>

        {/* Process cards */}
        <div
          className="work-process-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            gap: "18px",
          }}
        >
          {workSteps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <div
                key={step.number}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
                onClick={() => setActiveStep(isActive ? null : index)}
                style={{
                  position: "relative",
                  padding: "27px 22px",
                  minHeight: "300px",
                  borderRadius: "22px",
                  border: `1px solid ${
                    isActive ? "rgba(255,94,54,0.45)" : "rgba(255,255,255,0.07)"
                  }`,
                  background: isActive
                    ? "linear-gradient(145deg, #1B202D, #111520)"
                    : "#111520",
                  boxShadow: isActive
                    ? "0 20px 50px rgba(249,115,22,0.10)"
                    : "0 10px 30px rgba(0,0,0,0.12)",
                  transform: isActive ? "translateY(-8px)" : "translateY(0)",
                  transition: "all 0.35s ease",
                  cursor: "pointer",
                }}
              >
                {/* Top row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "35px",
                  }}
                >
                  <div
                    style={{
                      width: "58px",
                      height: "58px",
                      borderRadius: "17px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "27px",
                      background: "rgba(249,115,22,0.10)",
                      border: "1px solid rgba(249,115,22,0.22)",
                      transform: isActive ? "scale(1.1)" : "scale(1)",
                      transition: "0.3s ease",
                    }}
                  >
                    {step.icon}
                  </div>

                  <span
                    style={{
                      fontSize: "34px",
                      fontWeight: 900,
                      color: isActive
                        ? "rgba(255,94,54,0.35)"
                        : "rgba(255,255,255,0.08)",
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Step label */}
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                    color: "#FF8A3D",
                    marginBottom: "12px",
                  }}
                >
                  STEP {step.number}
                </p>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    lineHeight: 1.5,
                    color: isActive ? "#FF8A3D" : "#FFFFFF",
                    transition: "0.3s ease",
                  }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    marginTop: "14px",
                    color: "#94A3B8",
                    fontSize: "13px",
                    lineHeight: 1.9,
                  }}
                >
                  {step.description}
                </p>

                {/* Bottom accent */}
                <div
                  style={{
                    width: isActive ? "100%" : "40px",
                    height: "3px",
                    marginTop: "25px",
                    borderRadius: "10px",
                    background: "linear-gradient(90deg, #FF5E36, #FFAA5B)",
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="work-process-cta"
          style={{
            marginTop: "65px",
            padding: "35px 40px",
            borderRadius: "22px",
            border: "1px solid rgba(249,115,22,0.18)",
            background:
              "linear-gradient(100deg, rgba(249,115,22,0.09), rgba(17,21,32,0.8))",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "25px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "24px",
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              Safety at Every Stage.
            </h3>

            <p
              style={{
                marginTop: "10px",
                color: "#94A3B8",
                fontSize: "14px",
                lineHeight: 1.8,
              }}
            >
              One complete process. One reliable fire protection partner.
            </p>
          </div>

          <a
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              flexShrink: 0,
              padding: "16px 27px",
              borderRadius: "50px",
              background: "linear-gradient(90deg, #FF5A1F, #FF3D00)",
              color: "#FFFFFF",
              fontSize: "13px",
              fontWeight: 800,
              textDecoration: "none",
              boxShadow: "0 10px 30px rgba(255,94,54,0.18)",
              transition: "all 0.3s ease",
            }}
          >
            Discuss Your Project
            <span style={{ fontSize: "18px" }}>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

<style jsx>{`
  @media (max-width: 1100px) {
    .work-process-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }
  }

  @media (max-width: 700px) {
    .work-process-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 14px !important;
    }
  }

  @media (max-width: 480px) {
    .work-process-grid {
      grid-template-columns: 1fr !important;
    }

    .work-process-cta {
      flex-direction: column !important;
      align-items: flex-start !important;
      padding: 25px !important;
    }

    .work-process-cta a {
      width: 100%;
    }
  }
`}</style>;
