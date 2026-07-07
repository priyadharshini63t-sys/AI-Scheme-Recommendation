import React, { useState, useEffect } from "react";
import { generateGeminiExplanation } from "../utils/geminiExplainer";

export default function SchemeDetailsCard({ 
  scheme, 
  profile, 
  onBack, 
  onNavigateToReport, 
  labels, 
  currentLang 
}) {
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  const [documentUploads, setDocumentUploads] = useState({});
  const [isApplying, setIsApplying] = useState(false);
  const [applicationId, setApplicationId] = useState(null);

  // Compile the Gemini AI explanation when the component loads
  useEffect(() => {
    if (profile && scheme) {
      const explanation = generateGeminiExplanation(profile, scheme, currentLang);
      setAiExplanation(explanation);
    }
  }, [profile, scheme, currentLang]);

  // Voice narration handler
  const handleToggleSpeech = () => {
    if (!("speechSynthesis" in window)) {
      const speechNotSupportedMsgs = {
        en: "Text-to-speech is not supported in this browser.",
        hi: "इस ब्राउज़र में टेक्स्ट-टू-स्पीच समर्थित नहीं है।",
        ta: "இந்த உலாவியில் உரை-க்கு-பேச்சு ஆதரிக்கப்படவில்லை.",
        te: "ఈ బ్రౌజర్‌లో టెక్స్ట్-టు-స్పీచ్ సపోర్ట్ చేయబడదు.",
        es: "La conversión de texto a voz no es compatible con este navegador."
      };
      alert(speechNotSupportedMsgs[currentLang] || speechNotSupportedMsgs.en);
      return;
    }

    if (isPlayingSpeech) {
      window.speechSynthesis.cancel();
      setIsPlayingSpeech(false);
      return;
    }

    // Compose readout script
    const titleText = scheme.title[currentLang] || scheme.title.en;
    const descText = scheme.desc[currentLang] || scheme.desc.en;
    
    let eligibilityText = "";
    if (scheme.eligible !== undefined) {
      if (currentLang === "ta") {
        eligibilityText = scheme.eligible 
          ? `நீங்கள் தகுதியுடையவர். பொருத்தம் ${scheme.score} விழுக்காடு ஆகும்.`
          : "நீங்கள் இத்திட்டத்திற்கு தற்போது தகுதியற்றவர்.";
      } else if (currentLang === "hi") {
        eligibilityText = scheme.eligible
          ? `आप पात्र हैं। आपका पात्रता स्कोर ${scheme.score} प्रतिशत है।`
          : "आप वर्तमान में इस योजना के लिए पात्र नहीं हैं।";
      } else if (currentLang === "te") {
        eligibilityText = scheme.eligible
          ? `మీరు ఈ పథకానికి అర్హులు. మీ అర్హత స్కోరు ${scheme.score} శాతం.`
          : "మీరు ప్రస్తుతం ఈ పథకానికి అనర్హులు.";
      } else if (currentLang === "es") {
        eligibilityText = scheme.eligible
          ? `Usted es elegible con una puntuación del ${scheme.score} por ciento.`
          : "Usted no cumple con los criterios de elegibilidad actualmente.";
      } else {
        eligibilityText = scheme.eligible 
          ? `You are eligible with a match score of ${scheme.score} percent.`
          : "You do not meet the eligibility criteria currently.";
      }
    }
      
    const readScript = `${titleText}. ${descText}. ${eligibilityText}`;

    const utterance = new SpeechSynthesisUtterance(readScript);
    
    // Choose appropriate voice language
    let voiceLang = "en-US";
    if (currentLang === "hi") voiceLang = "hi-IN";
    if (currentLang === "ta") voiceLang = "ta-IN";
    if (currentLang === "te") voiceLang = "te-IN";
    if (currentLang === "es") voiceLang = "es-ES";
    utterance.lang = voiceLang;

    utterance.onend = () => {
      setIsPlayingSpeech(false);
    };

    utterance.onerror = () => {
      setIsPlayingSpeech(false);
    };

    setIsPlayingSpeech(true);
    window.speechSynthesis.cancel(); // Reset
    window.speechSynthesis.speak(utterance);
  };

  // Stop reading if component unmounts
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Document labels mapper in localized language
  const getDocName = (docKey) => {
    const maps = {
      aadhaar: labels.aadhaar || "Aadhaar Card",
      pan: labels.pan || "PAN Card",
      incomeCert: labels.incomeCert || "Income Certificate",
      communityCert: labels.communityCert || "Community Certificate",
      disabilityCert: labels.disabilityCert || "Disability Certificate",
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
    }, 1200);
  };

  // Simple custom Markdown parser
  const renderMarkdownHTML = (markdownText) => {
    if (!markdownText) return "";
    let html = markdownText;

    // Headers ###
    html = html.replace(/^### (.*$)/gim, "<h4 style='font-size:1.15rem; font-weight:700; color:var(--primary); margin: 1rem 0 0.5rem;'>$1</h4>");
    
    // Bold **text**
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong style='color:var(--text-primary); font-weight:600;'>$1</strong>");

    // Alerts: > [!IMPORTANT]
    html = html.replace(/^>\s*\[!IMPORTANT\]\s*[\r\n]+>\s*(.*?)$/gim, 
      "<div style='background:var(--danger-glow); border-left:4px solid var(--danger); padding:12px; border-radius:8px; margin: 1rem 0; color:var(--text-primary); font-size:0.9rem;'><strong>⚠️ Action Required:</strong> $1</div>"
    );

    // Alerts: > [!TIP]
    html = html.replace(/^>\s*\[!TIP\]\s*[\r\n]+>\s*(.*?)$/gim, 
      "<div style='background:var(--success-glow); border-left:4px solid var(--success); padding:12px; border-radius:8px; margin: 1rem 0; color:var(--text-primary); font-size:0.9rem;'><strong>💡 Recommendation:</strong> $1</div>"
    );

    // Alerts: General blockquote
    html = html.replace(/^>\s*(.*?)$/gim, 
      "<blockquote style='border-left:4px solid var(--primary); padding-left:12px; margin:1rem 0; color:var(--text-secondary); italic;'>$1</blockquote>"
    );

    // Bullet list items
    html = html.replace(/^- \s*(.*?)$/gim, "<li style='margin-left: 1.25rem; margin-bottom: 0.5rem; list-style-type: disc; color:var(--text-secondary);'>$1</li>");

    // Paragraph breaks
    html = html.split("\n\n").map(paragraph => {
      if (paragraph.includes("<li") || paragraph.includes("<div") || paragraph.includes("<blockquote") || paragraph.includes("<h4")) {
        return paragraph;
      }
      return `<p style='margin-bottom:0.75rem; color:var(--text-secondary); font-size:0.95rem; line-height:1.6;'>${paragraph}</p>`;
    }).join("");

    return { __html: html };
  };

  const benefits = scheme.benefits[currentLang] || scheme.benefits.en || [];
  const steps = scheme.steps[currentLang] || scheme.steps.en || [];
  const requiredDocs = scheme.documentsNeeded || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {/* Top action header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} className="no-print">
        <button className="btn btn-secondary" onClick={onBack}>
          ← {labels.backToDashboard}
        </button>
        
        {/* TTS Toggle Button */}
        <button 
          className={`btn ${isPlayingSpeech ? "btn-outline" : "btn-secondary"}`}
          onClick={handleToggleSpeech}
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          <span>
            {isPlayingSpeech 
              ? (currentLang === "ta" ? "⏹️ வாசிப்பை நிறுத்து" :
                 currentLang === "hi" ? "⏹️ आवाज रोकें" :
                 currentLang === "te" ? "⏹️ వాయిస్ ఆపండి" :
                 currentLang === "es" ? "⏹️ Detener voz" :
                 "⏹️ Stop Voice")
              : (currentLang === "ta" ? "🔊 உரக்க வாசி" :
                 currentLang === "hi" ? "🔊 योजना जोर से पढ़ें" :
                 currentLang === "te" ? "🔊 పథకం బిగ్గరగా చదవండి" :
                 currentLang === "es" ? "🔊 Leer esquema en voz alta" :
                 "🔊 Read Scheme Out Loud")
            }
          </span>
        </button>
      </div>

      <div className="glass-panel" style={{ padding: "2rem" }}>
        
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", borderBottom: "1px solid var(--border-light)", paddingBottom: "1.5rem", marginBottom: "1.5rem" }}>
          <div>
            <span className="badge badge-primary" style={{ marginBottom: "0.5rem" }}>
              {scheme.category.toUpperCase()}
            </span>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 800, lineHeight: 1.3 }}>
              {scheme.title[currentLang] || scheme.title.en}
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginTop: "0.5rem", maxWidth: "800px" }}>
              {scheme.desc[currentLang] || scheme.desc.en}
            </p>
          </div>

          <div style={{ textAlign: "center", minWidth: "150px", alignSelf: "center" }}>
            <div style={{ 
              width: "80px", 
              height: "80px", 
              borderRadius: "50%", 
              border: `5px solid ${scheme.eligible ? "var(--success)" : "var(--danger)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 10px",
              fontWeight: 800,
              fontSize: "1.3rem"
            }}>
              {scheme.score}%
            </div>
            <span className={`badge ${scheme.eligible ? "badge-success" : "badge-danger"}`}>
              {scheme.eligible ? labels.eligible : labels.notEligible}
            </span>
          </div>
        </div>

        {/* Benefits Section */}
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem", color: "var(--text-primary)" }}>
            🎁 {labels.benefits}
          </h3>
          <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {benefits.map((benefit, idx) => (
              <li 
                key={idx} 
                style={{ 
                  display: "flex", 
                  gap: "10px", 
                  alignItems: "flex-start",
                  fontSize: "0.95rem",
                  color: "var(--text-secondary)"
                }}
              >
                <span style={{ color: "var(--success)" }}>✓</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Gemini AI explanation container */}
        <div style={{ 
          background: "var(--bg-tertiary)", 
          borderRadius: "var(--radius-lg)", 
          padding: "1.5rem",
          border: "1px solid var(--border-light)",
          marginBottom: "2.5rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{
              background: "linear-gradient(135deg, #a855f7, #6366f1)",
              color: "white",
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "0.9rem"
            }}>
              ✨
            </div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
              {labels.geminiReasoning}
            </h3>
          </div>

          <div 
            dangerouslySetInnerHTML={renderMarkdownHTML(aiExplanation)}
            className="gemini-explanation-body"
          />
        </div>

        {/* Application Guide (Unified inside details card) */}
        { (
          <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "2rem", marginBottom: "2.5rem" }}>
            {(!profile || !profile.age || !scheme.eligible) && (
              <div style={{
                background: "var(--warning-glow)",
                borderLeft: "4px solid var(--warning)",
                padding: "12px 16px",
                borderRadius: "8px",
                marginBottom: "1.5rem",
                fontSize: "0.9rem",
                color: "var(--text-primary)"
              }}>
                ⚠️ <strong>
                  {currentLang === "ta" ? "குறிப்பு:" :
                   currentLang === "hi" ? "ध्यान दें:" :
                   currentLang === "te" ? "గమనిక:" :
                   currentLang === "es" ? "Nota:" :
                   "Note:"}
                </strong>{" "}
                {!profile || !profile.age ? (
                  currentLang === "ta" ? "தனிப்பயனாக்கப்பட்ட சரிபார்ப்புக்கு சுயவிவரத்தை ஏற்றவும். இந்த ஆவணங்கள் மற்றும் படிகள் பொதுவானவை." :
                  currentLang === "hi" ? "व्यक्तिगत सत्यापन के लिए प्रोफ़ाइल लोड करें। ये दस्तावेज़ और चरण सामान्य हैं।" :
                  currentLang === "te" ? "వ్యక్తిగతీకరించిన ధృవీకరణ కోసం ప్రొఫైల్‌ను లోడ్ చేయండి. ఈ పత్రాలు మరియు దశలు సాధారణమైనవి." :
                  currentLang === "es" ? "Cargue el perfil para la verificación personalizada. Estos documentos y pasos son generales." :
                  "Load a profile for personalized verification. These documents and steps are general guidelines."
                ) : (
                  currentLang === "ta" ? "நீங்கள் இத்திட்டத்திற்கு தற்போது தகுதியற்றவராக இருக்கலாம், ஆனால் நீங்கள் விண்ணப்பிக்க விரும்பினால் பின்வரும் ஆவணங்கள் தேவைப்படும்." :
                  currentLang === "hi" ? "आप इस योजना के लिए अपात्र हो सकते हैं, लेकिन यदि आप आवेदन करना चाहते हैं तो निम्नलिखित दस्तावेजों की आवश्यकता होगी।" :
                  currentLang === "te" ? "మీరు ఈ పథకానికి అనర్హులు కావచ్చు, కానీ మీరు దరఖాస్తు చేయాలనుకుంటే కింది పత్రాలు అవసరమవుతాయి." :
                  currentLang === "es" ? "Es posible que no cumpla con los requisitos para este esquema, pero se requerirán los siguientes documentos si desea presentar una solicitud." :
                  "You may not meet the eligibility criteria for this scheme, but the following documents will be required if you wish to apply."
                )}
              </div>
            )}

            <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "1.5rem", color: "var(--primary)" }}>
              📋 {labels.applicationGuide}
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2.5rem" }}>
              
              {/* Document Tracker */}
              <div>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>
                  📂 {labels.documentTracker}
                </h4>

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
                            {isProfileHas ? labels.verifiedFromProfile : labels.missingInProfile}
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
                              {labels.uploadMock}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Steps To Apply */}
              <div>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>
                  🚶 {labels.stepsToApply}
                </h4>

                <ol style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {steps.map((step, idx) => (
                    <li 
                      key={idx}
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.5
                      }}
                    >
                      <strong style={{ color: "var(--text-primary)" }}>
                        {labels.step} {idx + 1}:
                      </strong> {step}
                    </li>
                  ))}
                </ol>
              </div>

            </div>
          </div>
        )}

        {/* Action Panel (Mock Apply & PDF Report) */}
        { (
          <div style={{ 
            borderTop: "1px solid var(--border-light)", 
            paddingTop: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem"
          }}>
            {applicationId && (
              <div className="animate-fade-in-up" style={{ 
                textAlign: "center", 
                padding: "2rem", 
                background: "var(--success-glow)", 
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--success)"
              }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🎉</div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--success)", marginBottom: "0.5rem" }}>
                  {labels.applicationSubmitted}
                </h3>
                <div style={{ 
                  display: "inline-block", 
                  padding: "8px 16px", 
                  background: "var(--bg-secondary)", 
                  borderRadius: "var(--radius-md)", 
                  fontFamily: "monospace", 
                  fontWeight: "bold",
                  fontSize: "1rem",
                  margin: "0.5rem 0",
                  border: "1px solid var(--border-light)"
                }}>
                  ID: {applicationId}
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "5px" }}>
                  {labels.smsNotification}
                </p>
              </div>
            )}

            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              flexWrap: "wrap", 
              gap: "1rem" 
            }} className="no-print">
              
              {/* Left side: External Link */}
              <div>
                {scheme.officialLink && (
                  <a
                    href={scheme.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ textDecoration: "none" }}
                  >
                    🌐 {labels.officialGovernmentPortal}
                  </a>
                )}
              </div>

              {/* Right side: Apply & Download Report */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                
                {/* Simulated Apply Button */}
                <button
                  className="btn btn-primary"
                  onClick={handleApplyMock}
                  disabled={isApplying || applicationId}
                  style={{ padding: "0.8rem 1.8rem" }}
                >
                  {isApplying 
                    ? labels.submitting
                    : (applicationId ? labels.applied : labels.applyBtn)
                  }
                </button>

                {/* Print Report - Asked ONLY at the end here */}
                <button
                  className="btn btn-secondary"
                  onClick={onNavigateToReport}
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  📄 {labels.downloadReport}
                </button>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
