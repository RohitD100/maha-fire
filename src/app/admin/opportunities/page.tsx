"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  BriefcaseBusiness,
  Loader2,
  Flame,
  ArrowUpRight,
} from "lucide-react";

interface Opportunity {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

const emptyForm = {
  number: "",
  icon: "🔥",
  title: "",
  description: "",
};

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: "100vh",
    background: "#0A0D14",
    color: "#FFFFFF",
    padding: "64px 24px",
    overflow: "hidden",
    fontFamily: "Inter, sans-serif",
    position: "relative",
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  glow: {
    position: "absolute",
    top: "80px",
    right: "0",
    width: "380px",
    height: "380px",
    borderRadius: "50%",
    background: "rgba(255,94,54,0.10)",
    filter: "blur(150px)",
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "24px",
    flexWrap: "wrap",
    marginBottom: "48px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "9px 16px",
    borderRadius: "50px",
    border: "1px solid rgba(255,94,54,0.3)",
    background: "rgba(255,94,54,0.1)",
    color: "#FF8A3D",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "2px",
    textTransform: "uppercase",
    marginBottom: "20px",
  },
  heading: {
    fontSize: "clamp(34px, 5vw, 54px)",
    fontWeight: 800,
    letterSpacing: "-2px",
    lineHeight: 1.15,
    margin: 0,
  },
  gradientText: {
    background: "linear-gradient(90deg, #FF5E36, #FF8A3D)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    maxWidth: "600px",
    color: "#94A3B8",
    fontSize: "15px",
    lineHeight: 1.8,
    marginTop: "16px",
  },
  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "15px 24px",
    border: "none",
    borderRadius: "50px",
    background: "linear-gradient(90deg, #FF5E36, #FF4500)",
    color: "#FFFFFF",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    marginBottom: "48px",
  },
  statCard: {
    padding: "24px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "#111520",
  },
  statLabel: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    color: "#94A3B8",
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: "36px",
    fontWeight: 800,
    margin: "12px 0 4px",
  },
  mutedText: {
    color: "#64748B",
    fontSize: "12px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: 700,
    margin: 0,
  },
  countBadge: {
    padding: "9px 16px",
    borderRadius: "50px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#111520",
    color: "#94A3B8",
    fontSize: "12px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "24px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "#111520",
    transition: "all 0.3s ease",
  },
  cardIcon: {
    width: "56px",
    height: "56px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    border: "1px solid rgba(255,94,54,0.2)",
    background: "rgba(255,94,54,0.1)",
    fontSize: "28px",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: 700,
    margin: "22px 0 10px",
  },
  cardDescription: {
    color: "#94A3B8",
    fontSize: "13px",
    lineHeight: 1.8,
    minHeight: "48px",
  },
  cardActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    paddingTop: "18px",
    marginTop: "22px",
  },
  secondaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 14px",
    borderRadius: "9px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "transparent",
    color: "#D4D4D8",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },
  deleteButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 14px",
    borderRadius: "9px",
    border: "1px solid rgba(239,68,68,0.2)",
    background: "transparent",
    color: "#F87171",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(0,0,0,0.8)",
    backdropFilter: "blur(8px)",
  },
  modal: {
    width: "100%",
    maxWidth: "500px",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "28px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#111520",
    boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
  },
  modalTitle: {
    fontSize: "21px",
    fontWeight: 700,
    margin: 0,
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    marginBottom: "20px",
  },
  label: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#D4D4D8",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 15px",
    borderRadius: "11px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "#0A0D14",
    color: "#FFFFFF",
    fontSize: "13px",
    outline: "none",
    fontFamily: "inherit",
  },
  modalActions: {
    display: "flex",
    gap: "12px",
    marginTop: "26px",
  },
  cancelButton: {
    flex: 1,
    padding: "13px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.12)",
    background: "transparent",
    color: "#D4D4D8",
    fontWeight: 600,
    cursor: "pointer",
  },
  saveButton: {
    flex: 1,
    padding: "13px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg, #FF5E36, #FF4500)",
    color: "#FFFFFF",
    fontWeight: 700,
    cursor: "pointer",
  },
};

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // Fetch opportunities
  const fetchOpportunities = async () => {
    try {
      const response = await fetch("/api/opportunities");

      if (!response.ok) {
        throw new Error("Failed to fetch opportunities");
      }

      const data = await response.json();
      setOpportunities(data);
      setError("");
    } catch {
      setError("Unable to load opportunities.");
    } finally {
      setLoading(false);
    }
  };

  // Initial API request
  useEffect(() => {
    let ignore = false;

    const loadOpportunities = async () => {
      try {
        const response = await fetch("/api/opportunities");

        if (!response.ok) {
          throw new Error("Failed to fetch opportunities");
        }

        const data = await response.json();

        if (!ignore) {
          setOpportunities(data);
          setError("");
        }
      } catch {
        if (!ignore) {
          setError("Unable to load opportunities.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadOpportunities();

    return () => {
      ignore = true;
    };
  }, []);

  // Open add modal
  const handleAdd = () => {
    setEditingId(null);

    const nextNumber = String(
      Math.max(0, ...opportunities.map((item) => Number(item.number) || 0)) + 1,
    ).padStart(2, "0");

    setForm({
      ...emptyForm,
      number: nextNumber,
    });

    setError("");
    setModalOpen(true);
  };

  // Open edit modal
  const handleEdit = (item: Opportunity) => {
    setEditingId(item.id);

    setForm({
      number: item.number,
      icon: item.icon,
      title: item.title,
      description: item.description,
    });

    setError("");
    setModalOpen(true);
  };

  // Save opportunity
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.number.trim() ||
      !form.icon.trim() ||
      !form.title.trim() ||
      !form.description.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch("/api/opportunities", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          ...(editingId ? { id: editingId } : {}),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      await fetchOpportunities();

      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save opportunity.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete opportunity
  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setSaving(true);

      const response = await fetch("/api/opportunities", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: deleteId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete opportunity.");
      }

      setDeleteId(null);
      await fetchOpportunities();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete opportunity.",
      );

      setDeleteId(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main style={styles.main}>
      {/* Ambient Glow */}
      <div style={styles.glow} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <div style={styles.badge}>
              <Flame size={14} />
              Admin Dashboard
            </div>

            <h1 style={styles.heading}>
              Manage <span style={styles.gradientText}>Opportunities.</span>
            </h1>

            <p style={styles.subtitle}>
              Manage your current career openings. Add new positions, update
              existing listings and keep your opportunities up to date.
            </p>
          </div>

          <button onClick={handleAdd} style={styles.primaryButton}>
            <Plus size={18} />
            Add Opportunity
            <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Statistics */}
        <div
          style={{
            ...styles.statsGrid,
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          }}
        >
          {/* Total Openings */}
          <div style={styles.statCard}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={styles.statLabel}>Total Openings</span>

              <BriefcaseBusiness size={20} color="#FF5E36" />
            </div>

            <p style={styles.statValue}>
              {loading ? "—" : String(opportunities.length).padStart(2, "0")}
            </p>

            <p style={styles.mutedText}>Current job opportunities</p>
          </div>

          {/* Management Status */}
          <div style={styles.statCard}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={styles.statLabel}>Management Status</span>

              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "#22C55E",
                  boxShadow: "0 0 12px rgba(34,197,94,0.5)",
                }}
              />
            </div>

            <p
              style={{
                ...styles.statValue,
                fontSize: "30px",
                color: "#4ADE80",
              }}
            >
              Active
            </p>

            <p style={styles.mutedText}>Opportunity management is ready</p>
          </div>
        </div>

        {/* Listings Header */}
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>Current Openings</h2>

            <p
              style={{
                ...styles.mutedText,
                marginTop: "6px",
              }}
            >
              Manage your published job listings
            </p>
          </div>

          <span style={styles.countBadge}>{opportunities.length} Listings</span>
        </div>

        {/* Loading State */}
        {loading && (
          <div
            style={{
              minHeight: "240px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Loader2 size={32} color="#FF5E36" className="animate-spin" />
          </div>
        )}

        {/* Error State */}
        {!loading && error && !modalOpen && (
          <div
            style={{
              padding: "18px",
              borderRadius: "12px",
              border: "1px solid rgba(239,68,68,0.25)",
              background: "rgba(239,68,68,0.08)",
              color: "#F87171",
              fontSize: "13px",
              marginBottom: "20px",
            }}
          >
            {error}

            <button
              onClick={fetchOpportunities}
              style={{
                ...styles.secondaryButton,
                marginLeft: "15px",
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && opportunities.length === 0 && !error && (
          <div
            style={{
              ...styles.statCard,
              textAlign: "center",
              padding: "65px 24px",
              borderStyle: "dashed",
            }}
          >
            <BriefcaseBusiness
              size={38}
              color="#FF5E36"
              style={{ margin: "0 auto 18px" }}
            />

            <h3 style={styles.sectionTitle}>No Opportunities Yet</h3>

            <p
              style={{
                ...styles.subtitle,
                margin: "10px auto 24px",
              }}
            >
              Start by adding your first job opportunity.
            </p>

            <button onClick={handleAdd} style={styles.primaryButton}>
              <Plus size={18} />
              Add Opportunity
            </button>
          </div>
        )}

        {/* Opportunity Cards */}
        {!loading && opportunities.length > 0 && (
          <div
            style={{
              ...styles.cardGrid,
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
            }}
          >
            {opportunities.map((item) => (
              <div
                key={item.id}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,94,54,0.4)";
                  e.currentTarget.style.background = "#141925";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.background = "#111520";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* Card Top */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={styles.cardIcon}>{item.icon}</div>

                  <span
                    style={{
                      color: "#64748B",
                      fontSize: "13px",
                      fontFamily: "monospace",
                      letterSpacing: "2px",
                    }}
                  >
                    #{item.number}
                  </span>
                </div>

                {/* Card Content */}
                <h3 style={styles.cardTitle}>{item.title}</h3>

                <p style={styles.cardDescription}>{item.description}</p>

                {/* Card Actions */}
                <div style={styles.cardActions}>
                  <button
                    onClick={() => handleEdit(item)}
                    style={styles.secondaryButton}
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(item.id)}
                    style={styles.deleteButton}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          style={styles.overlay}
          onClick={() => {
            if (!saving) setModalOpen(false);
          }}
        >
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "28px",
              }}
            >
              <div>
                <h2 style={styles.modalTitle}>
                  {editingId ? "Edit Opportunity" : "Add Opportunity"}
                </h2>

                <p
                  style={{
                    color: "#94A3B8",
                    fontSize: "12px",
                    marginTop: "7px",
                  }}
                >
                  Fill in the opportunity details below.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                disabled={saving}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "transparent",
                  color: "#94A3B8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave}>
              {/* Number and Icon */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "14px",
                }}
              >
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Opening Number</label>

                  <input
                    value={form.number}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        number: e.target.value,
                      })
                    }
                    placeholder="01"
                    style={styles.input}
                    required
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Icon / Emoji</label>

                  <input
                    value={form.icon}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        icon: e.target.value,
                      })
                    }
                    placeholder="🔥"
                    style={styles.input}
                    required
                  />
                </div>
              </div>

              {/* Job Title */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Job Title</label>

                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter job title"
                  style={styles.input}
                  required
                />
              </div>

              {/* Description */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Description</label>

                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter job description"
                  rows={4}
                  style={{
                    ...styles.input,
                    resize: "vertical",
                    minHeight: "110px",
                    lineHeight: 1.7,
                  }}
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <div
                  style={{
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "1px solid rgba(239,68,68,0.2)",
                    background: "rgba(239,68,68,0.08)",
                    color: "#F87171",
                    fontSize: "12px",
                    marginBottom: "18px",
                  }}
                >
                  {error}
                </div>
              )}

              {/* Modal Actions */}
              <div style={styles.modalActions}>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setModalOpen(false)}
                  style={styles.cancelButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    ...styles.saveButton,
                    opacity: saving ? 0.6 : 1,
                    cursor: saving ? "not-allowed" : "pointer",
                  }}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Add Opening"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div
          style={styles.overlay}
          onClick={() => {
            if (!saving) setDeleteId(null);
          }}
        >
          <div
            style={{
              ...styles.modal,
              maxWidth: "420px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Delete Icon */}
            <div
              style={{
                width: "50px",
                height: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "13px",
                background: "rgba(239,68,68,0.1)",
                color: "#F87171",
                marginBottom: "22px",
              }}
            >
              <Trash2 size={23} />
            </div>

            <h2 style={styles.modalTitle}>Delete Opportunity?</h2>

            <p
              style={{
                color: "#94A3B8",
                fontSize: "13px",
                lineHeight: 1.8,
                marginTop: "12px",
              }}
            >
              Are you sure you want to delete this opportunity? This action
              cannot be undone.
            </p>

            {/* Confirmation Actions */}
            <div style={styles.modalActions}>
              <button
                onClick={() => setDeleteId(null)}
                disabled={saving}
                style={styles.cancelButton}
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={saving}
                style={{
                  ...styles.saveButton,
                  background: "#DC2626",
                  opacity: saving ? 0.6 : 1,
                  cursor: saving ? "not-allowed" : "pointer",
                }}
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
