
const benefits = [
  {
    number: "01",
    title: "Meaningful Impact",
    description:
      "Your work contributes to protecting lives and property.",
    icon: "🛡️",
  },
  {
    number: "02",
    title: "Professional Growth",
    description:
      "Learn, improve and develop your professional skills.",
    icon: "📈",
  },
  {
    number: "03",
    title: "Real-World Experience",
    description:
      "Get involved in practical industrial safety projects.",
    icon: "🏗️",
  },
  {
    number: "04",
    title: "Team Environment",
    description:
      "Collaborate with people working towards a common goal.",
    icon: "🤝",
  },
];

export default function CareersBenefits() {
  return (
    <section
      style={{
        background: "#0A0D14",
        color: "#FFFFFF",
        padding: "100px 24px",
        overflow: "hidden",
      }}
    >
      <style>{`
        .career-benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 80px;
        }

        .career-benefit-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .career-benefit-card {
          position: relative;
          overflow: hidden;
          padding: 28px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.07);
          background: #111520;
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .career-benefit-card:hover {
          transform: translateY(-6px);
          border-color: rgba(249,115,22,0.35);
          box-shadow: 0 15px 40px rgba(249,115,22,0.07);
        }

        .career-benefit-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(249,115,22,0.09);
          border: 1px solid rgba(249,115,22,0.15);
          font-size: 23px;
        }

        .career-benefits-gradient {
          background: linear-gradient(100deg, #FF5E36, #FF8A3D, #FFB36A);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .career-benefits-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #FB923C;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.3s ease;
        }

        .career-benefits-link:hover {
          gap: 17px;
        }

        @media (max-width: 900px) {
          .career-benefits-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }

        @media (max-width: 600px) {
          .career-benefits-section {
            padding: 75px 20px !important;
          }

          .career-benefits-heading {
            font-size: 40px !important;
          }

          .career-benefit-cards {
            grid-template-columns: 1fr;
          }

          .career-benefit-card {
            padding: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .career-benefit-card,
          .career-benefits-link {
            transition: none !important;
          }

          .career-benefit-card:hover {
            transform: none;
          }
        }
      `}</style>

      <div
        className="career-benefits-grid"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* LEFT CONTENT */}
        <div>
          <span
            style={{
              color: "#FB923C",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "2.5px",
            }}
          >
            WHY MAHA FIRE & SAFETY
          </span>

          <h2
            className="career-benefits-heading"
            style={{
              marginTop: "22px",
              marginBottom: 0,
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-2px",
            }}
          >
            Work That
            <br />
            <span className="career-benefits-gradient">
              Matters.
            </span>
          </h2>

          <p
            style={{
              marginTop: "25px",
              maxWidth: "510px",
              color: "#94A3B8",
              fontSize: "16px",
              lineHeight: 2,
            }}
          >
            A career here is an opportunity to contribute to
            something bigger than yourself. Every system we design,
            every project we complete and every workplace we protect
            makes a difference.
          </p>

          {/* Decorative accent */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginTop: "25px",
            }}
          >
            <span
              style={{
                width: "40px",
                height: "3px",
                borderRadius: "10px",
                background: "#FF5E36",
              }}
            />
            <span
              style={{
                width: "12px",
                height: "3px",
                borderRadius: "10px",
                background: "rgba(255,94,54,0.3)",
              }}
            />
          </div>

          {/* CTA */}
          <a
            href="#apply"
            className="career-benefits-link"
            style={{ marginTop: "30px" }}
          >
            Become Part of Our Team
            <span style={{ fontSize: "19px" }}>↗</span>
          </a>
        </div>

        {/* RIGHT BENEFIT CARDS */}
        <div className="career-benefit-cards">
          {benefits.map((item) => (
            <div
              key={item.number}
              className="career-benefit-card"
            >
              {/* Top Row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="career-benefit-icon">
                  {item.icon}
                </div>

                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 800,
                    letterSpacing: "1px",
                    color: "#475569",
                  }}
                >
                  {item.number}
                </span>
              </div>

              {/* Content */}
              <h3
                style={{
                  marginTop: "25px",
                  marginBottom: 0,
                  fontSize: "17px",
                  fontWeight: 750,
                  color: "#FFFFFF",
                  lineHeight: 1.5,
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  marginTop: "12px",
                  marginBottom: 0,
                  fontSize: "13px",
                  lineHeight: 1.9,
                  color: "#94A3B8",
                }}
              >
                {item.description}
              </p>

              {/* Bottom Accent */}
              <div
                style={{
                  width: "30px",
                  height: "2px",
                  marginTop: "22px",
                  borderRadius: "10px",
                  background: "linear-gradient(90deg, #FF5E36, #FF8A3D)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
