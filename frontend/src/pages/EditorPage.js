import React, { useEffect, useMemo, useState, useCallback } from "react";
import { createEditor } from "slate";
import { Slate, Editable, withReact } from "slate-react";
import { withHistory } from "slate-history";
import jwtDecode from "jwt-decode";
import api from "../services/api";

const EditorPage = () => {
  const editor = useMemo(() => withHistory(withReact(createEditor())), []);

  const [value, setValue] = useState([
    {
      type: "paragraph",
      children: [{ text: "" }],
    },
  ]);

  const [versions, setVersions] = useState([]);
  const [documentId, setDocumentId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("viewer");

  /* ======================
     Decode role from token
     ====================== */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = jwtDecode(token);
      setRole(decoded.role || "viewer");
    }
  }, []);

  /* ======================
     Create document once
     ====================== */
  useEffect(() => {
    const createDocument = async () => {
      try {
        const res = await api.post("/documents", {
          title: "My First Document",
        });
        setDocumentId(res.data._id);
      } catch (err) {
        console.error("Document creation failed", err.response?.data);
      }
    };

    createDocument();
  }, []);

  /* ======================
     Fetch versions
     ====================== */
  const fetchVersions = useCallback(async () => {
    if (!documentId) return;
    try {
      const res = await api.get(`/versions/${documentId}`);
      setVersions(res.data);
    } catch (err) {
      console.error("Fetch versions failed", err);
    }
  }, [documentId]);

  useEffect(() => {
    fetchVersions();
  }, [fetchVersions]);

  /* ======================
     Save version (editor only)
     ====================== */
  const saveVersion = async () => {
    if (role !== "editor") return;

    const text = value.map((n) => n.children[0].text).join("\n");
    if (!text.trim() || !documentId) return;

    setLoading(true);
    try {
      await api.post("/versions", {
        documentId,
        content: text,
      });
      fetchVersions();
    } catch (err) {
      console.error("Save failed", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📄 Intelligent Document Editor</h1>
      <p style={styles.subtitle}>
        Version-controlled document editing with rollback support
      </p>

      {/* ======================
          Editor Card
         ====================== */}
      <div style={styles.card}>
        <Slate editor={editor} value={value} onChange={setValue}>
          <Editable
            placeholder="Start typing your document..."
            readOnly={role !== "editor"}
            style={{
              ...styles.editor,
              background: role !== "editor" ? "#f1f5f9" : "#fff",
            }}
          />
        </Slate>

        {role === "editor" && (
          <button
            onClick={saveVersion}
            disabled={loading}
            style={styles.button}
          >
            💾 {loading ? "Saving..." : "Save Version"}
          </button>
        )}

        {role === "viewer" && (
          <p style={styles.viewerNote}>👀 View-only access</p>
        )}
      </div>

      {/* ======================
          Version History
         ====================== */}
      <div style={styles.card}>
        <h2>🕒 Version History</h2>

        {versions.length === 0 ? (
          <p>No versions saved yet.</p>
        ) : (
          <ul style={styles.versionList}>
            {versions.map((v) => (
              <li key={v._id} style={styles.versionItem}>
                <b>{new Date(v.createdAt).toLocaleString()}</b>
                <p>{v.summary || "Version saved"}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

/* ======================
   Styles
   ====================== */
const styles = {
  page: {
    maxWidth: "900px",
    margin: "40px auto",
    fontFamily: "Segoe UI, sans-serif",
    color: "#1e293b",
  },
  title: {
    fontSize: "34px",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#64748b",
  },
  card: {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
    marginBottom: "30px",
  },
  editor: {
    minHeight: "180px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
    marginBottom: "16px",
  },
  button: {
    background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  viewerNote: {
    color: "#64748b",
    fontStyle: "italic",
  },
  versionList: {
    listStyle: "none",
    padding: 0,
  },
  versionItem: {
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
  },
};

export default EditorPage;
