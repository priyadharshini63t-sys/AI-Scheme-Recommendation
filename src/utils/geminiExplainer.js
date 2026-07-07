/**
 * Simulated Gemini AI Explainer
 * Generates personalized, natural-language explanations of eligibility in multiple languages.
 */

export function generateGeminiExplanation(profile, schemeResult, lang = "en") {
  const name = (profile && profile.name) || "Citizen";

  // Guard clause: if profile is not loaded or is empty
  if (!profile || Object.keys(profile).length === 0 || !profile.age) {
    const templates = {
      en: `### ✨ Gemini AI Analysis\n\nHello **${name}**, please complete or load a citizen profile to get a personalized eligibility explanation. In the meantime, you can review the general guidelines, required documents, and application steps below.`,
      hi: `### ✨ जेमिनी एआई विश्लेषण\n\nनमस्कार **${name}**, व्यक्तिगत पात्रता स्पष्टीकरण प्राप्त करने के लिए कृपया एक नागरिक प्रोफ़ाइल पूरी करें या लोड करें। इस बीच, आप नीचे दिए गए सामान्य दिशा-निर्देशों, आवश्यक दस्तावेजों और आवेदन चरणों की समीक्षा कर सकते हैं।`,
      ta: `### ✨ ஜெமினி AI பகுப்பாய்வு\n\nவணக்கம் **${name}**, தனிப்பயனாக்கப்பட்ட தகுதி விளக்கத்தைப் பெற, குடிமகன் சுயவிவரத்தைப் பூர்த்தி செய்யவும் அல்லது ஏற்றவும். இதற்கிடையில், கீழே உள்ள பொதுவான வழிகாட்டுதல்கள், தேவையான ஆவணங்கள் மற்றும் விண்ணப்பப் படிகளை நீங்கள் சரிபார்க்கலாம்.`,
      te: `### ✨ జెమిని AI విశ్లేషణ\n\nనమస్కారం **${name}**, వ్యక్తిగతీకరించిన అర్హత వివరణను పొందడానికి దయచేసి పౌర ప్రొఫైల్‌ను పూర్తి చేయండి లేదా లోడ్ చేయండి. ఈలోగా, మీరు క్రింది సాధారణ మార్గదర్శకాలు, అవసరమైన పత్రాలు మరియు దరఖాస్తు దశలను సమీక్షించవచ్చు.`,
      es: `### ✨ Análisis de Gemini AI\n\nHola **${name}**, complete o cargue un perfil de ciudadano para obtener una explicación de elegibilidad personalizada. Mientras tanto, puede revisar las pautas generales, los documentos requeridos y los pasos de solicitud a continuación.`
    };
    return templates[lang] || templates.en;
  }

  const { 
    eligible = false, 
    score = 0, 
    reasons = [], 
    missingDocs = [], 
    category = "general" 
  } = schemeResult || {};

  const templates = {
    en: {
      eligibleHeader: `### ✨ Gemini AI Analysis: Eligible (Match Score: ${score}%)\n\nHello **${name}**, based on your profile details, you are **eligible** for this scheme. Here is the breakdown:`,
      ineligibleHeader: `### ⚠️ Gemini AI Analysis: Not Eligible\n\nHello **${name}**, our analysis indicates you do **not meet the current criteria** for this scheme. Here is why:`,
      docsAlert: `\n\n> [!IMPORTANT]\n> **Action Required**: You are eligible, but you must arrange the following documents before applying: ${missingDocs.map(d => `**${d.replace('Cert', ' Certificate').toUpperCase()}**`).join(', ')}.`,
      successNote: `\n\n> [!TIP]\n> **Tip**: You have all required documents! You are ready to click **Apply Online** to start your registration.`,
      reasonsIntro: `\n- **Category Match**: This scheme fits your background in **${category.toUpperCase()}**.`,
      ageMatch: `\n- **Age Criterion**: Your age (**${profile.age} years**) satisfies the target brackets.`,
      incomeMatch: `\n- **Financial Standing**: Your annual family income of **₹${parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}** is well within the acceptable limits for welfare benefits.`,
      statusMatch: `\n- **Profile Focus**: Your status as a **${profile.student === "Yes" ? "student" : profile.farmer === "Yes" ? "farmer" : "citizen"}** aligns perfectly with the target beneficiaries.`,
      generalSuccess: `\n- **General Verification**: All core constraints (State, BPL status, and Category indicators) have passed successfully.`
    },
    hi: {
      eligibleHeader: `### ✨ जेमिनी एआई विश्लेषण: पात्र (मैच स्कोर: ${score}%)\n\nनमस्कार **${name}**, आपकी प्रोफ़ाइल के आधार पर, आप इस योजना के लिए **पात्र** हैं। यहाँ विस्तृत विवरण है:`,
      ineligibleHeader: `### ⚠️ जेमिनी एआई विश्लेषण: पात्र नहीं\n\nनमस्कार **${name}**, हमारे विश्लेषण से पता चलता है कि आप इस योजना के **वर्तमान मानदंडों को पूरा नहीं करते हैं**। यहाँ कारण दिए गए हैं:`,
      docsAlert: `\n\n> [!IMPORTANT]\n> **कार्रवाई आवश्यक**: आप पात्र हैं, लेकिन आवेदन करने से पहले आपको निम्नलिखित दस्तावेज व्यवस्थित करने होंगे: ${missingDocs.map(d => `**${d.replace('Cert', ' प्रमाण पत्र').toUpperCase()}**`).join(', ')}।`,
      successNote: `\n\n> [!TIP]\n> **सुझाव**: आपके पास सभी आवश्यक दस्तावेज हैं! आप पंजीकरण शुरू करने के लिए **ऑनलाइन आवेदन करें** पर क्लिक करने के लिए तैयार हैं।`,
      reasonsIntro: `\n- **श्रेणी मिलान**: यह योजना **${category.toUpperCase()}** में आपकी पृष्ठभूमि के अनुकूल है।`,
      ageMatch: `\n- **आयु मानदंड**: आपकी आयु (**${profile.age} वर्ष**) लक्षित वर्ग को संतुष्ट करती है।`,
      incomeMatch: `\n- **वित्तीय स्थिति**: आपकी वार्षिक पारिवारिक आय **₹${parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}** कल्याणकारी लाभों के लिए स्वीकार्य सीमा के भीतर है।`,
      statusMatch: `\n- **प्रोफ़ाइल फोकस**: **${profile.student === "Yes" ? "छात्र" : profile.farmer === "Yes" ? "किसान" : "नागरिक"}** के रूप में आपकी स्थिति लक्षित लाभार्थियों के साथ पूरी तरह मेल खाती है।`,
      generalSuccess: `\n- **सामान्य सत्यापन**: सभी मुख्य मानदंड (राज्य, बीपीएल स्थिति और श्रेणी संकेतक) सफलतापूर्वक सत्यापित हो गए हैं।`
    },
    ta: {
      eligibleHeader: `### ✨ ஜெமினி AI பகுப்பாய்வு: தகுதியுடையவர் (பொருத்த மதிப்பெண்: ${score}%)\n\nவணக்கம் **${name}**, உங்கள் சுயவிவர விவரங்களின் அடிப்படையில், நீங்கள் இந்த திட்டத்திற்கு **தகுதியுடையவர்**. விவரங்கள் இதோ:`,
      ineligibleHeader: `### ⚠️ ஜெமினி AI பகுப்பாய்வு: தகுதியற்றவர்\n\nவணக்கம் **${name}**, எங்கள் பகுப்பாய்வின்படி இந்த திட்டத்திற்கான **தற்போதைய தகுதி வரம்புகளை நீங்கள் பூர்த்தி செய்யவில்லை**. காரணங்கள் இதோ:`,
      docsAlert: `\n\n> [!IMPORTANT]\n> **முக்கிய நடவடிக்கை**: நீங்கள் தகுதியுடையவர், ஆனால் விண்ணப்பிக்கும் முன் பின்வரும் ஆவணங்களை தயார் செய்ய வேண்டும்: ${missingDocs.map(d => `**${d.replace('Cert', ' சான்றிதழ்').toUpperCase()}**`).join(', ')}.`,
      successNote: `\n\n> [!TIP]\n> **குறிப்பு**: தேவையான அனைத்து ஆவணங்களும் உங்களிடம் உள்ளன! நீங்கள் விண்ணப்பத்தை தொடங்க **விண்ணப்பிக்கவும்** என்பதை கிளிக் செய்யலாம்.`,
      reasonsIntro: `\n- **பிரிவு பொருத்தம்**: இத்திட்டம் **${category.toUpperCase()}** பிரிவில் உங்கள் பின்னணிக்கு சரியாக பொருந்துகிறது.`,
      ageMatch: `\n- **வயது வரம்பு**: உங்கள் வயது (**${profile.age} வயது**) தேவையான வரம்பிற்குள் உள்ளது.`,
      incomeMatch: `\n- **வருமான நிலை**: உங்கள் குடும்ப ஆண்டு வருமானம் **₹${parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}** திட்டத்தின் தகுதி வரம்பிற்குள் உள்ளது.`,
      statusMatch: `\n- **சுயவிவரம்**: நீங்கள் ஒரு **${profile.student === "Yes" ? "மாணவர்" : profile.farmer === "Yes" ? "விவசாயி" : "குடிமகன்"}** என்பது இத்திட்டத்தின் இலக்கு பயனாளிகளுடன் ஒத்துப்போகிறது.`,
      generalSuccess: `\n- **பொது சரிபார்ப்பு**: மாநிலம், குடும்ப அட்டை வகை மற்றும் பிற முக்கிய நிபந்தனைகள் வெற்றிகரமாக சரிபார்க்கப்பட்டன.`
    },
    te: {
      eligibleHeader: `### ✨ జెమిని AI విశ్లేషణ: అర్హులు (మ్యాచ్ స్కోర్: ${score}%)\n\nనమస్కారం **${name}**, మీ ప్రొఫైల్ వివరాల ప్రకారం, మీరు ఈ పథకానికి **అర్హులు**. వివరాలు ఇక్కడ ఉన్నాయి:`,
      ineligibleHeader: `### ⚠️ జెమిని AI విశ్లేషణ: అనర్హులు\n\nనమస్కారం **${name}**, మా విశ్లేషణ ప్రకారం మీరు ఈ పథకానికి సంబంధించిన **ప్రస్తుత అర్హత ప్రమాణాలను అందుకోలేకపోయారు**. కారణాలు ఇక్కడ ఉన్నాయి:`,
      docsAlert: `\n\n> [!IMPORTANT]\n> **చర్య అవసరం**: మీరు అర్హులైనప్పటికీ, దరఖాస్తు చేయడానికి ముందు ఈ క్రింది పత్రాలను సిద్ధం చేసుకోవాలి: ${missingDocs.map(d => `**${d.replace('Cert', ' ధృవీకరణ పత్రం').toUpperCase()}**`).join(', ')}.`,
      successNote: `\n\n> [!TIP]\n> **చిట్కా**: మీ వద్ద అవసరమైన అన్ని పత్రాలు ఉన్నాయి! దరఖాస్తును ప్రారంభించడానికి మీరు సిద్ధంగా ఉన్నారు.`,
      reasonsIntro: `\n- **వర్గ సరిపోలిక**: ఈ పథకం **${category.toUpperCase()}** లో మీ ప్రొఫైల్‌కు సరిగ్గా సరిపోతుంది.`,
      ageMatch: `\n- **వయస్సు అర్హత**: మీ వయస్సు (**${profile.age} సంవత్సరాలు**) అర్హత పరిమితికి లోబడి ఉంది.`,
      incomeMatch: `\n- **ఆర్థిక స్థితి**: మీ కుటుంబ వార్షిక ఆదాయం **₹${parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}** పథకం పరిమితికి లోబడి ఉంది.`,
      statusMatch: `\n- **లబ్ధిదారుల స్థితి**: **${profile.student === "Yes" ? "విద్యార్థి" : profile.farmer === "Yes" ? "రైతు" : "పౌరుడు"}** గా మీ స్థితి పథక లక్ష్యాలకు అనుగుణంగా ఉంది.`,
      generalSuccess: `\n- **సాధారణ ధృవీకరణ**: అన్ని ముఖ్య నిబంధనలు (రాష్ట్రం, బిపిఎల్ కార్డు మరియు ఇతర గుర్తింపు పత్రాలు) విజయవంతంగా ధృవీకరించబడ్డాయి.`
    },
    es: {
      eligibleHeader: `### ✨ Análisis de Gemini AI: Elegible (Puntuación: ${score}%)\n\nHola **${name}**, según los detalles de su perfil, es **elegible** para este esquema. Aquí está el desglose:`,
      ineligibleHeader: `### ⚠️ Análisis de Gemini AI: No Elegible\n\nHola **${name}**, nuestro análisis indica que **no cumple con los criterios** para este esquema. Razones:`,
      docsAlert: `\n\n> [!IMPORTANT]\n> **Acción Requerida**: Es elegible, pero debe preparar los siguientes documentos antes de solicitar: ${missingDocs.map(d => `**${d.replace('Cert', ' Certificado').toUpperCase()}**`).join(', ')}.`,
      successNote: `\n\n> [!TIP]\n> **Consejo**: ¡Tiene todos los documentos necesarios! Está listo para hacer clic en **Solicitar en línea**.`,
      reasonsIntro: `\n- **Categoría**: Este esquema se alinea con su perfil en **${category.toUpperCase()}**.`,
      ageMatch: `\n- **Criterio de Edad**: Su edad (**${profile.age} años**) califica dentro del rango requerido.`,
      incomeMatch: `\n- **Ingresos**: Sus ingresos anuales de **₹${parseInt(profile.annualIncome || 0).toLocaleString('en-IN')}** están dentro del rango permitido.`,
      statusMatch: `\n- **Ocupación**: Su estado como **${profile.student === "Yes" ? "estudiante" : profile.farmer === "Yes" ? "agricultor" : "ciudadano"}** califica perfectamente.`,
      generalSuccess: `\n- **Verificación**: Se han validado con éxito las reglas de BPL, Estado y Categoría.`
    }
  };

  const active = templates[lang] || templates.en;

  if (eligible) {
    let explanation = active.eligibleHeader;
    explanation += active.reasonsIntro;
    explanation += active.ageMatch;
    explanation += active.incomeMatch;
    explanation += active.statusMatch;
    explanation += active.generalSuccess;

    // Custom alerts for specific categories
    if (category === "newborn" || profile.pregnancy === "Yes" || profile.newborn === "Yes") {
      explanation += lang === "en" ? `\n- **Maternity & Newborn Benefit**: Since you highlighted pregnancy or a newborn child, Gemini prioritized health and financial care for mother and baby.` :
                     lang === "hi" ? `\n- **मातृत्व और नवजात लाभ**: चूंकि आपने गर्भावस्था या नवजात शिशु को रेखांकित किया है, इसलिए जेमिनी ने मां और बच्चे के स्वास्थ्य और वित्तीय देखभाल को प्राथमिकता दी है।` :
                     lang === "ta" ? `\n- **மகப்பேறு மற்றும் குழந்தை நலன்**: கர்ப்பம் அல்லது குழந்தை பிறப்பு விவரங்களை நீங்கள் குறிப்பிட்டுள்ளதால், தாய்-சேய் நலம் சார்ந்த இத்திட்டத்திற்கு ஜெமினி முன்னுரிமை அளித்துள்ளது.` :
                     lang === "te" ? `\n- **మాతా సంరక్షణ & శిశు సంక్షేమం**: మీరు గర్భధారణ లేదా నవజాత శిశువు వివరాలను నమోదు చేసినందున, తల్లి మరియు బిడ్డ ఆరోగ్య సంరక్షణకు జెమిని ప్రాధాన్యతనిచ్చింది.` :
                     `\n- **Maternidad y recién nacidos**: Dado que indicó embarazo o recién nacido, Gemini priorizó el cuidado de la madre y del bebé.`;
    }

    if (missingDocs.length > 0) {
      explanation += active.docsAlert;
    } else {
      explanation += active.successNote;
    }
    return explanation;
  } else {
    let explanation = active.ineligibleHeader;
    reasons.forEach(reason => {
      const msg = reason[lang] || reason.en;
      explanation += `\n- **Rejection Reason**: ${msg}`;
    });

    // Add assistance guidance
    explanation += lang === "en" ? `\n\n💡 **Gemini Suggestion**: Check other welfare schemes in the dashboard or update your profile details if there was a typo.` :
                   lang === "hi" ? `\n\n💡 **जेमिनी सुझाव**: डैशबोर्ड में अन्य कल्याणकारी योजनाओं की जांच करें या कोई त्रुटि होने पर अपनी प्रोफ़ाइल विवरण अपडेट करें।` :
                   lang === "ta" ? `\n\n💡 **ஜெமினி ஆலோசனை**: முகப்பில் உள்ள பிற நலத்திட்டங்களைச் சரிபார்க்கவும் அல்லது சுயவிவர விவரங்களில் தட்டச்சுப் பிழை இருந்தால் திருத்தவும்.` :
                   lang === "te" ? `\n\n💡 **జెమని సలహా**: డ్యాష్‌బోర్డ్‌లో అందుబాటులో ఉన్న ఇతర పథకాలను పరిశీలించండి లేదా ఏవైనా తప్పులు ఉంటే ప్రొఫైల్ వివరాలను సరిచేయండి.` :
                   `\n\n💡 **Sugerencia de Gemini**: Consulte otros esquemas de bienestar en el panel o actualice los detalles de su perfil si hubo un error.`;

    return explanation;
  }
}
