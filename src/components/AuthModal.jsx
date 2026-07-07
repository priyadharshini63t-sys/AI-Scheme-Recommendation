import React, { useState } from "react";

const DEMO_PROFILES = [
  {
    name: "Ravi Kumar",
    label: "Ravi Kumar (Tamil Nadu Student)",
    profile: {
      name: "Ravi Kumar",
      age: "23",
      gender: "Male",
      dob: "2002-08-12",
      state: "Tamil Nadu",
      district: "Tiruchirappalli",
      city: "Lalgudi",
      pincode: "621601",
      educationLevel: "BE",
      student: "Yes",
      collegeName: "ABC Engineering College",
      farmer: "No",
      govEmployee: "No",
      pvtEmployee: "Yes",
      selfEmployed: "No",
      unemployed: "No",
      annualIncome: "250000",
      familyMembers: "4",
      bplCard: "Yes",
      rationCardType: "PHH",
      disability: "No",
      widow: "No",
      seniorCitizen: "No",
      singleMother: "No",
      tribal: "No",
      pregnancy: "No",
      newborn: "No",
      marriage: "No",
      landArea: "0",
      irrigation: "None",
      aadhaarAvailable: "Yes",
      panAvailable: "Yes",
      incomeCertificateAvailable: "Yes",
      communityCertificateAvailable: "Yes",
      disabilityCertificateAvailable: "No"
    }
  },
  {
    name: "Saraswathi Devi",
    label: "Saraswathi Devi (Pregnant Mother, Andhra Pradesh)",
    profile: {
      name: "Saraswathi Devi",
      age: "26",
      gender: "Female",
      dob: "2000-02-14",
      state: "Andhra Pradesh",
      district: "Chittoor",
      city: "Madanapalle",
      pincode: "517325",
      educationLevel: "12th Standard",
      student: "No",
      collegeName: "",
      farmer: "No",
      govEmployee: "No",
      pvtEmployee: "No",
      selfEmployed: "No",
      unemployed: "Yes",
      annualIncome: "120000",
      familyMembers: "3",
      bplCard: "Yes",
      rationCardType: "AAY",
      disability: "No",
      widow: "No",
      seniorCitizen: "No",
      singleMother: "No",
      tribal: "Yes",
      pregnancy: "Yes",
      newborn: "No",
      marriage: "No",
      landArea: "0",
      irrigation: "None",
      aadhaarAvailable: "Yes",
      panAvailable: "No",
      incomeCertificateAvailable: "Yes",
      communityCertificateAvailable: "Yes",
      disabilityCertificateAvailable: "No"
    }
  },
  {
    name: "Hari Singh",
    label: "Hari Singh (Marginal Farmer, Punjab)",
    profile: {
      name: "Hari Singh",
      age: "45",
      gender: "Male",
      dob: "1981-05-20",
      state: "Punjab",
      district: "Amritsar",
      city: "Rayya",
      pincode: "143112",
      educationLevel: "10th Standard",
      student: "No",
      collegeName: "",
      farmer: "Yes",
      govEmployee: "No",
      pvtEmployee: "No",
      selfEmployed: "No",
      unemployed: "No",
      annualIncome: "180000",
      familyMembers: "5",
      bplCard: "No",
      rationCardType: "NPHH",
      disability: "No",
      widow: "No",
      seniorCitizen: "No",
      singleMother: "No",
      tribal: "No",
      pregnancy: "No",
      newborn: "No",
      marriage: "No",
      landArea: "2.5",
      irrigation: "Borewell",
      aadhaarAvailable: "Yes",
      panAvailable: "Yes",
      incomeCertificateAvailable: "Yes",
      communityCertificateAvailable: "No",
      disabilityCertificateAvailable: "No"
    }
  },
  {
    name: "Kundan Lal",
    label: "Kundan Lal (Senior Citizen, Bihar)",
    profile: {
      name: "Kundan Lal",
      age: "72",
      gender: "Male",
      dob: "1954-10-10",
      state: "Bihar",
      district: "Patna",
      city: "Khagaul",
      pincode: "801105",
      educationLevel: "Primary School",
      student: "No",
      collegeName: "",
      farmer: "No",
      govEmployee: "No",
      pvtEmployee: "No",
      selfEmployed: "No",
      unemployed: "Yes",
      annualIncome: "45000",
      familyMembers: "2",
      bplCard: "Yes",
      rationCardType: "AAY",
      disability: "No",
      widow: "No",
      seniorCitizen: "Yes",
      singleMother: "No",
      tribal: "No",
      pregnancy: "No",
      newborn: "No",
      marriage: "No",
      landArea: "0",
      irrigation: "None",
      aadhaarAvailable: "Yes",
      panAvailable: "No",
      incomeCertificateAvailable: "Yes",
      communityCertificateAvailable: "No",
      disabilityCertificateAvailable: "No"
    }
  }
];

