"use client";

import { useRef, useState } from "react";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "15px 17px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.09)",
  background: "#151A26",
  color: "#FFFFFF",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "10px",
  color: "#D4D4D8",
  fontSize: "13px",
  fontWeight: 600,
};

export default function CareersApplication() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);

  const fileRef = useRef<HTMLInputElement>(null);

  // FORM SUBMISSION
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      setMessage("success");
      form.reset();
      setFileName("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your application.",
      );
    } finally {
      setLoading(false);
    }
  }

  // RESUME VALIDATION
  function handleFile(file?: File) {
    if (!file) return;

    const allowedExtensions = ["pdf", "doc", "docx"];
    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {
      setMessage("Please upload a PDF, DOC or DOCX file.");

      if (fileRef.current) {
        fileRef.current.value = "";
      }

      setFileName("");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Resume must be smaller than 5MB.");

      if (fileRef.current) {
        fileRef.current.value = "";
      }

      setFileName("");
      return;
    }

    setMessage("");
    setFileName(file.name);
  }

  const contactIconStyle: React.CSSProperties = {
    width: "46px",
    height: "46px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "13px",
    border: "1px solid rgba(249,115,22,0.2)",
    background: "rgba(249,115,22,0.1)",
    fontSize: "20px",
  };

  const contactLabelStyle: React.CSSProperties = {
    margin: 0,
    color: "#64748B",
    fontSize: "13px",
  };

  const contactValueStyle: React.CSSProperties = {
    display: "block",
    marginTop: "6px",
    color: "#F1F5F9",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: 1.7,
    textDecoration: "none",
    overflowWrap: "anywhere",
  };

  return (
    <>
      {/* PART 2 WILL GO HERE */}

      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#111520",
          padding: "110px 24px",
          color: "#FFFFFF",
          isolation: "isolate",
        }}
      >
        <style>{`
    .career-application-grid {
      display: grid;
      grid-template-columns: 0.8fr 1.2fr;
      gap: 65px;
      align-items: start;
    }

    .career-application-gradient {
      background: linear-gradient(100deg, #FF5E36, #FF8A3D, #FFB36A);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .career-contact-link {
      transition: color 0.25s ease;
    }

    .career-contact-link:hover {
      color: #FB923C !important;
    }

    @media (max-width: 950px) {
      .career-application-grid {
        grid-template-columns: 1fr;
        gap: 55px;
      }

      .career-application-info {
        max-width: 650px;
      }
    }

    @media (max-width: 600px) {
      .career-application-section {
        padding: 75px 18px !important;
      }

      .career-application-heading {
        font-size: 40px !important;
      }
    }
  `}</style>

        {/* BACKGROUND GLOW */}
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-180px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.13), rgba(255,69,0,0.04) 50%, transparent 70%)",
            filter: "blur(90px)",
            pointerEvents: "none",
            zIndex: -1,
          }}
        />

        <div
          className="career-application-grid"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            position: "relative",
          }}
        >
          {/* LEFT CONTENT */}
          <div  id="apply" className="career-application-info">
            <span
              style={{
                color: "#FB923C",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2.5px",
              }}
            >
              TAKE THE FIRST STEP
            </span>

            <h2
              className="career-application-heading"
              style={{
                marginTop: "22px",
                marginBottom: 0,
                fontSize: "54px",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-2px",
              }}
            >
              Your Journey
              <br />
              Starts <span className="career-application-gradient">Here.</span>
            </h2>

            <p
              style={{
                marginTop: "25px",
                maxWidth: "480px",
                color: "#94A3B8",
                fontSize: "15px",
                lineHeight: 2,
              }}
            >
              Interested in joining Maha Fire & Safety Solutions? Tell us a
              little about yourself and share your resume. Our team will reach
              out if your profile matches an opportunity.
            </p>

            {/* CONTACT DETAILS */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "28px",
                marginTop: "42px",
              }}
            >
              {/* EMAIL */}
              <div style={{ display: "flex", gap: "16px" }}>
                <div style={contactIconStyle}>✉</div>

                <div style={{ minWidth: 0 }}>
                  <p style={contactLabelStyle}>Email your enquiries</p>

                  <a
                    href="mailto:maharashtrafire101@gmail.com"
                    className="career-contact-link"
                    style={contactValueStyle}
                  >
                    maharashtrafire101@gmail.com
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div style={{ display: "flex", gap: "16px" }}>
                <div style={contactIconStyle}>☎</div>

                <div>
                  <p style={contactLabelStyle}>Contact our team</p>

                  <a
                    href="tel:+919922410372"
                    className="career-contact-link"
                    style={contactValueStyle}
                  >
                    +91 9922410372
                  </a>

                  <a
                    href="tel:+919595550570"
                    className="career-contact-link"
                    style={contactValueStyle}
                  >
                    +91 9595555070
                  </a>
                </div>
              </div>

              {/* LOCATION */}
              <div style={{ display: "flex", gap: "16px" }}>
                <div style={contactIconStyle}>📍</div>

                <div>
                  <p style={contactLabelStyle}>Our location</p>

                  <p
                    style={{
                      ...contactValueStyle,
                      maxWidth: "280px",
                    }}
                  >
                    MIDC Waluj, Chhatrapati Sambhajinagar, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            {/* TRUST CARD */}
            <div
              style={{
                marginTop: "45px",
                maxWidth: "390px",
                padding: "20px",
                borderRadius: "18px",
                border: "1px solid rgba(249,115,22,0.15)",
                background: "rgba(249,115,22,0.04)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <span style={{ fontSize: "30px" }}>🛡️</span>

                <div>
                  <p style={{ margin: 0, fontSize: "14px", fontWeight: 700 }}>
                    Your Career. Our Mission.
                  </p>

                  <p
                    style={{
                      margin: "6px 0 0",
                      color: "#94A3B8",
                      fontSize: "12px",
                    }}
                  >
                    Together, let&apos;s build a safer tomorrow.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* PART 3: FORM GOES HERE */}

          {/* RIGHT APPLICATION FORM */}
          <div
            className="career-application-form"
            style={{
              padding: "38px",
              borderRadius: "28px",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "#0A0D14",
              boxShadow: "0 25px 80px rgba(0,0,0,0.25)",
            }}
          >
            {/* FORM HEADER */}
            <div style={{ marginBottom: "32px" }}>
              <div
                style={{
                  display: "inline-flex",
                  padding: "7px 13px",
                  borderRadius: "100px",
                  border: "1px solid rgba(249,115,22,0.2)",
                  background: "rgba(249,115,22,0.1)",
                  color: "#FB923C",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                }}
              >
                JOIN OUR TEAM
              </div>

              <h3
                style={{
                  marginTop: "20px",
                  marginBottom: 0,
                  fontSize: "30px",
                  fontWeight: 800,
                }}
              >
                Submit Your Application
              </h3>

              <p
                style={{
                  marginTop: "10px",
                  color: "#94A3B8",
                  fontSize: "13px",
                  lineHeight: 1.8,
                }}
              >
                Fill in your details and upload your latest resume.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "22px",
              }}
            >
              {/* NAME + PHONE */}
              <div
                className="career-application-fields"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "18px",
                }}
              >
                <div>
                  <label htmlFor="career-name" style={labelStyle}>
                    Full Name *
                  </label>

                  <input
                    id="career-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Your full name"
                    className="career-application-input"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="career-phone" style={labelStyle}>
                    Phone Number *
                  </label>

                  <input
                    id="career-phone"
                    name="phone"
                    type="tel"
                    required
                    pattern="[+]?[0-9\s-]{10,15}"
                    placeholder="+91 9876543210"
                    className="career-application-input"
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label htmlFor="career-email" style={labelStyle}>
                  Email Address *
                </label>

                <input
                  id="career-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                  className="career-application-input"
                  style={inputStyle}
                />
              </div>

              {/* POSITION */}
              <div>
                <label htmlFor="career-position" style={labelStyle}>
                  Area of Interest *
                </label>

                <select
                  id="career-position"
                  name="position"
                  required
                  defaultValue=""
                  className="career-application-input"
                  style={{ ...inputStyle, cursor: "pointer" }}
                >
                  <option value="" disabled>
                    Select your preferred role
                  </option>

                  <option>Fire Safety Engineering</option>
                  <option>Project & Site Operations</option>
                  <option>Sales & Business Development</option>
                  <option>Service & Maintenance</option>
                  <option>Administration</option>
                  <option>Other</option>
                </select>
              </div>

              {/* EXPERIENCE */}
              <div>
                <label htmlFor="career-experience" style={labelStyle}>
                  Experience
                </label>

                <select
                  id="career-experience"
                  name="experience"
                  defaultValue=""
                  className="career-application-input"
                  style={{ ...inputStyle, cursor: "pointer" }}
                >
                  <option value="">Select experience</option>
                  <option>Fresher</option>
                  <option>1–2 Years</option>
                  <option>3–5 Years</option>
                  <option>5–10 Years</option>
                  <option>10+ Years</option>
                </select>
              </div>

              {/* PART 4: RESUME UPLOAD AND SUBMIT GO HERE */}

              {/* RESUME UPLOAD */}
              <div>
                <label htmlFor="career-resume" style={labelStyle}>
                  Upload Resume *
                </label>

                <label
                  htmlFor="career-resume"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);

                    const file = e.dataTransfer.files?.[0];

                    if (file && fileRef.current) {
                      const transfer = new DataTransfer();
                      transfer.items.add(file);
                      fileRef.current.files = transfer.files;
                      handleFile(file);
                    }
                  }}
                  className="career-upload-area"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "38px 20px",
                    borderRadius: "18px",
                    border: `1px dashed ${
                      dragging ? "#FB923C" : "rgba(249,115,22,0.3)"
                    }`,
                    background: dragging
                      ? "rgba(249,115,22,0.1)"
                      : "rgba(249,115,22,0.04)",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div
                    style={{
                      width: "55px",
                      height: "55px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "16px",
                      background: "rgba(249,115,22,0.1)",
                      fontSize: "25px",
                      marginBottom: "16px",
                    }}
                  >
                    📄
                  </div>

                  <span
                    style={{
                      color: "#FFFFFF",
                      fontSize: "14px",
                      fontWeight: 700,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {fileName || "Click to upload your resume"}
                  </span>

                  <span
                    style={{
                      marginTop: "9px",
                      color: "#94A3B8",
                      fontSize: "12px",
                    }}
                  >
                    Or drag and drop your file here
                  </span>

                  <span
                    style={{
                      marginTop: "8px",
                      color: "#64748B",
                      fontSize: "11px",
                    }}
                  >
                    PDF, DOC or DOCX · Maximum 5MB
                  </span>

                  <input
                    ref={fileRef}
                    id="career-resume"
                    name="resume"
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    style={{
                      position: "absolute",
                      width: "1px",
                      height: "1px",
                      padding: 0,
                      margin: "-1px",
                      overflow: "hidden",
                      clip: "rect(0,0,0,0)",
                      whiteSpace: "nowrap",
                      border: 0,
                    }}
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>

                {/* SELECTED FILE */}
                {fileName && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginTop: "12px",
                      padding: "13px 15px",
                      borderRadius: "12px",
                      border: "1px solid rgba(34,197,94,0.2)",
                      background: "rgba(34,197,94,0.06)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "9px",
                        minWidth: 0,
                      }}
                    >
                      <span style={{ color: "#4ADE80" }}>✓</span>

                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          color: "#CBD5E1",
                          fontSize: "12px",
                        }}
                      >
                        {fileName}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (fileRef.current) {
                          fileRef.current.value = "";
                        }

                        setFileName("");
                      }}
                      style={{
                        border: 0,
                        background: "transparent",
                        color: "#F87171",
                        fontSize: "12px",
                        cursor: "pointer",
                        flexShrink: 0,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* MESSAGE */}
              <div>
                <label htmlFor="career-message" style={labelStyle}>
                  A Little About Yourself (Optional)
                </label>

                <textarea
                  id="career-message"
                  name="message"
                  rows={4}
                  maxLength={1000}
                  placeholder="Tell us about your skills, interests or experience..."
                  className="career-application-input"
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    minHeight: "110px",
                    lineHeight: 1.7,
                  }}
                />
              </div>

              {/* SUCCESS / ERROR MESSAGE */}
              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  style={{
                    padding: "15px",
                    borderRadius: "12px",
                    border:
                      message === "success"
                        ? "1px solid rgba(34,197,94,0.2)"
                        : "1px solid rgba(239,68,68,0.2)",
                    background:
                      message === "success"
                        ? "rgba(34,197,94,0.08)"
                        : "rgba(239,68,68,0.08)",
                    color: message === "success" ? "#4ADE80" : "#F87171",
                    fontSize: "13px",
                    lineHeight: 1.7,
                  }}
                >
                  {message === "success"
                    ? "✓ Your application has been submitted successfully! Thank you for your interest."
                    : message}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="career-submit-button"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  width: "100%",
                  padding: "17px 25px",
                  border: "none",
                  borderRadius: "100px",
                  background: "linear-gradient(100deg, #FF5A1F, #FF3D00)",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: 800,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? (
                  <>
                    <span
                      style={{
                        width: "17px",
                        height: "17px",
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#FFFFFF",
                        borderRadius: "50%",
                        animation: "careerSpin 0.8s linear infinite",
                      }}
                    />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    Submit Application
                    <span style={{ fontSize: "18px" }}>↗</span>
                  </>
                )}
              </button>

              <p
                style={{
                  margin: 0,
                  textAlign: "center",
                  color: "#64748B",
                  fontSize: "11px",
                  lineHeight: 1.8,
                }}
              >
                Your information and resume will be shared with our recruitment
                team for employment consideration.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
