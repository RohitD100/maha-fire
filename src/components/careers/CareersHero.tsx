
export default function CareersHero() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0A0D14",
        color: "#FFFFFF",
        padding: "110px 24px 100px",
        isolation: "isolate",
      }}
    >
      <style>{`
        @keyframes careerFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes careerFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes careerPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .career-hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 56px;
        }

        .career-hero-text {
          animation: careerFadeUp 0.9s ease-out both;
        }

        .career-hero-visual {
          animation: careerFloat 6s ease-in-out infinite;
        }

        .career-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 30px;
          border-radius: 100px;
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          background: linear-gradient(100deg, #FF5A1F, #FF3D00);
          box-shadow: 0 8px 30px rgba(255,79,31,0.2);
          transition: all 0.3s ease;
        }

        .career-primary-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(255,79,31,0.4);
          filter: brightness(1.1);
        }

        .career-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 30px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.15);
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .career-secondary-btn:hover {
          border-color: #FF5E36;
          background: rgba(255,94,54,0.1);
        }

        .career-gradient-text {
          background: linear-gradient(100deg, #FF5E36, #FF8A3D, #FFB36A);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        @media (max-width: 900px) {
          .career-hero-content {
            grid-template-columns: 1fr;
            gap: 65px;
          }

          .career-hero-visual {
            width: 100%;
            max-width: 560px;
            margin: auto;
          }
        }

        @media (max-width: 600px) {
          .career-hero-section {
            padding: 85px 20px 75px !important;
          }

          .career-hero-heading {
            font-size: 46px !important;
          }

          .career-hero-buttons {
            flex-direction: column;
          }

          .career-hero-buttons a {
            width: 100%;
            box-sizing: border-box;
          }

          .career-hero-visual-card {
            min-height: 390px !important;
            padding: 24px !important;
          }

          .career-floating-card {
            display: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .career-hero-text,
          .career-hero-visual {
            animation: none !important;
          }

          .career-primary-btn,
          .career-secondary-btn {
            transition: none !important;
          }
        }
      `}</style>

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "-150px",
          right: "-100px",
          width: "650px",
          height: "650px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(249,115,22,0.17), rgba(255,69,0,0.06) 45%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: -1,
        }}
      />

      {/* Decorative rings */}
      {[550, 750].map((size, index) => (
        <div
          key={size}
          style={{
            position: "absolute",
            width: size,
            height: size,
            top: index === 0 ? "-180px" : "-280px",
            right: index === 0 ? "-100px" : "-200px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.035)",
            pointerEvents: "none",
            zIndex: -1,
          }}
        />
      ))}

      <div
        className="career-hero-content"
        style={{
          position: "relative",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* LEFT CONTENT */}
        <div className="career-hero-text">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 16px",
              borderRadius: "100px",
              border: "1px solid rgba(249,115,22,0.2)",
              background: "rgba(249,115,22,0.07)",
              color: "#FB923C",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "2px",
              marginBottom: "30px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#F97316",
                boxShadow: "0 0 12px #F97316",
                animation: "careerPulse 2s infinite",
              }}
            />
            CAREERS AT MAHA FIRE & SAFETY
          </div>

          <h1
            className="career-hero-heading"
            style={{
              fontSize: "clamp(48px, 5.5vw, 76px)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-3px",
              margin: 0,
            }}
          >
            Build a Safer
            <br />
            World.
            <br />
            <span className="career-gradient-text">
              Build Your Career.
            </span>
          </h1>

          <p
            style={{
              maxWidth: "570px",
              marginTop: "28px",
              color: "#94A3B8",
              fontSize: "17px",
              lineHeight: 1.9,
              fontWeight: 400,
            }}
          >
            At Maha Fire & Safety Solutions, we believe that
            protecting lives and assets starts with passionate
            people. Join our team and become part of something
            that truly matters.
          </p>

          {/* BUTTONS */}
          <div
            className="career-hero-buttons"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              marginTop: "32px",
            }}
          >
            <a href="#apply" className="career-primary-btn">
              Submit Your Resume
              <span style={{ fontSize: "18px" }}>↗</span>
            </a>

            <a
              href="#opportunities"
              className="career-secondary-btn"
            >
              Explore Opportunities
              <span style={{ fontSize: "18px" }}>↓</span>
            </a>
          </div>

          {/* TRUST POINTS */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "38px",
              color: "#94A3B8",
              fontSize: "13px",
            }}
          >
            <span>✓ Growth Opportunities</span>
            <span>✓ Meaningful Work</span>
            <span>✓ Team Collaboration</span>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div
          className="career-hero-visual"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "560px",
            margin: "auto",
          }}
        >
          <div
            style={{
              position: "relative",
              padding: "12px",
              borderRadius: "32px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#111520",
              boxShadow: "0 30px 100px rgba(249,115,22,0.12)",
            }}
          >
            <div
              className="career-hero-visual-card"
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "470px",
                overflow: "hidden",
                padding: "35px",
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg, #25202A, #171923 55%, #0D1018)",
              }}
            >
              {/* Inner glow */}
              <div
                style={{
                  position: "absolute",
                  top: "30px",
                  right: "-70px",
                  width: "280px",
                  height: "280px",
                  borderRadius: "50%",
                  background: "rgba(249,115,22,0.18)",
                  filter: "blur(90px)",
                }}
              />

              {/* Top */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "2px",
                    color: "#FB923C",
                  }}
                >
                  MAHA FIRE & SAFETY
                </span>

                <span
                  style={{
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "100px",
                    background: "rgba(255,255,255,0.05)",
                    padding: "7px 13px",
                    fontSize: "11px",
                    color: "#CBD5E1",
                  }}
                >
                  Est. 2009
                </span>
              </div>

              {/* Center */}
              <div
                style={{
                  position: "relative",
                  padding: "45px 0",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "150px",
                    height: "150px",
                    margin: "0 auto 28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    border: "1px solid rgba(251,146,60,0.35)",
                    background: "rgba(249,115,22,0.1)",
                    boxShadow: "0 0 80px rgba(249,115,22,0.2)",
                  }}
                >
                  <span style={{ fontSize: "85px" }}>🛡️</span>
                </div>

                <h2
                  style={{
                    fontSize: "clamp(29px, 4vw, 40px)",
                    lineHeight: 1.2,
                    fontWeight: 800,
                    margin: 0,
                  }}
                >
                  Safety Starts
                  <br />
                  With{" "}
                  <span style={{ color: "#FB923C" }}>
                    People.
                  </span>
                </h2>

                <p
                  style={{
                    marginTop: "14px",
                    color: "#94A3B8",
                    fontSize: "14px",
                  }}
                >
                  Protecting lives. Securing futures.
                </p>
              </div>

              {/* Bottom */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  paddingTop: "20px",
                }}
              >
                <div>
                  <p
                    style={{
                      color: "#64748B",
                      fontSize: "11px",
                      letterSpacing: "1px",
                      margin: 0,
                    }}
                  >
                    OUR MISSION
                  </p>

                  <p
                    style={{
                      marginTop: "6px",
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    A Safer Tomorrow
                  </p>
                </div>

                <span style={{ fontSize: "30px", color: "#F97316" }}>
                  ✳
                </span>
              </div>
            </div>
          </div>

          {/* FLOATING CARD 1 */}
          <div
            className="career-floating-card"
            style={{
              position: "absolute",
              top: "95px",
              left: "-30px",
              padding: "17px 20px",
              borderRadius: "17px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#171B27",
              boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
            }}
          >
            <p style={{ color: "#94A3B8", fontSize: "12px", margin: 0 }}>
              Our foundation
            </p>

            <p
              style={{
                color: "#FB923C",
                fontSize: "25px",
                fontWeight: 800,
                margin: "5px 0",
              }}
            >
              2009
            </p>

            <p style={{ color: "#64748B", fontSize: "11px", margin: 0 }}>
              Established
            </p>
          </div>

          {/* FLOATING CARD 2 */}
          <div
            className="career-floating-card"
            style={{
              position: "absolute",
              right: "-20px",
              bottom: "-20px",
              padding: "16px 20px",
              borderRadius: "17px",
              border: "1px solid rgba(249,115,22,0.2)",
              background: "#171B27",
              boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
            }}
          >
            <p style={{ fontSize: "14px", fontWeight: 700, margin: 0 }}>
              🧯 Safety First
            </p>

            <p
              style={{
                marginTop: "5px",
                color: "#94A3B8",
                fontSize: "11px",
              }}
            >
              Every life matters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
