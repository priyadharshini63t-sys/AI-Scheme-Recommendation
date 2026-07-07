import React from "react";

export default function ReportView({ profile, schemes, labels, currentLang, onBack }) {
  const eligibleSchemes = schemes.filter(s => s.eligible);
  const generationTime = new Date().toLocaleString();

  const handlePrint = () => {
    window.print();
  };

  const localTexts = {
    generatedOn: currentLang === "ta" ? "உருவாக்கப்பட்ட தேதி:" :
                 currentLang === "hi" ? "जनरेट किया गया:" :
                 currentLang === "te" ? "రూపొందించబడిన తేదీ:" :
                 currentLang === "es" ? "Generado el:" :
                 "Generated on:",
    noneDeclared: currentLang === "ta" ? "எதுவும் இல்லை" :
                  currentLang === "hi" ? "कोई नहीं" :
                  currentLang === "te" ? "ఏమీ లేదు" :
                  currentLang === "es" ? "Ninguno" :
                  "None declared",
    digitalVerificationStamp: currentLang === "ta" ? "டிஜிட்டல் சரிபார்ப்பு முத்திரை ID:" :
                              currentLang === "hi" ? "डिजिटल सत्यापन स्टाम्प आईडी:" :
                              currentLang === "te" ? "డిజిటల్ వెరిఫికేషన్ స్టాంప్ ID:" :
                              currentLang === "es" ? "ID de sello de verificación digital:" :
                              "Digital Verification Stamp ID:",
    verificationDesk: currentLang === "ta" ? "GovScheme AI சரிபார்ப்பு பிரிவு" :
                      currentLang === "hi" ? "GovScheme AI सत्यापन डेस्क" :
                      currentLang === "te" ? "GovScheme AI వెరిఫికేషన్ డెస్క్" :
                      currentLang === "es" ? "Mesa de verificación de GovScheme AI" :
                      "GovScheme AI Verification Desk",
    nonStudent: currentLang === "ta" ? "மாணவர் அல்லாதவர்" :
                currentLang === "hi" ? "गैर-छात्र" :
                currentLang === "te" ? "విద్యార్థి కానివారు" :
                currentLang === "es" ? "No estudiante" :
                "Non-student",
    nonFarmer: currentLang === "ta" ? "விவசாயி அல்லாதவர்" :
               currentLang === "hi" ? "गैर-किसान" :
               currentLang === "te" ? "రైతు కానివారు" :
               currentLang === "es" ? "No agricultor" :
               "Non-farmer",
    acres: currentLang === "ta" ? "ஏக்கர்" :
           currentLang === "hi" ? "एकड़" :
           currentLang === "te" ? "ఎకరాలు" :
           currentLang === "es" ? "Acres" :
           "Acres"
  };

  const getDocName = (docKey) => {
    const maps = {
      aadhaar: (labels.aadhaar || "Aadhaar Card").replace("?", ""),
      pan: (labels.pan || "PAN Card").replace("?", ""),
      incomeCert: (labels.incomeCert || "Income Certificate").replace("?", ""),
      communityCert: (labels.communityCert || "Community Certificate").replace("?", ""),
      disabilityCert: (labels.disabilityCert || "Disability Certificate").replace("?", ""),
      landDocs: currentLang === "ta" ? "நில உரிமை சான்றிதழ் (பட்டா/சிட்டா)" :
                currentLang === "hi" ? "भूमि स्वामित्व प्रमाण पत्र (पट्ठा/चित्ता)" :
                currentLang === "te" ? "భూమి యాజమాన్య పత్రం (పట్టా/చిట్టా)" :
                currentLang === "es" ? "Certificado de propiedad de la tierra" :
                "Land Ownership Certificate (Patta/Chitta)",
      pregnancyCert: currentLang === "ta" ? "தாய் சேய் நல அட்டை (MCP)" :
                     currentLang === "hi" ? "मातृ एवं बाल संरक्षण कार्ड (MCP)" :
                     currentLang === "te" ? "తల్లి మరియు పిల్లల రక్షణ కార్డు (MCP)" :
                     currentLang === "es" ? "Tarjeta de protección materna (MCP)" :
                     "Maternal Protection Health Card (MCP)",
      newbornCert: currentLang === "ta" ? "குழந்தையின் பிறப்பு சான்றிதழ்" :
                   currentLang === "hi" ? "बच्चे का जन्म प्रमाण पत्र" :
                   currentLang === "te" ? "జనన ధృవీకరణ పత్రం" :
                   currentLang === "es" ? "Certificado de nacimiento" :
                   "Birth Certificate of Child"
    };
    return maps[docKey] || docKey.toUpperCase();
  };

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

  return (
    <div>
      {/* Action Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }} className="no-print">
        <button className="btn btn-secondary" onClick={onBack}>
          ← {labels.backToDashboard}
        </button>
        <button className="btn btn-primary" onClick={handlePrint} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          🖨️ {labels.downloadReport}
        </button>
      </div>

      {/* Printable Report Page */}
      <div className="glass-panel" style={{ padding: "2.5rem", backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-light)" }}>
        
        {/* Report Header */}
        <div style={{ textAlign: "center", borderBottom: "2px solid var(--primary)", paddingBottom: "1.5rem", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            {labels.reportHeader}
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "5px" }}>
            {labels.reportFooter}
          </p>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginTop: "2px" }}>
            {localTexts.generatedOn} {generationTime} | Reference token: GOV-REF-{Math.floor(100000 + Math.random() * 900000)}
          </span>
        </div>

        {/* Citizen Information Profile Table */}
        <div style={{ marginBottom: "2.5rem" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, borderBottom: "1px solid var(--border-light)", paddingBottom: "5px", marginBottom: "1rem" }}>
            👤 {labels.profileWizard.toUpperCase()}
          </h3>
          
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
            <tbody>
              {/* Section Header: Personal & Address Information */}
              <tr style={{ background: "rgba(99, 102, 241, 0.05)" }}>
                <td colSpan="4" style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--primary)", borderBottom: "2px solid var(--primary)" }}>
                  1. {currentLang === "ta" ? "தனிப்பட்ட மற்றும் முகவரி விவரங்கள்" :
                      currentLang === "hi" ? "व्यक्तिगत और पता विवरण" :
                      currentLang === "te" ? "వ్యక్తిగత మరియు చిరునామా వివరాలు" :
                      currentLang === "es" ? "Datos Personales y de Dirección" :
                      "Personal & Location Details"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", width: "25%", color: "var(--text-secondary)" }}>{(labels.name || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)", width: "25%" }}>{profile.name || "N/A"}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", width: "25%", color: "var(--text-secondary)" }}>{(labels.dob || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)", width: "25%" }}>{profile.dob || "N/A"}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.age || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.age ? `${profile.age} Yrs` : "N/A"}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.gender || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>
                  {profile.gender === "Female" ? labels.female : profile.gender === "Male" ? labels.male : profile.gender === "Other" ? labels.other : "N/A"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.stateLabel || "").replace("?", "")} / {(labels.districtLabel || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.state || "N/A"} / {profile.district || "N/A"}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.cityLabel || "").replace("?", "")} / {(labels.pincodeLabel || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.city || "N/A"} / {profile.pincode || "N/A"}</td>
              </tr>

              {/* Section Header: Education & Employment */}
              <tr style={{ background: "rgba(99, 102, 241, 0.05)" }}>
                <td colSpan="4" style={{ padding: "12px 10px 8px", fontWeight: "bold", color: "var(--primary)", borderBottom: "2px solid var(--primary)" }}>
                  2. {currentLang === "ta" ? "கல்வி மற்றும் வேலைவாய்ப்பு" :
                      currentLang === "hi" ? "शिक्षा और रोजगार" :
                      currentLang === "te" ? "విద్య మరియు ఉపాధి" :
                      currentLang === "es" ? "Educación y Empleo" :
                      "Education & Employment"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.student || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.student === "Yes" ? labels.yes : labels.no}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.educationLevel || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>
                  {profile.student === "Yes" ? (profile.educationLevel || "N/A") : "N/A"} 
                  {profile.student === "Yes" && profile.collegeName ? ` (${profile.collegeName})` : ""}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.farmer || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.farmer === "Yes" ? labels.yes : labels.no}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.landArea || "").replace("?", "")} / {(labels.irrigation || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>
                  {profile.farmer === "Yes" ? `${profile.landArea || 0} ${localTexts.acres} (${profile.irrigation || "None"})` : "N/A"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>
                  {currentLang === "ta" ? "வேலைவாய்ப்பு நிலை" :
                   currentLang === "hi" ? "रोजगार की स्थिति" :
                   currentLang === "te" ? "ఉపాధి స్థితి" :
                   currentLang === "es" ? "Estado de Empleo" :
                   "Employment Status"}
                </td>
                <td colSpan="3" style={{ padding: "8px 10px", color: "var(--text-primary)" }}>
                  {[
                    profile.govEmployee === "Yes" ? (labels.govEmployee || "").replace("?", "") : null,
                    profile.pvtEmployee === "Yes" ? (labels.pvtEmployee || "").replace("?", "") : null,
                    profile.selfEmployed === "Yes" ? (labels.selfEmployed || "").replace("?", "") : null,
                    profile.unemployed === "Yes" ? (labels.unemployed || "").replace("?", "") : null
                  ].filter(Boolean).join(", ") || "N/A"}
                </td>
              </tr>

              {/* Section Header: Socio-Economic Profile & Special Categories */}
              <tr style={{ background: "rgba(99, 102, 241, 0.05)" }}>
                <td colSpan="4" style={{ padding: "12px 10px 8px", fontWeight: "bold", color: "var(--primary)", borderBottom: "2px solid var(--primary)" }}>
                  3. {currentLang === "ta" ? "சமூக-பொருளாதார மற்றும் சிறப்பு பிரிவுகள்" :
                      currentLang === "hi" ? "सामाजिक-आर्थिक और विशेष श्रेणियां" :
                      currentLang === "te" ? "సామాజిక-ఆర్థిక మరియు ప్రత్యేక విభాగాలు" :
                      currentLang === "es" ? "Perfil Socioeconómico y Categorías Especiales" :
                      "Socio-Economic & Special Categories"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.annualIncome || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>₹{parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.familyMembers || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.familyMembers || "N/A"}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.bplCard || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.bplCard === "Yes" ? labels.yes : labels.no}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.rationCardType || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.rationCardType || "None"}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.specialCat || "").replace("?", "")}</td>
                <td colSpan="3" style={{ padding: "8px 10px", color: "var(--text-primary)" }}>
                  {[
                    profile.pregnancy === "Yes" ? `🤰 ${(labels.pregnancy || "").replace("?", "")}` : null,
                    profile.newborn === "Yes" ? `👶 ${(labels.newborn || "").replace("?", "")}` : null,
                    profile.marriage === "Yes" ? `💍 ${(labels.marriage || "").replace("?", "")}` : null,
                    profile.disability === "Yes" ? `♿ ${(labels.disability || "").replace("?", "")}` : null,
                    profile.seniorCitizen === "Yes" ? `🧓 ${(labels.seniorCitizen || "").replace("?", "")}` : null,
                    profile.widow === "Yes" ? `👩 ${(labels.widow || "").replace("?", "")}` : null,
                    profile.singleMother === "Yes" ? `👩‍👦 ${(labels.singleMother || "").replace("?", "")}` : null,
                    profile.tribal === "Yes" ? `🏕️ ${(labels.tribal || "").replace("?", "")}` : null
                  ].filter(Boolean).join(", ") || localTexts.noneDeclared}
                </td>
              </tr>

              {/* Section Header: Available Identity & Certification Documents */}
              <tr style={{ background: "rgba(99, 102, 241, 0.05)" }}>
                <td colSpan="4" style={{ padding: "12px 10px 8px", fontWeight: "bold", color: "var(--primary)", borderBottom: "2px solid var(--primary)" }}>
                  4. {currentLang === "ta" ? "கிடைக்கக்கூடிய ஆவணங்கள்" :
                      currentLang === "hi" ? "उपलब्ध दस्तावेज़" :
                      currentLang === "te" ? "అందుబాటులో ఉన్న పత్రాలు" :
                      currentLang === "es" ? "Documentos Disponibles" :
                      "Available Verification Documents"}
                </td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.aadhaar || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.aadhaarAvailable === "Yes" ? labels.yes : labels.no}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.pan || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.panAvailable === "Yes" ? labels.yes : labels.no}</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.incomeCert || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.incomeCertificateAvailable === "Yes" ? labels.yes : labels.no}</td>
                <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.communityCert || "").replace("?", "")}</td>
                <td style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.communityCertificateAvailable === "Yes" ? labels.yes : labels.no}</td>
              </tr>
              {profile.disability === "Yes" && (
                <tr style={{ borderBottom: "1px solid var(--border-light)" }}>
                  <td style={{ padding: "8px 10px", fontWeight: "bold", color: "var(--text-secondary)" }}>{(labels.disabilityCert || "").replace("?", "")}</td>
                  <td colSpan="3" style={{ padding: "8px 10px", color: "var(--text-primary)" }}>{profile.disabilityCertificateAvailable === "Yes" ? labels.yes : labels.no}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Recommended Schemes List */}
        <div>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, borderBottom: "1px solid var(--border-light)", paddingBottom: "5px", marginBottom: "1.2rem" }}>
            🎉 {labels.recommendedSchemes.toUpperCase()} ({eligibleSchemes.length} FOUND)
          </h3>

          {eligibleSchemes.length === 0 ? (
            <p style={{ color: "var(--text-muted)", fontStyle: "italic" }}>
              {labels.noSchemesFound}
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
              {eligibleSchemes.map((scheme, index) => (
                <div 
                  key={scheme.id}
                  style={{
                    padding: "20px",
                    background: "var(--bg-tertiary)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--border-light)",
                    pageBreakInside: "avoid"
                  }}
                >
                  {/* Scheme Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", borderBottom: "1px dashed var(--border-light)", paddingBottom: "10px" }}>
                    <div>
                      <h4 style={{ fontSize: "1.1rem", fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                        {index + 1}. {scheme.title[currentLang] || scheme.title.en}
                      </h4>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 600 }}>
                        Category: {scheme.category}
                      </span>
                    </div>
                    <span style={{ fontSize: "0.9rem", fontWeight: "bold", color: "var(--success)", background: "rgba(16, 185, 129, 0.1)", padding: "4px 8px", borderRadius: "4px" }}>
                      {labels.eligibilityScore}: {scheme.score}%
                    </span>
                  </div>

                  {/* Scheme Description */}
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "15px" }}>
                    {scheme.desc[currentLang] || scheme.desc.en}
                  </p>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "10px" }}>
                    {/* Left details: Links and Documents */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {/* Official Website Link */}
                      {scheme.officialLink && (
                        <div>
                          <strong style={{ fontSize: "0.85rem", color: "var(--text-primary)", display: "block", marginBottom: "3px" }}>
                            🌐 {currentLang === "ta" ? "அதிகாரப்பூர்வ இணையதளம்:" :
                                currentLang === "hi" ? "आधिकारिक वेबसाइट:" :
                                currentLang === "te" ? "అధికారిక వెబ్‌సైట్:" :
                                currentLang === "es" ? "Sitio web oficial:" :
                                "Official Website Link:"}
                          </strong>
                          <a 
                            href={scheme.officialLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            style={{ fontSize: "0.85rem", color: "var(--primary)", textDecoration: "none", wordBreak: "break-all", fontWeight: 600 }}
                          >
                            {scheme.officialLink}
                          </a>
                        </div>
                      )}

                      {/* Required Documents */}
                      <div>
                        <strong style={{ fontSize: "0.85rem", color: "var(--text-primary)", display: "block", marginBottom: "5px" }}>
                          📋 {labels.documentsRequired}:
                        </strong>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {scheme.documentsNeeded.map((docKey) => {
                            const hasDoc = checkProfileAvailability(docKey);
                            return (
                              <span 
                                key={docKey}
                                style={{ 
                                  fontSize: "0.75rem", 
                                  padding: "4px 8px", 
                                  borderRadius: "4px", 
                                  background: hasDoc ? "rgba(16, 185, 129, 0.08)" : "rgba(245, 158, 11, 0.08)",
                                  color: hasDoc ? "var(--success)" : "var(--warning)",
                                  border: `1px solid ${hasDoc ? "rgba(16, 185, 129, 0.2)" : "rgba(245, 158, 11, 0.2)"}`,
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px"
                                }}
                              >
                                {hasDoc ? "✓" : "⚠️"} {getDocName(docKey)}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right details: How to Apply Steps */}
                    <div>
                      <strong style={{ fontSize: "0.85rem", color: "var(--text-primary)", display: "block", marginBottom: "8px" }}>
                        🚶 {labels.stepsToApply}:
                      </strong>
                      <ol style={{ paddingLeft: "1.2rem", margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
                        {(scheme.steps[currentLang] || scheme.steps.en || []).map((step, idx) => (
                          <li 
                            key={idx} 
                            style={{ 
                              fontSize: "0.8rem", 
                              color: "var(--text-secondary)", 
                              lineHeight: 1.4 
                            }}
                          >
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Signature */}
        <div style={{ marginTop: "4rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-light)", paddingTop: "1rem" }} className="print-only">
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {localTexts.digitalVerificationStamp} {Math.floor(10000000 + Math.random() * 90000000)}
          </span>
          <span style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--primary)" }}>
            {localTexts.verificationDesk}
          </span>
        </div>

      </div>
    </div>
  );
}
