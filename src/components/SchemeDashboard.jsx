import React, { useState } from "react";

export default function SchemeDashboard({ 
  schemes, 
  onSelectScheme, 
  labels, 
  currentLang, 
  profile, 
  onStartWizard,
  onSelectLifecycle 
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showOnlyEligible, setShowOnlyEligible] = useState(true);

  // Filter schemes when profile is loaded
  const filteredSchemes = schemes.filter(scheme => {
    const title = (scheme.title[currentLang] || scheme.title.en || "").toLowerCase();
    const desc = (scheme.desc[currentLang] || scheme.desc.en || "").toLowerCase();
    const matchesSearch = title.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory;
    const matchesEligibility = !showOnlyEligible || scheme.eligible;
    return matchesSearch && matchesCategory && matchesEligibility;
  });

  // Preview search filter for landing page (Featured Schemes)
  const landingPreviewSchemes = schemes.filter(scheme => {
    if (!searchTerm) return true;
    const title = (scheme.title[currentLang] || scheme.title.en || "").toLowerCase();
    const desc = (scheme.desc[currentLang] || scheme.desc.en || "").toLowerCase();
    return title.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());
  }).slice(0, 4); // Limit to top 4 popular featured schemes on the landing page

  const categories = [
    { id: "all", label: labels.categories.all, icon: "🏛️" },
    { id: "newborn", label: labels.categories.newborn, icon: "👶" },
    { id: "education", label: labels.categories.education, icon: "🎓" },
    { id: "agriculture", label: labels.categories.agriculture, icon: "🌾" },
    { id: "seniors", label: labels.categories.seniors, icon: "🧓" },
    { id: "marriage", label: labels.categories.marriage, icon: "💍" },
    { id: "general", label: labels.categories.general, icon: "💼" }
  ];

  const lifecycles = [
    { id: "pregnancy", title: labels.pregnancySupport, icon: "🤰", preset: { gender: "Female", pregnancy: "Yes", age: "26" } },
    { id: "newborn", title: labels.newbornCare, icon: "👶", preset: { newborn: "Yes", age: "25" } },
    { id: "student", title: labels.studentScholarship, icon: "🎓", preset: { student: "Yes", educationLevel: "Undergraduate", age: "20" } },
    { id: "farmer", title: labels.farmerBenefits, icon: "🌾", preset: { farmer: "Yes", landArea: "2.5", irrigation: "Borewell", age: "42" } },
    { id: "seniors", title: labels.seniorPension, icon: "🧓", preset: { age: "65", seniorCitizen: "Yes", bplCard: "Yes", rationCardType: "AAY" } },
    { id: "marriage", title: labels.marriageGrant, icon: "💍", preset: { gender: "Female", marriage: "Yes", age: "21" } }
  ];

  const totalEligible = schemes.filter(s => s.eligible).length;

  // Render Landing Page if NO Profile is loaded
  if (!profile) {
    return (
      <div className="no-print" style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
        
        {/* Premium Hero Header */}
        <section className="glass-panel" style={{ 
          padding: "3.5rem 2rem", 
          textAlign: "center",
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(14, 165, 233, 0.05))",
          border: "1px solid rgba(99, 102, 241, 0.15)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          <span className="badge badge-primary" style={{ padding: "6px 12px", fontSize: "0.75rem", marginBottom: "1rem" }}>
            🤖 {labels.aiWelfarePortal}
          </span>
          
          <h1 style={{ 
            fontSize: "2.8rem", 
            fontWeight: 800, 
            lineHeight: 1.2, 
            maxWidth: "850px", 
            marginBottom: "1rem",
            fontFamily: "var(--font-display)"
          }}>
            {labels.discoverGovernmentSchemes} <span className="text-gradient">{labels.youQualifyFor}</span>
          </h1>
          
          <p style={{ 
            fontSize: "1.1rem", 
            color: "var(--text-secondary)", 
            maxWidth: "680px", 
            marginBottom: "2rem",
            lineHeight: 1.6
          }}>
            {labels.tagline}
          </p>

          {/* Centralized Search Preview on Home Page */}
          <div className="input-container" style={{ maxWidth: "540px", width: "100%", marginBottom: "1.5rem" }}>
            <input
              type="text"
              placeholder={labels.searchSchemesPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ padding: "0.9rem 1rem 0.9rem 2.8rem", fontSize: "1rem" }}
            />
            <span style={{ position: "absolute", left: "15px", fontSize: "1.2rem", color: "var(--text-muted)" }}>🔍</span>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={onStartWizard} style={{ padding: "0.85rem 2rem", fontSize: "1rem" }}>
              ✏5️ {labels.startEligibilityAnalyzer}
            </button>
            <a href="#how-it-works" className="btn btn-secondary" style={{ padding: "0.85rem 1.5rem" }}>
              📖 {labels.learnHowItWorks}
            </a>
          </div>
        </section>

        {/* Quick Lifecycle Selector */}
        <section style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            🔍 {labels.fastDiscoveryLifecycle}
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "2rem" }}>
            {labels.clickDemographicGroup}
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1.2rem"
          }}>
            {lifecycles.map((life) => (
              <div 
                key={life.id}
                onClick={() => onSelectLifecycle(life.preset)}
                className="glass-panel"
                style={{
                  padding: "1.5rem",
                  cursor: "pointer",
                  textAlign: "center",
                  border: "1px solid var(--border-light)",
                  transition: "all var(--transition-fast)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "var(--primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--border-light)";
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "8px" }}>{life.icon}</div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {life.title}
                </h3>
                <span style={{ fontSize: "0.7rem", color: "var(--primary)", fontWeight: 600, display: "block", marginTop: "5px" }}>
                  {labels.analyzePreset}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" style={{ 
          background: "var(--bg-secondary)", 
          borderRadius: "var(--radius-lg)", 
          padding: "2.5rem 2rem",
          border: "1px solid var(--border-light)"
        }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 700 }}>⚙️ {labels.howItWorks}</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              {labels.howItWorksDesc}
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2rem"
          }}>
            <div style={{ textAlign: "left" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--primary-glow)", color: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginBottom: "12px", fontSize: "1.1rem" }}>
                1
              </div>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "5px" }}>{labels.enterDetails}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {labels.enterDetailsDesc}
              </p>
            </div>

            <div style={{ textAlign: "left" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--success-glow)", color: "var(--success)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginBottom: "12px", fontSize: "1.1rem" }}>
                2
              </div>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "5px" }}>{labels.compatibilityEngine}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {labels.compatibilityEngineDesc}
              </p>
            </div>

            <div style={{ textAlign: "left" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--warning-glow)", color: "var(--warning)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginBottom: "12px", fontSize: "1.1rem" }}>
                3
              </div>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "5px" }}>{labels.geminiExplanationLabel}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {labels.geminiExplanationDesc}
              </p>
            </div>

            <div style={{ textAlign: "left" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--info-glow)", color: "var(--info)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginBottom: "12px", fontSize: "1.1rem" }}>
                4
              </div>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "5px" }}>{labels.checklistsLinks}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {labels.checklistsLinksDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Featured Schemes Preview */}
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "10px", marginBottom: "2rem" }}>
            <div>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 700 }}>🏢 {labels.featuredSchemes}</h2>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                {labels.featuredSchemesDesc}
              </p>
            </div>
            <button className="btn btn-primary" onClick={onStartWizard}>
              {labels.unlockAllSchemes}
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem"
          }}>
            {landingPreviewSchemes.map((scheme) => (
              <div 
                key={scheme.id}
                className="glass-panel"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid var(--border-light)",
                  opacity: 0.95
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                  <span className="badge badge-primary" style={{ fontSize: "0.6rem" }}>
                    {scheme.category.toUpperCase()}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: "bold" }}>
                    {labels.needsProfileCheck}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                  {scheme.title[currentLang] || scheme.title.en}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.5, flexGrow: 1, marginBottom: "1rem" }}>
                  {scheme.desc[currentLang] || scheme.desc.en}
                </p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "0.75rem", fontSize: "0.75rem" }}>
                  {scheme.officialLink && (
                    <a 
                      href={scheme.officialLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 600 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {labels.officialLink}
                    </a>
                  )}
                  <button className="btn btn-secondary" onClick={onStartWizard} style={{ padding: "4px 8px", fontSize: "0.7rem" }}>
                    {labels.checkCompatibility}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  }

  // Render Personalized Dashboard if Profile IS loaded
  return (
    <div className="no-print">
      {/* Stats Board */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        <div className="glass-panel" style={{ padding: "1.5rem", background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(14, 165, 233, 0.05))" }}>
          <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--primary)", lineHeight: 1 }}>
            {totalEligible}
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "5px", color: "var(--text-secondary)" }}>
            {labels.eligibleSchemesDiscovered}
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
            {labels.matchingDemographics}
          </p>
        </div>

        <div className="glass-panel" style={{ padding: "1.5rem" }}>
          <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--success)", lineHeight: 1 }}>
            ₹5L+
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "5px", color: "var(--text-secondary)" }}>
            {labels.maxPotentialHealth}
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
            {labels.underAyushman}
          </p>
        </div>

        <div className="glass-panel" style={{ padding: "1.5rem" }}>
          <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--warning)", lineHeight: 1 }}>
            ₹1.1L
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: "5px", color: "var(--text-secondary)" }}>
            {labels.maxCashBenefits}
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
            {labels.directCashIncentives}
          </p>
        </div>
      </div>

      {/* Filtering Header controls */}
      <div className="glass-panel" style={{ padding: "1.5rem", marginBottom: "2rem" }}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
          
          {/* Search bar */}
          <div className="form-group" style={{ flex: 1, minWidth: "280px", marginBottom: 0 }}>
            <div className="input-container">
              <input
                type="text"
                placeholder={labels.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ paddingLeft: "2.5rem" }}
              />
              <span style={{ position: "absolute", left: "12px", color: "var(--text-muted)" }}>🔍</span>
            </div>
          </div>

          {/* Show eligible toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.9rem", fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={showOnlyEligible}
                onChange={(e) => setShowOnlyEligible(e.target.checked)}
                style={{ width: "16px", height: "16px", accentColor: "var(--primary)" }}
              />
              <span>{labels.showOnlyEligible}</span>
            </label>
          </div>
        </div>

        {/* Category Carousel Filter */}
        <div style={{
          display: "flex",
          gap: "10px",
          overflowX: "auto",
          paddingBottom: "8px",
          scrollbarWidth: "thin"
        }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="btn"
              style={{
                background: selectedCategory === cat.id ? "var(--primary)" : "var(--bg-tertiary)",
                color: selectedCategory === cat.id ? "#ffffff" : "var(--text-primary)",
                border: "1px solid var(--border-light)",
                borderRadius: "var(--radius-full)",
                padding: "8px 16px",
                fontSize: "0.85rem",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="glass-panel" style={{ padding: "3rem", textAlign: "center", color: "var(--text-secondary)" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            {labels.noSchemesFound}
          </h3>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            {labels.clearSearchFilter}
          </p>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "1.5rem"
        }}>
          {filteredSchemes.map((scheme) => (
            <div 
              key={scheme.id} 
              className="glass-panel"
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "1.5rem",
                border: scheme.eligible 
                  ? "1px solid rgba(16, 185, 129, 0.25)" 
                  : "1px solid var(--border-light)",
                boxShadow: scheme.eligible 
                  ? "0 4px 20px rgba(16, 185, 129, 0.05)" 
                  : "var(--shadow-sm)"
              }}
            >
              {/* Card Header badge */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <span className={`badge badge-primary`} style={{ textTransform: "uppercase", fontSize: "0.65rem", padding: "3px 8px" }}>
                  {scheme.category}
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {scheme.eligible ? (
                    <span className="badge badge-success" style={{ padding: "3px 8px", fontSize: "0.65rem" }}>
                      🟢 {labels.eligible} ({scheme.score}%)
                    </span>
                  ) : (
                    <span className="badge badge-danger" style={{ padding: "3px 8px", fontSize: "0.65rem" }}>
                      🔴 {labels.notEligible}
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem", lineHeight: 1.3 }}>
                {scheme.title[currentLang] || scheme.title.en}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.5,
                flexGrow: 1,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden"
              }}>
                {scheme.desc[currentLang] || scheme.desc.en}
              </p>

              {/* Action Button */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "1rem" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 500 }}>
                  📂 {scheme.documentsNeeded.length} {labels.docsRequiredCount}
                </span>
                
                {!scheme.eligible && (
                  <button
                    onClick={() => onSelectScheme(scheme)}
                    className="btn btn-secondary"
                    style={{
                      padding: "0.5rem 1rem",
                      fontSize: "0.8rem",
                      borderRadius: "var(--radius-md)"
                    }}
                  >
                    {labels.checkRejectionBtn}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
