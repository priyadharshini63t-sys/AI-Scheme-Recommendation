import React, { useState } from "react";

export default function ApplicationGuide({ scheme, profile, onBack, labels, currentLang }) {
  const [documentUploads, setDocumentUploads] = useState({});
  const [isApplying, setIsApplying] = useState(false);
  const [applicationId, setApplicationId] = useState(null);

  const steps = scheme.steps[currentLang] || scheme.steps.en || [];
  const requiredDocs = scheme.documentsNeeded || [];

  // Document labels mapper
  const getDocName = (docKey) => {
    const maps = {
      aadhaar: labels.aadhaar,
      pan: labels.pan,
      incomeCert: labels.incomeCert,
      communityCert: labels.communityCert,
      disabilityCert: labels.disabilityCert,
      landDocs: "Land Ownership Certificate (Patta/Chitta)",
      pregnancyCert: "Maternity Health MCP Card / Pregnancy Certificate",
      newbornCert: "Birth Certificate of the Child"
    };
    return maps[docKey] || docKey.toUpperCase();
  };

  // Check if profile indicates availability
  const checkProfileAvailability = (docKey) => {
    if (docKey === "aadhaar" && profile.aadhaarAvailable === "Yes") return true;
    if (docKey === "pan" && profile.panAvailable === "Yes") return true;
    if (docKey === "incomeCert" && profile.incomeCertificateAvailable === "Yes") return true;
    if (docKey === "communityCert" && profile.communityCertificateAvailable === "Yes") return true;
    if (docKey === "disabilityCert" && profile.disabilityCertificateAvailable === "Yes") return true;
    if (docKey === "landDocs" && profile.farmer === "Yes" && parseFloat(profile.landArea) > 0) return true;
    if (docKey === "pregnancyCert" && profile.pregnancy === "Yes") return true;
    if (docKey === "newbornCert" && profile.newborn === "Yes") return true;
    return false;
  };

  const handleUploadMock = (docKey) => {
    setDocumentUploads(prev => ({
      ...prev,
      [docKey]: true
    }));
  };

  const handleApplyMock = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      const randId = `SCH-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setApplicationId(randId);
    }, 1500);
  };

  return (
    <div className="glass-panel" style={{ padding: "2rem" }}>
      
      {/* Back Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }} className="no-print">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Details
        </button>
        <span className="badge badge-success" style={{ fontWeight: 600 }}>
          Eligible & Verified
        </span>
      </div>

      <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.25rem" }}>
        {labels.applicationGuide}
      </h2>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        Official guide for **{scheme.title[currentLang] || scheme.title.en}**
      </p>

      {applicationId ? (
        /* Success Screen */
        <div className="animate-fade-in-up" style={{ 
          textAlign: "center", 
          padding: "2.5rem", 
          background: "var(--success-glow)", 
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--success)",
          margin: "1.5rem 0"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--success)", marginBottom: "0.5rem" }}>
            Application Submitted Successfully!
          </h3>
          <p style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>
            Your simulated application has been logged on the sandbox state server.
          </p>
          <div style={{ 
            display: "inline-block", 
            padding: "8px 16px", 
            background: "var(--bg-secondary)", 
            borderRadius: "var(--radius-md)", 
            fontFamily: "monospace", 
            fontWeight: "bold",
            fontSize: "1.1rem",
            margin: "1rem 0",
            border: "1px solid var(--border-light)"
          }}>
            Application ID: {applicationId}
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            An SMS confirmation update and email notification have been sent to your profile contacts.
          </p>
          <button 
            className="btn btn-primary" 
            onClick={() => setApplicationId(null)}
            style={{ marginTop: "1.5rem" }}
          >
            Submit Another Application
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", flexWrap: "wrap" }}>
          
          {/* Left Column: Apply Checklist */}
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)" }}>
              📋 {labels.documentTracker}
            </h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {requiredDocs.map((docKey) => {
                const isProfileHas = checkProfileAvailability(docKey);
                const isUploaded = documentUploads[docKey];
                const ready = isProfileHas || isUploaded;

                return (
                  <div 
                    key={docKey}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      background: "var(--bg-tertiary)",
                      borderRadius: "var(--radius-md)",
                      border: `1px solid ${ready ? "rgba(16, 185, 129, 0.2)" : "var(--border-light)"}`
                    }}
                  >
                    <div style={{ flex: 1, paddingRight: "10px" }}>
                      <span style={{ fontSize: "0.9rem", fontWeight: 600, display: "block" }}>
                        {getDocName(docKey)}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: isProfileHas ? "var(--success)" : "var(--warning)" }}>
                        {isProfileHas ? "✓ Auto-verified from Profile" : "⚠️ Missing in Profile"}
                      </span>
                    </div>

                    <div>
                      {ready ? (
                        <span className="badge badge-success" style={{ fontSize: "0.7rem" }}>
                          {labels.completedStatus}
                        </span>
                      ) : (
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleUploadMock(docKey)}
                          style={{ padding: "4px 10px", fontSize: "0.75rem", borderRadius: "var(--radius-sm)" }}
                        >
                          📎 Upload Mock
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Apply Action trigger */}
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "10px" }} className="no-print">
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                {labels.howToApplyText}
              </p>
              
              <button
                className="btn btn-primary"
                onClick={handleApplyMock}
                disabled={isApplying}
                style={{ width: "100%", padding: "12px", fontSize: "1rem" }}
              >
                {isApplying ? "Submitting Application..." : labels.applyBtn}
              </button>

              {scheme.officialLink && (
                <a
                  href={scheme.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{ width: "100%", textAlign: "center", textDecoration: "none" }}
                >
                  🌐 Visit Official Government Portal ↗
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Steps to apply */}
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)" }}>
              🚶 {labels.stepsToApply}
            </h3>

            <ol style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "15px" }}>
              {steps.map((step, idx) => (
                <li 
                  key={idx}
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.5
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>Step {idx + 1}:</strong> {step}
                </li>
              ))}
            </ol>
          </div>

        </div>
      )}

    </div>
  );
}
