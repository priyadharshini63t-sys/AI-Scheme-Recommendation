/**
 * AI Government Scheme Eligibility Engine
 * Compares citizen profile against welfare scheme criteria.
 */

export function evaluateEligibility(profile, schemes) {
  return schemes.map(scheme => {
    const reasons = [];
    const missingDocs = [];
    let eligible = true;
    let score = 100;

    const { criteria, documentsNeeded } = scheme;

    // Convert profile inputs to convenient types
    const age = parseInt(profile.age) || 0;
    const annualIncome = parseFloat((profile.annualIncome || "").replace(/[^0-9.]/g, "")) || 0;
    const landArea = parseFloat(profile.landArea) || 0;
    const isFarmer = profile.farmer === "Yes";
    const isStudent = profile.student === "Yes";
    const gender = profile.gender;
    const hasBpl = profile.bplCard === "Yes";
    const isPregnant = profile.pregnancy === "Yes";
    const hasNewborn = profile.newborn === "Yes";
    const isMarriage = profile.marriage === "Yes";

    // 1. Gender check
    if (criteria.genderRequired && gender && criteria.genderRequired.toLowerCase() !== gender.toLowerCase()) {
      eligible = false;
      score = Math.min(score, 20);
      reasons.push({
        type: "gender",
        en: `This scheme is exclusively for ${criteria.genderRequired} citizens.`,
        hi: `यह योजना केवल ${criteria.genderRequired === "Female" ? "महिला" : "पुरुष"} नागरिकों के लिए है।`,
        ta: `இத்திட்டம் ${criteria.genderRequired === "Female" ? "பெண்" : "ஆண்"} குடிமக்களுக்கு மட்டுமே உரியது.`,
        te: `ఈ పథకం కేవలం ${criteria.genderRequired === "Female" ? "మహిళా" : "పురుష"} పౌరులకు మాత్రమే వర్తిస్తుంది.`,
        es: `Este esquema es exclusivamente para ciudadanos de género ${criteria.genderRequired === "Female" ? "Femenino" : "Masculino"}.`
      });
    }

    // 2. Age check
    if (criteria.minAge && age < criteria.minAge) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "minAge",
        en: `Minimum age required is ${criteria.minAge} years (current: ${age}).`,
        hi: `न्यूनतम आवश्यक आयु ${criteria.minAge} वर्ष है (वर्तमान: ${age})।`,
        ta: `குறைந்தபட்ச வயது வரம்பு ${criteria.minAge} ஆண்டுகள் (தற்போது: ${age}).`,
        te: `కనీస వయస్సు ${criteria.minAge} సంవత్సరాలు ఉండాలి (ప్రస్తుతం: ${age}).`,
        es: `La edad mínima requerida es ${criteria.minAge} años (actual: ${age}).`
      });
    }
    if (criteria.maxAge && age > criteria.maxAge) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "maxAge",
        en: `Maximum age allowed is ${criteria.maxAge} years (current: ${age}).`,
        hi: `अधिकतम स्वीकार्य आयु ${criteria.maxAge} वर्ष है (वर्तमान: ${age})।`,
        ta: `அதிகபட்ச வயது வரம்பு ${criteria.maxAge} ஆண்டுகள் (தற்போது: ${age}).`,
        te: `గరిష్ట వయస్సు ${criteria.maxAge} సంవత్సరాలు ఉండాలి (ప్రస్తుతం: ${age}).`,
        es: `La edad máxima permitida es ${criteria.maxAge} años (actual: ${age}).`
      });
    }

    // 3. Income check
    if (criteria.maxIncome && annualIncome > criteria.maxIncome) {
      eligible = false;
      score = Math.min(score, 40);
      reasons.push({
        type: "income",
        en: `Annual family income exceeds the limit of ₹${criteria.maxIncome.toLocaleString('en-IN')} (current: ₹${annualIncome.toLocaleString('en-IN')}).`,
        hi: `वार्षिक पारिवारिक आय ₹${criteria.maxIncome.toLocaleString('en-IN')} की सीमा से अधिक है (वर्तमान: ₹${annualIncome.toLocaleString('en-IN')})।`,
        ta: `குடும்ப ஆண்டு வருமானம் வரம்பான ₹${criteria.maxIncome.toLocaleString('en-IN')} விட அதிகமாக உள்ளது (தற்போது: ₹${annualIncome.toLocaleString('en-IN')}).`,
        te: `కుటుంబ వార్షిక ఆదాయ పరిమితి ₹${criteria.maxIncome.toLocaleString('en-IN')} దాటిపోయింది (ప్రస్తుతం: ₹${annualIncome.toLocaleString('en-IN')}).`,
        es: `Los ingresos familiares anuales exceden el límite de ₹${criteria.maxIncome.toLocaleString('en-IN')} (actual: ₹${annualIncome.toLocaleString('en-IN')}).`
      });
    }

    // 4. BPL check
    if (criteria.bplRequired && !hasBpl) {
      eligible = false;
      score = Math.min(score, 35);
      reasons.push({
        type: "bpl",
        en: "Requires a Below Poverty Line (BPL) card.",
        hi: "इसके लिए गरीबी रेखा से नीचे (बीपीएल) कार्ड की आवश्यकता है।",
        ta: "வறுமைக் கோட்டிற்கு கீழ் (BPL) அட்டை வைத்திருக்க வேண்டும்.",
        te: "దీనికి దారిద్య్ర రేఖకు దిగువన (BPL) కార్డ్ అవసరం.",
        es: "Requiere una tarjeta de línea de pobreza (BPL)."
      });
    }

    // 5. Farmer status check
    if (criteria.farmerRequired && !isFarmer) {
      eligible = false;
      score = Math.min(score, 25);
      reasons.push({
        type: "farmer",
        en: "Exclusively for active farmers.",
        hi: "विशेष रूप से सक्रिय किसानों के लिए।",
        ta: "விவசாயிகளுக்கு மட்டுமே பொருந்தும்.",
        te: "ఇది కేవలం రైతులకు మాత్రమే వర్తిస్తుంది.",
        es: "Exclusivamente para agricultores activos."
      });
    }

    // 6. Student status check
    if (criteria.studentRequired && !isStudent) {
      eligible = false;
      score = Math.min(score, 25);
      reasons.push({
        type: "student",
        en: "Exclusively for enrolled students.",
        hi: "विशेष रूप से नामांकित छात्रों के लिए।",
        ta: "மாணவர்களுக்கு மட்டுமே பொருந்தும்.",
        te: "ఇది కేవలం విద్యార్థులకు మాత్రమే వర్তিస్తుంది.",
        es: "Exclusivamente para estudiantes matriculados."
      });
    }

    // 7. Pregnancy / Newborn check
    if (criteria.pregnancyRequired && !isPregnant) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "pregnancy",
        en: "Requires active pregnancy status.",
        hi: "सक्रिय गर्भावस्था स्थिति की आवश्यकता है।",
        ta: "கர்ப்பிணி பெண்களுக்கு மட்டுமே உரியது.",
        te: "దీనికి గర్భధారణ నమోదు స్థితి అవసరం.",
        es: "Requiere estado de embarazo activo."
      });
    }

    if (criteria.newbornRequired && !hasNewborn) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "newborn",
        en: "Requires a newborn child (0-1 year old).",
        hi: "नवजात शिशु (0-1 वर्ष का) होना आवश्यक है।",
        ta: "புதிதாகப் பிறந்த குழந்தை (0-1 வயது) இருக்க வேண்டும்.",
        te: "దీనికి నవజాత శిశువు (0-1 సంవత్సరం) ఉండాలి.",
        es: "Requiere un hijo recién nacido (0-1 año de edad)."
      });
    }

    if (criteria.pregnancyOrNewbornRequired && !isPregnant && !hasNewborn) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "pregnancyOrNewborn",
        en: "Requires either pregnancy status or a newborn child.",
        hi: "गर्भावस्था की स्थिति या नवजात शिशु होना आवश्यक है।",
        ta: "கர்ப்பமாகவோ அல்லது புதிதாகப் பிறந்த குழந்தையோ இருக்க வேண்டும்.",
        te: "దీనికి గర్భధారణ లేదా నవజాత శిశువు ఉండాలి.",
        es: "Requiere estado de embarazo o un hijo recién nacido."
      });
    }

    // 8. Marriage check
    if (criteria.marriageRequired && !isMarriage) {
      eligible = false;
      score = Math.min(score, 30);
      reasons.push({
        type: "marriage",
        en: "Requires registration planning or recent marriage.",
        hi: "पंजीकरण योजना या हाल ही में विवाह होना आवश्यक है।",
        ta: "சமீபத்திய திருமணம் அல்லது திருமண திட்ட விவரம் தேவை.",
        te: "దీనికి వివాహ ప్రణాళిక లేదా ఇటీవల పెళ్లయిన వివరాలు అవసరం.",
        es: "Requiere planificación o matrimonio reciente."
      });
    }

    // 9. Gov employee restriction
    if (criteria.govEmployeeAllowed === false && profile.govEmployee === "Yes") {
      eligible = false;
      score = Math.min(score, 15);
      reasons.push({
        type: "govEmployee",
        en: "Government employees are excluded from this scheme.",
        hi: "सरकारी कर्मचारियों को इस योजना से बाहर रखा गया है।",
        ta: "அரசு ஊழியர்கள் இத்திட்டத்தில் பயன்பெற முடியாது.",
        te: "ప్రభుత్వ ఉద్యోగులకు ఈ పథకం వర్తించదు.",
        es: "Los empleados gubernamentales están excluidos de este esquema."
      });
    }

    // 10. Land check (for farmers)
    if (isFarmer && criteria.maxLand && landArea > criteria.maxLand) {
      eligible = false;
      score = Math.min(score, 35);
      reasons.push({
        type: "maxLand",
        en: `Land area exceeds the maximum limit of ${criteria.maxLand} acres (current: ${landArea} acres).`,
        hi: `भूमि क्षेत्र ${criteria.maxLand} एकड़ की अधिकतम सीमा से अधिक है (वर्तमान: ${landArea} एकड़)।`,
        ta: `விவசாய நிலம் ${criteria.maxLand} ஏக்கர் வரம்பிற்கு மேல் உள்ளது (தற்போது: ${landArea} ஏக்கர்).`,
        te: `భూమి వైశాల్యం గరిష్ట పరిమితి ${criteria.maxLand} ఎకరాల కంటే ఎక్కువగా ఉంది (ప్రస్తుతం: ${landArea} ఎకరాలు).`,
        es: `El área de tierra excede el límite máximo de ${criteria.maxLand} acres (actual: ${landArea} acres).`
      });
    }

    // 11. Document check (affects score, but doesn't make ineligible outright, just flags it)
    if (eligible && documentsNeeded) {
      let documentPenalty = 0;
      documentsNeeded.forEach(docKey => {
        // e.g. aadhaar -> profile.aadhaarAvailable
        // landDocs -> profile.landArea / profile.farmer
        // incomeCert -> profile.incomeCertificateAvailable
        // pregnancyCert -> profile.pregnancy
        let available = false;
        
        if (docKey === "aadhaar" && profile.aadhaarAvailable === "Yes") available = true;
        if (docKey === "pan" && profile.panAvailable === "Yes") available = true;
        if (docKey === "incomeCert" && profile.incomeCertificateAvailable === "Yes") available = true;
        if (docKey === "communityCert" && profile.communityCertificateAvailable === "Yes") available = true;
        if (docKey === "disabilityCert" && profile.disabilityCertificateAvailable === "Yes") available = true;
        
        // Custom doc checks
        if (docKey === "landDocs" && isFarmer && landArea > 0) available = true;
        if (docKey === "pregnancyCert" && isPregnant) available = true;
        if (docKey === "newbornCert" && hasNewborn) available = true;
        
        if (!available) {
          missingDocs.push(docKey);
          documentPenalty += 10; // -10 points per missing document
        }
      });
      score = Math.max(50, score - documentPenalty);
    }

    return {
      ...scheme,
      eligible,
      score: eligible ? score : Math.max(10, score),
      reasons,
      missingDocs
    };
  }).sort((a, b) => {
    // Sort eligible first, then by higher score, then by category
    if (a.eligible && !b.eligible) return -1;
    if (!a.eligible && b.eligible) return 1;
    return b.score - a.score;
  });
}
