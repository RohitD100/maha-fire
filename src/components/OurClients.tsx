"use client";

import { useState } from "react";
import Image from "next/image";

const clients = [
  {
    name: "Panchganga",
    logo: "/images/clients-logo/panchganga.jpeg",
    category: "INDUSTRIAL",
    subtitle: "",
    style: {},
  },
  {
    name: "SMPL",
    logo: "/images/clients-logo/smpl.png",
    category: "INDUSTRIAL",
    subtitle: "",
    style: {},
  },
  {
    name: "Ajanta Pharma",
    logo: "/images/clients-logo/ajanta-pharma.jpeg",
    category: "PHARMA",
    subtitle: "",
    style: {},
  },
  {
    name: "AM/NS India",
    logo: "/images/clients-logo/am-ns.png",
    category: "INDUSTRIAL",
    subtitle: "",
    style: {},
  },
  {
    name: "Belrise Industries",
    logo: "/images/clients-logo/belrise.jpeg",
    category: "AUTOMOTIVE",
    subtitle: "",
    style: {},
  },
  {
    name: "East-West Seed",
    logo: "/images/clients-logo/east_west_seeds.jpeg",
    category: "AGRICULTURE",
    subtitle: "",
    style: {},
  },
  {
    name: "Gati",
    logo: "/images/clients-logo/gati.png",
    category: "LOGISTICS",
    subtitle: "",
    style: {},
  },
  {
    name: "Girnar Gears",
    logo: "/images/clients-logo/girnar_gears.png",
    category: "AUTOMOTIVE",
    subtitle: "",
    style: {},
  },
  {
    name: "Kamalnayan Bajaj Hospital",
    logo: "/images/clients-logo/kamalnayan.jpeg",
    category: "HEALTHCARE",
    subtitle: "",
    style: {},
  },
  {
    name: "Laxmi-Agni",
    logo: "/images/clients-logo/laxmi_agni.jpeg",
    category: "INDUSTRIAL",
    subtitle: "",
    style: {},
  },
  {
    name: "MGM Medical Centre",
    logo: "/images/clients-logo/m_and_m.png",
    category: "HEALTHCARE",
    subtitle: "",
    style: {},
  },
  {
    name: "NRB Bearings",
    logo: "/images/clients-logo/nrb.png",
    category: "AUTOMOTIVE",
    subtitle: "",
    style: {},
  },
  {
    name: "Pancha Ganga Seeds",
    logo: "/images/clients-logo/panchganga_seeds.jpeg",
    category: "AGRICULTURE",
    subtitle: "",
    style: {},
  },
  {
    name: "Paras",
    logo: "/images/clients-logo/paras.png",
    category: "DAIRY & FMCG",
    subtitle: "Life Enriched",
    style: {},
  },
  {
    name: "Rucha",
    logo: "/images/clients-logo/rucha.jpeg",
    category: "AUTOMOTIVE",
    subtitle: "Engineering Excellence",
    style: {},
  },
  {
    name: "Safexpress",
    logo: "/images/clients-logo/safeexpress.png",
    category: "LOGISTICS",
    subtitle: "The Complete Logistics Solutions",
    style: {},
  },
  {
    name: "Sanjeev Group",
    logo: "/images/clients-logo/sanjeev_group.jpeg",
    category: "AUTOMOTIVE",
    subtitle: "",
    style: {},
  },
  {
    name: "Siemens",
    logo: "/images/clients-logo/simens.png",
    category: "INDUSTRIAL",
    subtitle: "",
    style: {},
  },
  {
    name: "SMR",
    logo: "/images/clients-logo/smr.jpeg",
    category: "AUTOMOTIVE",
    subtitle: "Samvardhana Motherson Reflectec",
    style: {},
  },
  {
    name: "STL",
    logo: "/images/clients-logo/stl.png",
    category: "TELECOM & IT",
    subtitle: "",
    style: {},
  },
  {
    name: "United Seeds",
    logo: "/images/clients-logo/united_seeds.jpeg",
    category: "AGRICULTURE",
    subtitle: "",
    style: {},
  },
  {
    name: "Uno Minda",
    logo: "/images/clients-logo/uno_minda.jpeg",
    category: "AUTOMOTIVE",
    subtitle: "Think. Inspire. Flourish.",
    style: {},
  },
  {
    name: "Varroc",
    logo: "/images/clients-logo/varroc.png",
    category: "AUTOMOTIVE",
    subtitle: "",
    style: {},
  },
];