export default function AuthModal({ onClose, onLoginSuccess, labels }) {
  const [activeTab, setActiveTab] = useState("demo"); // demo | login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "login") {
      if (!email || !password) {
        setError("Please enter your credentials.");
        return;
      }
      // Simulate login
      onLoginSuccess({
        name: email.split("@")[0].toUpperCase(),
        email: email,
        isNew: false
      });
    } else {
      if (!name || !email || !password) {
        setError("Please fill out all fields.");
        return;
      }
      // Simulate registration
      onLoginSuccess({
        name: name,
        email: email,
        isNew: true
      });
    }
    onClose();
  };

  const handleSelectDemo = (demo) => {
    onLoginSuccess({
      name: demo.name,
      email: `${demo.name.toLowerCase().replace(" ", "")}@govscheme.gov.in`,
      isNew: false,
      preloadedProfile: demo.profile
    });
    onClose();
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.6)",
      backdropFilter: "blur(4px)",
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem"
    }} className="no-print">
      <div className="glass-panel animate-fade-in-up" style={{
        maxWidth: "480px",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "var(--bg-secondary)",
        border: "1px solid var(--border-light)"
      }}>
        {/* Header */}
        <div style={{ padding: "1.5rem 1.5rem 1rem", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
            {activeTab === "demo" ? "Select Demo Profile" : activeTab === "login" ? labels.login : labels.register}
          </h2>
          <button 
            onClick={onClose}
            style={{ background: "none", border: "none", fontSize: "1.5rem", color: "var(--text-muted)", cursor: "pointer" }}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--border-light)" }}>
          <button 
            style={{
              flex: 1,
              padding: "10px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "demo" ? "2px solid var(--primary)" : "none",
              color: activeTab === "demo" ? "var(--primary)" : "var(--text-secondary)",
              fontWeight: 600,
              fontSize: "0.85rem",
              cursor: "pointer"
            }}
            onClick={() => { setActiveTab("demo"); setError(""); }}
          >
            📋 Demo Profiles
          </button>
          <button 
            style={{
              flex: 1,
              padding: "10px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "login" ? "2px solid var(--primary)" : "none",
              color: activeTab === "login" ? "var(--primary)" : "var(--text-secondary)",
              fontWeight: 600,
              fontSize: "0.85rem",
              cursor: "pointer"
            }}
            onClick={() => { setActiveTab("login"); setError(""); }}
          >
            {labels.login}
          </button>
          <button 
            style={{
              flex: 1,
              padding: "10px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "register" ? "2px solid var(--primary)" : "none",
              color: activeTab === "register" ? "var(--primary)" : "var(--text-secondary)",
              fontWeight: 600,
              fontSize: "0.85rem",
              cursor: "pointer"
            }}
            onClick={() => { setActiveTab("register"); setError(""); }}
          >
            {labels.register}
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "1.5rem" }}>
          {error && (
            <div style={{
              backgroundColor: "var(--danger-glow)",
              color: "var(--danger)",
              padding: "10px",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.85rem",
              marginBottom: "1rem",
              fontWeight: 500,
              border: "1px solid rgba(239, 68, 68, 0.2)"
            }}>
              ⚠️ {error}
            </div>
          )}

          {activeTab === "demo" && (
            <div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
                Select a profile representing different citizen demographics (Student, Pregnant Mother, Farmer, Senior Citizen) to immediately test the AI eligibility system.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {DEMO_PROFILES.map((demo, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectDemo(demo)}
                    className="btn btn-secondary"
                    style={{
                      textAlign: "left",
                      justifyContent: "flex-start",
                      padding: "12px 15px",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      display: "flex",
                      gap: "10px"
                    }}
                  >
                    <span>👤</span>
                    <span>{demo.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(activeTab === "login" || activeTab === "register") && (
            <form onSubmit={handleAuthSubmit}>
              {activeTab === "register" && (
                <div className="form-group">
                  <label className="form-label">{labels.name}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                    placeholder="e.g. Ravi Kumar"
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  placeholder="e.g. citizen@govscheme.gov.in"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "1rem", padding: "12px" }}
              >
                {activeTab === "login" ? labels.login : labels.register}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
