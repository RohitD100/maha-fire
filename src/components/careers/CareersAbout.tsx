
export default function CareersAbout() {
  return (
    <section
      style={{
        padding: "100px 24px",
        background: "#0A0D14",
        color: "#FFFFFF",
      }}
    >
      <style>{`
        .careers-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 96px;
          align-items: start;
        }

        .careers-about-heading {
          font-size: clamp(36px, 4vw, 54px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -2px;
        }

        .careers-about-gradient {
          background: linear-gradient(100deg, #FF5E36, #FF8A3D, #FFB36A);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .careers-about-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
          color: #94A3B8;
          font-size: 16px;
          line-height: 2;
        }

        @media (max-width: 900px) {
          .careers-about-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }
        }

        @media (max-width: 600px) {
          .careers-about-section {
            padding: 75px 20px !important;
          }

          .careers-about-heading {
            font-size: 38px;
          }

          .careers-about-content {
            font-size: 15px;
            line-height: 1.9;
          }
        }
      `}</style>

      <div
        className="careers-about-grid"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* LEFT CONTENT */}
        <div>
          <span
            style={{
              display: "inline-block",
              color: "#FB923C",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "3px",
              marginBottom: "22px",
            }}
          >
            WHO WE ARE
          </span>

          <h2 className="careers-about-heading" style={{ margin: 0 }}>
            More Than a Company.
            <br />
            <span className="careers-about-gradient">
              A Responsibility.
            </span>
          </h2>

          {/* Decorative accent */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "30px",
            }}
          >
            <div
              style={{
                width: "45px",
                height: "3px",
                borderRadius: "10px",
                background: "#FF5E36",
              }}
            />
            <div
              style={{
                width: "15px",
                height: "3px",
                borderRadius: "10px",
                background: "rgba(255,94,54,0.3)",
              }}
            />
            <div
              style={{
                width: "8px",
                height: "3px",
                borderRadius: "10px",
                background: "rgba(255,94,54,0.15)",
              }}
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="careers-about-content">
          <p style={{ margin: 0 }}>
            Established in 2009,{" "}
            <strong style={{ color: "#FFFFFF", fontWeight: 600 }}>
              Maha Fire & Safety Solutions
            </strong>{" "}
            is a fire protection and industrial safety solutions provider
            committed to protecting lives, property and workplaces.
          </p>

          <p style={{ margin: 0 }}>
            From system design and installation to maintenance,
            consultancy and safety audits, we help businesses build
            safer environments for their people and assets.
          </p>

          <p style={{ margin: 0 }}>
            We believe every project contributes to a bigger purpose:
            creating safer workplaces, protecting communities and
            making a meaningful difference.
          </p>

          <p
            style={{
              margin: 0,
              color: "#FFFFFF",
              fontWeight: 600,
              borderLeft: "3px solid #FF5E36",
              paddingLeft: "18px",
            }}
          >
            And we are always looking for passionate people who want
            to be part of this mission.
          </p>
        </div>
      </div>
    </section>
  );
}
