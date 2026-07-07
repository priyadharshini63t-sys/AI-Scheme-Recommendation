import React, { useState, useEffect } from "react";

export default function ProfileForm({ initialProfile, onSave, labels, currentLang }) {
  const [profile, setProfile] = useState(initialProfile || {});
  const [activeStep, setActiveStep] = useState(0);
  const [listeningField, setListeningField] = useState(null);
  const [voiceError, setVoiceError] = useState("");

  useEffect(() => {
    if (initialProfile) {
      setProfile(initialProfile);
    }
  }, [initialProfile]);

  const handleChange = (field, value) => {
    const updated = { ...profile, [field]: value };
    
    // Auto check senior citizen based on age
    if (field === "age") {
      const ageNum = parseInt(value) || 0;
      updated.seniorCitizen = ageNum >= 60 ? "Yes" : "No";
    }
    
    setProfile(updated);
  };

  // Speech Recognition hook
  const startSpeechRecognition = (fieldId) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(labels.speechError || "Voice input not supported in this browser.");
      return;
    }

    setListeningField(fieldId);
    setVoiceError("");

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    
    // Set language map
    let speechLang = "en-US";
    if (currentLang === "hi") speechLang = "hi-IN";
    if (currentLang === "ta") speechLang = "ta-IN";
    if (currentLang === "te") speechLang = "te-IN";
    if (currentLang === "es") speechLang = "es-ES";
    
    recognition.lang = speechLang;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      // Basic cleaning (e.g. if field is pin code, strip non-digits)
      let cleanedText = resultText;
      if (fieldId === "pincode" || fieldId === "age" || fieldId === "annualIncome" || fieldId === "landArea") {
        cleanedText = resultText.replace(/[^0-9.]/g, "");
      }
      
      handleChange(fieldId, cleanedText);
      setListeningField(null);
    };

    recognition.onerror = (event) => {
      console.error("Speech error", event);
      setVoiceError(labels.speechError || "Error recognizing speech. Try again.");
      setListeningField(null);
    };

    recognition.onend = () => {
      setListeningField(null);
    };

    recognition.start();
  };

  const steps = [
    { title: labels.personalInfo, icon: "👤" },
    { title: labels.addressDetails, icon: "📍" },
    { title: labels.eduOcc, icon: "🎓" },
    { title: labels.familyDetails, icon: "👨‍👩‍👧‍👦" },
    { title: labels.specialCat, icon: "🌟" },
    { title: labels.landDocs, icon: "📄" }
  ];

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    } else {
      onSave(profile);
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: "2rem", width: "100%", margin: "0 auto 2rem" }}>
      <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.25rem" }}>{labels.profileWizard}</h2>
      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
        {labels.voiceSpeakInstructions}
      </p>

      {/* Voice Assistant Toast */}
      {listeningField && (
        <div style={{
          backgroundColor: "var(--primary-glow)",
          border: "1px solid var(--primary)",
          color: "var(--primary)",
          padding: "10px 15px",
          borderRadius: "var(--radius-md)",
          fontSize: "0.9rem",
          fontWeight: 600,
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <span style={{
            display: "inline-block",
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            backgroundColor: "var(--danger)",
            animation: "micPulse 1.5s infinite"
          }}></span>
          <span>{labels.speechRecognitionActive} (Field: {listeningField.toUpperCase()})</span>
        </div>
      )}

      {voiceError && (
        <div style={{
          backgroundColor: "var(--danger-glow)",
          color: "var(--danger)",
          padding: "8px 12px",
          borderRadius: "var(--radius-sm)",
          fontSize: "0.85rem",
          marginBottom: "1.5rem",
          fontWeight: 500
        }}>
          ⚠️ {voiceError}
        </div>
      )}

      {/* Step Indicators */}
      <div className="wizard-progress">
        <div className="wizard-progress-bar" style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}></div>
        {steps.map((step, idx) => (
          <button
            key={idx}
            className={`wizard-step ${idx === activeStep ? "active" : idx < activeStep ? "completed" : ""}`}
            onClick={() => setActiveStep(idx)}
            style={{ border: "none", cursor: "pointer", position: "relative" }}
            title={step.title}
          >
            <span style={{ position: "absolute", top: "-28px", fontSize: "0.75rem", fontWeight: 600, whiteSpace: "nowrap", display: "none" }} className="step-tooltip">
              {step.title}
            </span>
            {idx < activeStep ? "✓" : step.icon}
          </button>
        ))}
      </div>

      <div style={{
        textAlign: "center",
        fontSize: "0.8rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        color: "var(--primary)",
        marginBottom: "2rem"
      }}>
        {labels.step} {activeStep + 1} {labels.of} {steps.length}: {steps[activeStep].title}
      </div>

      {/* Steps Content */}
      <div style={{ minHeight: "260px" }}>
        
        {/* Step 0: Personal Info */}
        {activeStep === 0 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group" style={{ gridColumn: "span 2" }}>
              <label className="form-label">{labels.name}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.name || ""}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Ravi Kumar"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "name" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("name")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.age}</label>
              <div className="input-container">
                <input
                  type="number"
                  value={profile.age || ""}
                  onChange={(e) => handleChange("age", e.target.value)}
                  className="form-input"
                  placeholder="e.g. 23"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "age" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("age")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.gender}</label>
              <select
                value={profile.gender || "Male"}
                onChange={(e) => handleChange("gender", e.target.value)}
                className="form-select"
              >
                <option value="Male">{labels.male}</option>
                <option value="Female">{labels.female}</option>
                <option value="Other">{labels.other}</option>
              </select>
            </div>

            <div className="form-group" style={{ gridColumn: "span 2" }}>
              <label className="form-label">{labels.dob}</label>
              <input
                type="date"
                value={profile.dob || ""}
                onChange={(e) => handleChange("dob", e.target.value)}
                className="form-input"
              />
            </div>
          </div>
        )}

        {/* Step 1: Address Details */}
        {activeStep === 1 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label className="form-label">{labels.stateLabel}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.state || ""}
                  onChange={(e) => handleChange("state", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Tamil Nadu"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "state" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("state")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.districtLabel}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.district || ""}
                  onChange={(e) => handleChange("district", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Tiruchirappalli"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "district" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("district")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.cityLabel}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.city || ""}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="form-input"
                  placeholder="e.g. Lalgudi"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "city" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("city")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.pincodeLabel}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.pincode || ""}
                  onChange={(e) => handleChange("pincode", e.target.value)}
                  className="form-input"
                  placeholder="e.g. 621601"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "pincode" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("pincode")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Education & Occupation */}
        {activeStep === 2 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group" style={{ gridColumn: "span 2" }}>
              <label className="form-label">{labels.student}</label>
              <div className="radio-tile-group">
                <div>
                  <input
                    type="radio"
                    name="student"
                    id="student-yes"
                    value="Yes"
                    checked={profile.student === "Yes"}
                    onChange={() => handleChange("student", "Yes")}
                    className="radio-tile-input"
                  />
                  <label htmlFor="student-yes" className="radio-tile-label">
                    <span>👨‍🎓</span>
                    <span className="radio-tile-text">{labels.yes}</span>
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    name="student"
                    id="student-no"
                    value="No"
                    checked={profile.student === "No" || !profile.student}
                    onChange={() => handleChange("student", "No")}
                    className="radio-tile-input"
                  />
                  <label htmlFor="student-no" className="radio-tile-label">
                    <span>💼</span>
                    <span className="radio-tile-text">{labels.no}</span>
                  </label>
                </div>
              </div>
            </div>

            {profile.student === "Yes" && (
              <>
                <div className="form-group">
                  <label className="form-label">{labels.educationLevel}</label>
                  <select
                    value={profile.educationLevel || "Primary School"}
                    onChange={(e) => handleChange("educationLevel", e.target.value)}
                    className="form-select"
                  >
                    <option value="Primary School">Primary School (Class 1-5)</option>
                    <option value="Middle School">Middle School (Class 6-8)</option>
                    <option value="High School">High School (Class 9-10)</option>
                    <option value="Higher Secondary">Higher Secondary (Class 11-12)</option>
                    <option value="Diploma">Diploma Course</option>
                    <option value="Undergraduate">Undergraduate Degree (BE/B.Sc/etc.)</option>
                    <option value="Postgraduate">Postgraduate Degree (ME/M.Sc/PhD)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">{labels.collegeName}</label>
                  <div className="input-container">
                    <input
                      type="text"
                      value={profile.collegeName || ""}
                      onChange={(e) => handleChange("collegeName", e.target.value)}
                      className="form-input"
                      placeholder="e.g. ABC College"
                    />
                    <button
                      type="button"
                      className={`pulse-mic ${listeningField === "collegeName" ? "listening" : ""}`}
                      onClick={() => startSpeechRecognition("collegeName")}
                      title="Speak"
                    >
                      🎤
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Occupation Grid */}
            <div className="form-group" style={{ gridColumn: "span 2" }}>
              <label className="form-label">{labels.selectOccupationTitle}</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "5px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.farmer === "Yes"}
                    onChange={(e) => handleChange("farmer", e.target.checked ? "Yes" : "No")}
                  />
                  <span>👨‍🌾 {labels.farmer}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.govEmployee === "Yes"}
                    onChange={(e) => handleChange("govEmployee", e.target.checked ? "Yes" : "No")}
                  />
                  <span>🏢 {labels.govEmployee}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.pvtEmployee === "Yes"}
                    onChange={(e) => handleChange("pvtEmployee", e.target.checked ? "Yes" : "No")}
                  />
                  <span>👔 {labels.pvtEmployee}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.selfEmployed === "Yes"}
                    onChange={(e) => handleChange("selfEmployed", e.target.checked ? "Yes" : "No")}
                  />
                  <span>🔨 {labels.selfEmployed}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.unemployed === "Yes"}
                    onChange={(e) => handleChange("unemployed", e.target.checked ? "Yes" : "No")}
                  />
                  <span>🏠 {labels.unemployed}</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Family details */}
        {activeStep === 3 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div className="form-group">
              <label className="form-label">{labels.annualIncome}</label>
              <div className="input-container">
                <input
                  type="text"
                  value={profile.annualIncome || ""}
                  onChange={(e) => handleChange("annualIncome", e.target.value)}
                  className="form-input"
                  placeholder="e.g. 250000"
                />
                <button
                  type="button"
                  className={`pulse-mic ${listeningField === "annualIncome" ? "listening" : ""}`}
                  onClick={() => startSpeechRecognition("annualIncome")}
                  title="Speak"
                >
                  🎤
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.familyMembers}</label>
              <input
                type="number"
                value={profile.familyMembers || "4"}
                onChange={(e) => handleChange("familyMembers", e.target.value)}
                className="form-input"
                placeholder="e.g. 4"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{labels.bplCard}</label>
              <select
                value={profile.bplCard || "No"}
                onChange={(e) => handleChange("bplCard", e.target.value)}
                className="form-select"
              >
                <option value="No">{labels.no}</option>
                <option value="Yes">{labels.yes}</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">{labels.rationCardType}</label>
              <select
                value={profile.rationCardType || "None"}
                onChange={(e) => handleChange("rationCardType", e.target.value)}
                className="form-select"
              >
                <option value="None">None</option>
                <option value="PHH">Priority Household (PHH)</option>
                <option value="AAY">Antyodaya Anna Yojana (AAY) - Extremely Poor</option>
                <option value="NPHH">Non-Priority Household (NPHH)</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 4: Special Category (Pregnancy, Newborn, marriage, old age) */}
        {activeStep === 4 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
            <h3 style={{ gridColumn: "span 2", fontSize: "1rem", fontWeight: 700, margin: "0 0 5px", color: "var(--primary)" }}>
              {labels.categories.newborn} &amp; {labels.specialCat}
            </h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", gridColumn: "span 2" }}>
              {/* Pregnancy Checkbox */}
              {profile.gender === "Female" && (
                <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={profile.pregnancy === "Yes"}
                    onChange={(e) => handleChange("pregnancy", e.target.checked ? "Yes" : "No")}
                  />
                  <div>
                    <span style={{ fontWeight: 600, display: "block", fontSize: "0.9rem" }}>🤰 {labels.pregnancy}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{labels.maternityHelpText}</span>
                  </div>
                </label>
              )}

              {/* Newborn Checkbox */}
              <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={profile.newborn === "Yes"}
                  onChange={(e) => handleChange("newborn", e.target.checked ? "Yes" : "No")}
                />
                <div>
                  <span style={{ fontWeight: 600, display: "block", fontSize: "0.9rem" }}>👶 {labels.newborn}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{labels.childHelpText}</span>
                </div>
              </label>

              {/* Marriage Checkbox */}
              <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={profile.marriage === "Yes"}
                  onChange={(e) => handleChange("marriage", e.target.checked ? "Yes" : "No")}
                />
                <div>
                  <span style={{ fontWeight: 600, display: "block", fontSize: "0.9rem" }}>💍 {labels.marriage}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{labels.marriageHelpText}</span>
                </div>
              </label>

              {/* Senior Citizen Info (autocalculated) */}
              <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-md)", opacity: 0.8 }}>
                <input
                  type="checkbox"
                  checked={profile.seniorCitizen === "Yes" || parseInt(profile.age) >= 60}
                  disabled
                />
                <div>
                  <span style={{ fontWeight: 600, display: "block", fontSize: "0.9rem" }}>🧓 {labels.seniorCitizen} ({labels.autoCalculated})</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{labels.activeIfAge60} (Current age: {profile.age || 0})</span>
                </div>
              </label>
            </div>

            <div className="form-group" style={{ gridColumn: "span 2", margin: "10px 0 0" }}>
              <label className="form-label" style={{ fontSize: "0.75rem" }}>{labels.otherSpecialDemographics}</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={profile.disability === "Yes"}
                    onChange={(e) => handleChange("disability", e.target.checked ? "Yes" : "No")}
                  />
                  <span>♿ {labels.disability}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={profile.widow === "Yes"}
                    onChange={(e) => handleChange("widow", e.target.checked ? "Yes" : "No")}
                  />
                  <span>👩 {labels.widow}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={profile.singleMother === "Yes"}
                    onChange={(e) => handleChange("singleMother", e.target.checked ? "Yes" : "No")}
                  />
                  <span>👩‍👦 {labels.singleMother}</span>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={profile.tribal === "Yes"}
                    onChange={(e) => handleChange("tribal", e.target.checked ? "Yes" : "No")}
                  />
                  <span>🏕️ {labels.tribal}</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Land Details & Identity Documents */}
        {activeStep === 5 && (
          <div className="animate-fade-in-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            
            {/* Show Land details if Farmer is Yes */}
            {profile.farmer === "Yes" && (
              <>
                <div className="form-group">
                  <label className="form-label">{labels.landArea}</label>
                  <div className="input-container">
                    <input
                      type="text"
                      value={profile.landArea || "0"}
                      onChange={(e) => handleChange("landArea", e.target.value)}
                      className="form-input"
                      placeholder="e.g. 2.5"
                    />
                    <button
                      type="button"
                      className={`pulse-mic ${listeningField === "landArea" ? "listening" : ""}`}
                      onClick={() => startSpeechRecognition("landArea")}
                      title="Speak"
                    >
                      🎤
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{labels.irrigation}</label>
                  <select
                    value={profile.irrigation || "None"}
                    onChange={(e) => handleChange("irrigation", e.target.value)}
                    className="form-select"
                  >
                    <option value="None">None (Dry land)</option>
                    <option value="Borewell">Borewell</option>
                    <option value="Canal">Canal</option>
                    <option value="Rainfed">Rainfed</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group" style={{ gridColumn: "span 2" }}>
              <label className="form-label">{labels.availableIdentityDocs}</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "5px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.aadhaarAvailable === "Yes"}
                    onChange={(e) => handleChange("aadhaarAvailable", e.target.checked ? "Yes" : "No")}
                  />
                  <span>🆔 {labels.aadhaar}</span>
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.panAvailable === "Yes"}
                    onChange={(e) => handleChange("panAvailable", e.target.checked ? "Yes" : "No")}
                  />
                  <span>💳 {labels.pan}</span>
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.incomeCertificateAvailable === "Yes"}
                    onChange={(e) => handleChange("incomeCertificateAvailable", e.target.checked ? "Yes" : "No")}
                  />
                  <span>📜 {labels.incomeCert}</span>
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                  <input
                    type="checkbox"
                    checked={profile.communityCertificateAvailable === "Yes"}
                    onChange={(e) => handleChange("communityCertificateAvailable", e.target.checked ? "Yes" : "No")}
                  />
                  <span>📜 {labels.communityCert}</span>
                </label>

                {profile.disability === "Yes" && (
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px", background: "var(--bg-tertiary)", borderRadius: "var(--radius-sm)" }}>
                    <input
                      type="checkbox"
                      checked={profile.disabilityCertificateAvailable === "Yes"}
                      onChange={(e) => handleChange("disabilityCertificateAvailable", e.target.checked ? "Yes" : "No")}
                    />
                    <span>📜 {labels.disabilityCert}</span>
                  </label>
                )}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Navigation Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", borderTop: "1px solid var(--border-light)", paddingTop: "1.5rem" }}>
        <button
          onClick={handleBack}
          disabled={activeStep === 0}
          className="btn btn-secondary"
          style={{ opacity: activeStep === 0 ? 0.5 : 1, cursor: activeStep === 0 ? "not-allowed" : "pointer" }}
        >
          ← {labels.back}
        </button>

        <button
          onClick={handleNext}
          className="btn btn-primary"
        >
          {activeStep === steps.length - 1 ? labels.submitForm : `${labels.next} →`}
        </button>
      </div>
    </div>
  );
}
