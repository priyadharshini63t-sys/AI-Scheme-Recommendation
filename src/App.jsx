import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import ProfileForm from "./components/ProfileForm";
import SchemeDashboard from "./components/SchemeDashboard";
import SchemeDetailsCard from "./components/SchemeDetailsCard";
import ReportView from "./components/ReportView";

import { translations } from "./data/translations";
import { schemesData } from "./data/schemesData";
import { evaluateEligibility } from "./utils/eligibilityEngine";

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [currentLang, setCurrentLang] = useState("en");
  const [theme, setTheme] = useState("dark");
  const [activeView, setActiveView] = useState("dashboard"); // dashboard | wizard | details | report
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Initialize theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const handleLoginSuccess = (loginData) => {
    setUser({
      name: loginData.name,
      email: loginData.email
    });
    if (loginData.preloadedProfile) {
      setProfile(loginData.preloadedProfile);
      setActiveView("dashboard");
    } else if (loginData.isNew) {
      // Direct new user to form wizard
      setActiveView("wizard");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setProfile(null);
    setSelectedScheme(null);
    setActiveView("dashboard");
  };

  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    setActiveView("dashboard");
  };

  const handleSelectLifecyclePreset = (presetProfile) => {
    // Generate standard defaults merged with preset
    const mergedProfile = {
      name: "Demographic Preset",
      age: "25",
      gender: "Female",
      dob: "2001-05-15",
      state: "Tamil Nadu",
      district: "Chennai",
      city: "Mylapore",
      pincode: "600004",
      educationLevel: "Primary School",
      student: "No",
      collegeName: "",
      farmer: "No",
      govEmployee: "No",
      pvtEmployee: "No",
      selfEmployed: "No",
      unemployed: "Yes",
      annualIncome: "150000",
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
      disabilityCertificateAvailable: "No",
      ...presetProfile
    };

    // Auto evaluate senior status
    if (presetProfile.age) {
      const ageNum = parseInt(presetProfile.age) || 0;
      mergedProfile.seniorCitizen = ageNum >= 60 ? "Yes" : "No";
    }

    setProfile(mergedProfile);
    setActiveView("wizard");
  };

  // Run eligibility checks on current profile details
  const evaluatedSchemes = profile 
    ? evaluateEligibility(profile, schemesData)
    : schemesData; // Default raw schemes data on landing page preview

  const labels = translations[currentLang] || translations.en;

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Background gradients */}
      <div className="app-bg" />

      {/* Navigation bar */}
      <Navbar 
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        user={user}
        onAuthClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        labels={labels}
      />

      <main className="container" style={{ padding: "2rem 1.5rem", flex: 1 }}>
        
        {/* Banner Alert for Profiles */}
        {activeView === "dashboard" && (
          <div className="glass-panel no-print" style={{ 
            padding: "1.5rem", 
            marginBottom: "2rem",
            background: profile 
              ? "linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(99, 102, 241, 0.05))" 
              : "linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(14, 165, 233, 0.05))",
            border: profile 
              ? "1px solid rgba(16, 185, 129, 0.2)" 
              : "1px solid rgba(99, 102, 241, 0.2)"
          }}>
            {!profile ? (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                    {labels.eligibilityAnalyzerBannerTitle}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    {labels.tagline} {labels.analyzerBannerText}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn btn-secondary" onClick={() => setShowAuthModal(true)}>
                    👤 {labels.demoProfiles}
                  </button>
                  <button className="btn btn-primary" onClick={() => setActiveView("wizard")}>
                    ✏️ {labels.fillProfileForm}
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                    ✅ {labels.citizenProfileLoaded} {profile.name}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    {labels.showingEligibleSchemesMatching} ({labels.age}: {profile.age}, {labels.stateLabel}: {profile.state}, {labels.student}: {profile.student === "Yes" ? labels.yes : labels.no}, {labels.farmer}: {profile.farmer === "Yes" ? labels.yes : labels.no}).
                  </p>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn btn-secondary" onClick={() => setActiveView("wizard")}>
                    ✏️ {labels.editProfileInfo}
                  </button>
                  <button className="btn btn-primary" onClick={() => setActiveView("report")}>
                    📄 {labels.savePdfReport}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* View Switch Router */}
        {activeView === "wizard" && (
          <div className="animate-fade-in-up">
            <button 
              className="btn btn-secondary no-print" 
              onClick={() => setActiveView("dashboard")}
              style={{ marginBottom: "1rem" }}
            >
              {labels.cancelBack}
            </button>
            <ProfileForm 
              initialProfile={profile || {}}
              onSave={handleSaveProfile}
              labels={labels}
              currentLang={currentLang}
            />
          </div>
        )}

        {activeView === "dashboard" && (
          <SchemeDashboard 
            schemes={evaluatedSchemes}
            profile={profile}
            onSelectScheme={(scheme) => {
              setSelectedScheme(scheme);
              setActiveView("details");
            }}
            onStartWizard={() => setActiveView("wizard")}
            onSelectLifecycle={handleSelectLifecyclePreset}
            labels={labels}
            currentLang={currentLang}
          />
        )}

        {activeView === "details" && selectedScheme && (
          <SchemeDetailsCard 
            scheme={selectedScheme}
            profile={profile || {}}
            onBack={() => setActiveView("dashboard")}
            onNavigateToReport={() => setActiveView("report")}
            labels={labels}
            currentLang={currentLang}
          />
        )}

        {activeView === "report" && (
          <ReportView 
            profile={profile || {}}
            schemes={evaluatedSchemes}
            labels={labels}
            currentLang={currentLang}
            onBack={() => setActiveView("dashboard")}
          />
        )}

      </main>

      {/* Global Footer Section */}
      <footer className="no-print" style={{ 
        background: "var(--bg-glass)",
        borderTop: "1px solid var(--border-glass)",
        backdropFilter: "blur(12px)",
        padding: "3rem 0 2rem",
        marginTop: "4rem"
      }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          {/* Col 1: Brand & Tagline */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
              <div style={{
                background: "linear-gradient(135deg, #6366f1, #0ea5e9)",
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "0.95rem"
              }}>G</div>
              <h4 style={{ fontSize: "1.1rem", fontWeight: 800 }}>GovScheme AI</h4>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              Helping every citizen discover the government welfare benefits they are eligible for. Seamlessly matching life-stages (newborn, marriage, pregnancy, aged) with modern accessibility checks.
            </p>
          </div>

          {/* Col 2: Official Links */}
          <div>
            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {labels.officialPortals}
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "8px", listStyle: "none" }}>
              <li>
                <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textDecoration: "none" }}>
                  🌐 National Scholarship Portal ↗
                </a>
              </li>
              <li>
                <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textDecoration: "none" }}>
                  🌾 PM-KISAN Farmer Portal ↗
                </a>
              </li>
              <li>
                <a href="https://pmjay.gov.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textDecoration: "none" }}>
                  🏥 Ayushman Bharat PM-JAY ↗
                </a>
              </li>
              <li>
                <a href="https://nsap.nic.in" target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.85rem", color: "var(--text-secondary)", textDecoration: "none" }}>
                  👴 National Social Pension Scheme ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal Disclaimer */}
          <div>
            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "1rem", color: "var(--warning)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {labels.importantDisclaimer}
            </h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {labels.disclaimerText}
            </p>
          </div>
        </div>

        {/* Copyright info */}
        <div className="container" style={{ borderTop: "1px solid var(--border-light)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          <span>© {new Date().getFullYear()} GovScheme AI. {labels.allRightsReserved}</span>
          <span>{labels.verifiedCitizenSandbox}</span>
        </div>
      </footer>

      {/* Auth Demo profiles Modal */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
          labels={labels}
        />
      )}
    </div>
  );
}