export default function OurClients() {
  const [activeClient, setActiveClient] = useState<number | null>(null);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "110px 24px",
        background: "#0A0D14",
        color: "#FFFFFF",
      }}
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: "absolute",
          top: "-150px",
          right: "-150px",
          width: "500px",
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
          bottom: "-200px",
          left: "-150px",
          width: "450px",
          height: "450px",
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
        }}
      >
        {/* Heading */}
        <div
          style={{
            maxWidth: "850px",
            margin: "0 auto 65px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "50px",
              border: "1px solid rgba(249,115,22,0.25)",
              background: "rgba(249,115,22,0.07)",
              color: "#FF8A3D",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "2.5px",
            }}
          >
            <span
              style={{
                height: "7px",
                width: "7px",
                borderRadius: "50%",
                background: "#FF5E36",
                boxShadow: "0 0 12px #FF5E36",
              }}
            />
            OUR CLIENTS
          </span>

          <h2
            style={{
              marginTop: "28px",
              fontSize: "clamp(34px, 5vw, 62px)",
              fontWeight: 850,
              lineHeight: 1.15,
              letterSpacing: "-2.5px",
            }}
          >
            Trusted by India&apos;s
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #FF5E36, #FFAA5B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Biggest Names.
            </span>
          </h2>

          <p
            style={{
              marginTop: "22px",
              color: "#94A3B8",
              fontSize: "15px",
              lineHeight: 1.9,
            }}
          >
            From refineries and steel plants to dairies and sugar mills, our
            pressure parts and fabrication work supports businesses across
            India&apos;s industrial landscape.
          </p>
        </div>

        {/* Client cards */}
        <div
          className="client-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "20px",
          }}
        >
          {clients.map((client, index) => {
            const isActive = activeClient === index;

            return (
              <div
                key={client.name}
                onMouseEnter={() => setActiveClient(index)}
                onMouseLeave={() => setActiveClient(null)}
                onClick={() => setActiveClient(isActive ? null : index)}
                style={{
                  position: "relative",
                  minHeight: "220px",
                  padding: "30px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "center",
                  textAlign: "center",
                  overflow: "hidden",
                  borderRadius: "22px",
                  border: `1px solid ${
                    isActive ? "rgba(255,94,54,0.4)" : "rgba(255,255,255,0.07)"
                  }`,
                  background: isActive
                    ? "linear-gradient(145deg, #1C2230, #111520)"
                    : "#111520",
                  boxShadow: isActive
                    ? "0 20px 50px rgba(249,115,22,0.09)"
                    : "0 8px 25px rgba(0,0,0,0.12)",
                  transform: isActive ? "translateY(-6px)" : "translateY(0)",
                  transition: "all 0.35s ease",
                  cursor: "default",
                }}
              >
                {/* Decorative glow */}
                <div
                  style={{
                    position: "absolute",
                    top: "-70px",
                    right: "-70px",
                    width: "150px",
                    height: "150px",
                    borderRadius: "50%",
                    background: isActive
                      ? "rgba(249,115,22,0.12)"
                      : "rgba(249,115,22,0.03)",
                    filter: "blur(40px)",
                    transition: "0.4s ease",
                  }}
                />

                {/* Category */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: 800,
                      letterSpacing: "1.5px",
                      color: "#FF8A3D",
                    }}
                  >
                    {client.category}
                  </span>

                  <span
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.25)",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Client Logo */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    minHeight: "100px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {client.logo ? (
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        maxWidth: "220px",
                        height: "90px",
                        borderRadius: "12px",
                        background: "#FFFFFF",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        sizes="220px"
                        style={{
                          objectFit: "contain",
                          padding: "10px",
                        }}
                      />
                    </div>
                  ) : (
                    <>
                      <span style={client.style}>{client.name}</span>

                      {client.subtitle && (
                        <span
                          style={{
                            marginTop: "9px",
                            fontSize: "9px",
                            fontWeight: 700,
                            letterSpacing: "1.3px",
                            color: "#94A3B8",
                          }}
                        >
                          {client.subtitle}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* Bottom accent */}
                <div
                  style={{
                    width: isActive ? "100%" : "35px",
                    height: "2px",
                    borderRadius: "10px",
                    background: "linear-gradient(90deg, #FF5E36, #FFAA5B)",
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Client trust highlight */}
        <div
          style={{
            marginTop: "65px",
            padding: "35px",
            borderRadius: "24px",
            border: "1px solid rgba(249,115,22,0.17)",
            background:
              "linear-gradient(110deg, rgba(249,115,22,0.08), rgba(17,21,32,0.85))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
            textAlign: "center",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "clamp(35px, 5vw, 52px)",
                fontWeight: 900,
                letterSpacing: "-2px",
                background: "linear-gradient(90deg, #FF5E36, #FFAA5B)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              500+
            </h3>

            <p
              style={{
                marginTop: "5px",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "2px",
                color: "#94A3B8",
              }}
            >
              CLIENTS & COUNTING
            </p>
          </div>

          <div
            style={{
              width: "1px",
              height: "55px",
              background: "rgba(255,255,255,0.12)",
            }}
          />

          <div style={{ maxWidth: "480px" }}>
            <h3
              style={{
                fontSize: "21px",
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              Built on Trust. Driven by Safety.
            </h3>

            <p
              style={{
                marginTop: "9px",
                color: "#94A3B8",
                fontSize: "13px",
                lineHeight: 1.8,
              }}
            >
              Proud to support businesses across diverse industries with
              dependable fire protection and industrial safety solutions.
            </p>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 900px) {
          .client-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 520px) {
          section {
            padding: 75px 16px !important;
          }

          .client-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
        }
      `}</style>
    </section>
  );
}
