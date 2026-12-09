"use client"
import { useEffect, useState } from "react";

interface Opportunity {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

export default function CareersOpportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchOpportunities = async () => {
      try {
        const response = await fetch("/api/opportunities", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch opportunities");
        }

        const data: Opportunity[] = await response.json();

        if (!ignore) {
          setOpportunities(data);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load current opportunities.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void fetchOpportunities();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section
      id="opportunities"
      style={{
        background: "rgba(17,21,32,0.6)",
        padding: "100px 24px",
        color: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <style>{`
        .career-opportunities-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .career-opportunity-card {
          position: relative;
          overflow: hidden;
          padding: 36px;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 24px;
          background: #151A26;
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .career-opportunity-card:hover {
          transform: translateY(-7px);
          border-color: rgba(249,115,22,0.35);
          box-shadow: 0 20px 50px rgba(249,115,22,0.07);
        }

        .career-opportunity-glow {
          position: absolute;
          top: -48px;
          right: -48px;
          width: 145px;
          height: 145px;
          border-radius: 50%;
          background: rgba(249,115,22,0);
          filter: blur(45px);
          transition: background 0.5s ease;
          pointer-events: none;
        }

        .career-opportunity-card:hover .career-opportunity-glow {
          background: rgba(249,115,22,0.25);
        }

        .career-opportunity-title {
          transition: color 0.3s ease;
        }

        .career-opportunity-card:hover .career-opportunity-title {
          color: #FB923C;
        }

        .career-apply-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #FB923C;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.3s ease;
        }

        .career-apply-link:hover {
          gap: 15px;
        }

        .career-opportunities-gradient {
          background: linear-gradient(100deg, #FF5E36, #FF8A3D, #FFB36A);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        @media (max-width: 768px) {
          .career-opportunities-grid {
            gap: 16px;
          }

          .career-opportunity-card {
            padding: 26px;
          }
        }

        @media (max-width: 600px) {
          .career-opportunities-section {
            padding: 75px 20px !important;
          }

          .career-opportunities-grid {
            grid-template-columns: 1fr;
          }

          .career-opportunities-heading {
            font-size: 36px !important;
          }

          .career-opportunity-card {
            padding: 27px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .career-opportunity-card,
          .career-opportunity-glow,
          .career-opportunity-title,
          .career-apply-link {
            transition: none !important;
          }

          .career-opportunity-card:hover {
            transform: none;
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* SECTION HEADER */}
        <div
          style={{
            maxWidth: "680px",
            margin: "0 auto 55px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              color: "#FB923C",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "2.5px",
            }}
          >
            WHERE YOU CAN MAKE AN IMPACT
          </span>

          <h2
            className="career-opportunities-heading"
            style={{
              marginTop: "20px",
              fontSize: "48px",
              lineHeight: 1.2,
              fontWeight: 800,
              letterSpacing: "-1.8px",
            }}
          >
            Find Your Place
            <br className="career-mobile-break" />
            <span className="career-opportunities-gradient"> With Us.</span>
          </h2>

          <p
            style={{
              marginTop: "18px",
              color: "#94A3B8",
              fontSize: "16px",
              lineHeight: 1.8,
            }}
          >
            We welcome motivated individuals across different disciplines who
            share our passion for safety.
          </p>
        </div>

        {/* OPPORTUNITY CARDS */}

        {/* OPPORTUNITY CARDS */}

        {loading ? (
          <div
            style={{
              minHeight: "220px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#94A3B8",
              fontSize: "14px",
            }}
          >
            Loading opportunities...
          </div>
        ) : error ? (
          <p
            style={{
              textAlign: "center",
              color: "#F87171",
              padding: "40px 20px",
            }}
          >
            {error}
          </p>
        ) : opportunities.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "50px 20px",
              borderRadius: "20px",
              background: "#111520",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <h3
              style={{
                color: "#FFFFFF",
                fontSize: "21px",
                fontWeight: 700,
              }}
            >
              No Current Openings
            </h3>

            <p
              style={{
                color: "#94A3B8",
                marginTop: "12px",
                fontSize: "14px",
              }}
            >
              There are currently no open positions. Please check back soon!
            </p>
          </div>
        ) : (
          <div className="career-opportunities-grid">
            {opportunities.map((item, i) => (
              <div key={i} className="career-opportunity-card">
                <div className="career-opportunity-glow" />

                <div style={{ position: "relative" }}>
                  {/* ICON AND NUMBER */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "62px",
                        height: "62px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "17px",
                        background: "rgba(249,115,22,0.09)",
                        border: "1px solid rgba(249,115,22,0.15)",
                        fontSize: "30px",
                      }}
                    >
                      {item.icon}
                    </div>

                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#475569",
                        letterSpacing: "1px",
                      }}
                    >
                      {/* {item.number} */}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h3
                    className="career-opportunity-title"
                    style={{
                      marginTop: "30px",
                      marginBottom: 0,
                      fontSize: "23px",
                      lineHeight: 1.4,
                      fontWeight: 750,
                      color: "#FFFFFF",
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    style={{
                      marginTop: "14px",
                      marginBottom: 0,
                      color: "#94A3B8",
                      fontSize: "14px",
                      lineHeight: 1.9,
                    }}
                  >
                    {item.description}
                  </p>

                  {/* APPLY LINK */}
                  <a
                    href="#apply"
                    className="career-apply-link"
                    style={{ marginTop: "25px" }}
                  >
                    Apply Now <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BOTTOM MESSAGE */}
        <p
          style={{
            marginTop: "38px",
            textAlign: "center",
            color: "#64748B",
            fontSize: "14px",
            lineHeight: 1.8,
          }}
        >
          Don&apos;t see a role that matches? We would still love to hear from
          you. Send us your resume.
        </p>
      </div>
    </section>
  );
}
