
const stats = [
  { number: "2009", label: "Year Established" },
  { number: "360°", label: "Safety Solutions" },
  { number: "100%", label: "Commitment to Safety" },
  { number: "1", label: "Shared Mission" },
];

export default function CareersStats() {
  return (
    <section
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(17,21,32,0.7)",
        padding: "48px 20px",
        color: "#FFFFFF",
      }}
    >
      <div
        style={{
          maxWidth: "1152px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "32px",
        }}
      >
        {stats.map((item) => (
          <div
            key={item.label}
            style={{
              textAlign: "center",
              padding: "8px",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "36px",
                fontWeight: 800,
                letterSpacing: "-1.5px",
                lineHeight: 1.2,
                color: "#FB923C",
                background:
                  "linear-gradient(100deg, #FF5E36, #FF8A3D)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {item.number}
            </p>

            <p
              style={{
                marginTop: "10px",
                marginBottom: 0,
                fontSize: "14px",
                fontWeight: 500,
                lineHeight: 1.5,
                color: "#94A3B8",
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Responsive layout */}
      <style>{`
        @media (max-width: 768px) {
          .career-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px 20px;
          }
        }
      `}</style>
    </section>
  );
}
