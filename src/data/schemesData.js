export const schemesData = [
  {
    id: "pm-kisan",
    category: "agriculture",
    officialLink: "https://pmkisan.gov.in",
    title: {
      en: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      hi: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
      ta: "பிஎம்-கிசான் (பிரதான் மந்திரி கிசான் சம்மான் நிதி)",
      te: "పీఎం-కిసాన్ (ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి)",
      es: "PM-KISAN (Fondo de Apoyo para Agricultores)"
    },
    desc: {
      en: "An initiative by the Government of India that provides an assured income support of ₹6,000 per year to all landholding farmer families across the country.",
      hi: "भारत सरकार की एक पहल जो देश भर के सभी भूमिधारक किसान परिवारों को ₹6,000 प्रति वर्ष की सुनिश्चित आय सहायता प्रदान करती है।",
      ta: "இந்திய அரசின் ஒரு முன்முயற்சி, இது நாடு முழுவதும் உள்ள அனைத்து நிலம் வைத்திருக்கும் விவசாய குடும்பங்களுக்கும் ஆண்டுக்கு ₹6,000 வருமான ஆதரவை வழங்குகிறது.",
      te: "భారత ప్రభుత్వ పథకం, ఇది దేశవ్యాప్తంగా భూమి ఉన్న రైతు కుటుంబాలన్నింటికీ సంవత్సరానికి ₹6,000 ఆదాయ సహాయాన్ని అందిస్తుంది.",
      es: "Una iniciativa del Gobierno de la India que proporciona un apoyo de ingresos asegurado de ₹6,000 al año a todas las familias de agricultores con tierras en el país."
    },
    benefits: {
      en: [
        "Financial benefit of ₹6,000 per year in three equal installments of ₹2,000.",
        "Direct benefit transfer (DBT) directly into the bank accounts of farmers.",
        "Covers small and marginal farming families to purchase agricultural inputs."
      ],
      hi: [
        "₹2,000 की तीन समान किस्तों में ₹6,000 प्रति वर्ष का वित्तीय लाभ।",
        "किसानों के बैंक खातों में सीधे प्रत्यक्ष लाभ हस्तांतरण (DBT)।",
        "कृषि इनपुट खरीदने के लिए छोटे और सीमांत किसान परिवारों को कवर करता है।"
      ],
      ta: [
        "ஆண்டுக்கு ₹6,000 நிதியுதவி, ₹2,000 வீதம் மூன்று சம தவணைகளாக வழங்கப்படும்.",
        "விவசாயிகளின் வங்கி கணக்குகளுக்கு நேரடியாக பண பரிமாற்றம் (DBT) செய்யப்படுகிறது.",
        "சிறு மற்றும் குறு விவசாய குடும்பங்கள் விவசாய தேவைகளை பூர்த்தி செய்ய உதவுகிறது."
      ],
      te: [
        "సంవత్సరానికి ₹6,000 ఆర్థిక సహాయం, ₹2,000 చొప్పున మూడు విడతలలో లభిస్తుంది.",
        "నేరుగా రైతుల బ్యాంక్ ఖాతాల్లోకే నగదు బదిలీ (DBT) చేయబడుతుంది.",
        "చిన్న, సన్నకారు రైతు కుటుంబాలకు వ్యవసాయ పెట్టుబడుల కోసం ఉపయోగపడుతుంది."
      ],
      es: [
        "Beneficio financiero de ₹6,000 al año en tres cuotas iguales de ₹2,000.",
        "Transferencia directa de beneficios (DBT) directamente a las cuentas bancarias de los agricultores.",
        "Ayuda a familias de agricultores pequeños a comprar insumos agrícolas."
      ]
    },
    documentsNeeded: ["aadhaar", "landDocs", "incomeCert"],
    steps: {
      en: [
        "Register on the PM-KISAN Portal using your Aadhaar card.",
        "Fill out the landholding details and upload the land ownership certificate.",
        "Submit bank account details for direct credit verification.",
        "Wait for the local Patwari/Tehsildar approval."
      ],
      hi: [
        "अपने आधार कार्ड का उपयोग करके पीएम-किसान पोर्टल पर पंजीकरण करें।",
        "भूमि जोत का विवरण भरें और भूमि स्वामित्व प्रमाण पत्र अपलोड करें।",
        "सीधे क्रेडिट सत्यापन के लिए बैंक खाता विवरण जमा करें।",
        "स्थानीय पटवारी/तहसीलदार की मंजूरी की प्रतीक्षा करें।"
      ],
      ta: [
        "உங்கள் ஆதார் கார்டைப் பயன்படுத்தி பிஎம்-கிசான் போர்ட்டலில் பதிவு செய்யவும்.",
        "நில விவரங்களை பூர்த்தி செய்து நில உரிமை சான்றிதழை பதிவேற்றவும்.",
        "வங்கி கணக்கு விவரங்களை சமர்ப்பிக்கவும்.",
        "வட்டார கிராம நிர்வாக அலுவலர் (VAO) ஒப்புதலுக்கு காத்திருக்கவும்."
      ],
      te: [
        "మీ ఆధార్ కార్డ్ ఉపయోగించి పీఎం-కిసాన్ పోర్టల్ లో నమోదు చేసుకోండి.",
        "భూమి వివరాలను పూరింటి చేసి భూమి యాజమాన్య పత్రాన్ని అప్‌లోడ్ చేయండి.",
        "నగదు జమ కోసం బ్యాంక్ ఖాతా వివరాలను సమర్పించండి.",
        "స్థానిక రెవెన్యూ అధికారులు (పట్వారీ/తహశీల్దార్) ఆమోదం కోసం వేచి ఉండండి."
      ],
      es: [
        "Regístrese en el Portal PM-KISAN utilizando su tarjeta Aadhaar.",
        "Complete los detalles de la propiedad de la tierra y cargue el certificado de propiedad.",
        "Presente los detalles de la cuenta bancaria para la verificación.",
        "Espere la aprobación del funcionario local (Tehsildar)."
      ]
    },
    criteria: {
      farmerRequired: true,
      govEmployeeAllowed: false,
      maxIncome: null,
      minLand: 0.1,
      maxLand: 5
    }
  },
  {
    id: "pm-mvy",
    category: "newborn",
    officialLink: "https://pmmvy.wcd.gov.in",
    title: {
      en: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
      hi: "प्रधानमंत्री मातृ वंदना योजना (PMMVY)",
      ta: "பிரதான் மந்திரி மாத்ரு வந்தனா யோஜனா (PMMVY)",
      te: "ప్రధాన మంత్రి మాతృ వందన యోజన (PMMVY)",
      es: "Pradhan Mantri Matru Vandana Yojana (Apoyo Materno)"
    },
    desc: {
      en: "A maternity benefit program run by the government of India providing financial incentives to pregnant women and lactating mothers for the first child.",
      hi: "भारत सरकार द्वारा संचालित एक मातृत्व लाभ कार्यक्रम जो पहले बच्चे के लिए गर्भवती महिलाओं और स्तनपान कराने वाली माताओं को वित्तीय प्रोत्साहन प्रदान करता है।",
      ta: "இந்திய அரசால் நடத்தப்படும் மகப்பேறு நலத் திட்டம், இது கர்ப்பிணிப் பெண்களுக்கும் பாலூட்டும் தாய்மார்களுக்கும் முதல் குழந்தைக்கு நிதி ஊக்குவிப்பு வழங்குகிறது.",
      te: "భారత ప్రభుత్వం ద్వారా నిర్వహించబడే మాతృత్వ సంక్షేమ పథకం. ఇది మొదటి బిడ్డ జన్మించినప్పుడు గర్భిణీ స్త్రీలకు మరియు పాలిచ్చే తల్లులకు ఆర్థిక సహాయం అందిస్తుంది.",
      es: "Un programa de beneficios por maternidad del gobierno de la India que proporciona incentivos financieros a mujeres embarazadas y madres lactantes para el primer hijo."
    },
    benefits: {
      en: [
        "Cash incentive of ₹5,000 paid in three installments.",
        "First installment (₹1,000) at pregnancy registration.",
        "Second installment (₹2,000) after six months of pregnancy with ANC checkup.",
        "Third installment (₹2,000) after child birth registration and first cycle immunization."
      ],
      hi: [
        "तीन किस्तों में ₹5,000 का नकद प्रोत्साहन भुगतान।",
        "गर्भावस्था पंजीकरण के समय पहली किस्त (₹1,000)।",
        "गर्भावस्था के छह महीने बाद प्रसव पूर्व जांच (ANC) कराने पर दूसरी किस्त (₹2,000)।",
        "बच्चे के जन्म पंजीकरण और पहले दौर के टीकाकरण के बाद तीसरी किस्त (₹2,000)।"
      ],
      ta: [
        "₹5,000 நிதி ஊக்குவிப்பு தொகை மூன்று தவணைகளாக வழங்கப்படும்.",
        "கர்ப்பத்தை பதிவு செய்யும் போது முதல் தவணை (₹1,000).",
        "6 மாதங்களுக்குப் பிறகு பரிசோதனைக்குப்பின் இரண்டாம் தவணை (₹2,000).",
        "குழந்தை பிறப்பு பதிவு மற்றும் முதல் கட்ட தடுப்பூசிக்குப்பின் மூன்றாம் தவணை (₹2,000)."
      ],
      te: [
        "మూడు విడతలలో ₹5,000 నగదు ప్రోత్సాహకం లభిస్తుంది.",
        "గర్భధారణ నమోదు సమయంలో మొదటి విడతగా ₹1,000 లభిస్తుంది.",
        "ఆరు నెలల గర్భధారణ కాలం తర్వాత (ANC తనిఖీ ముగిశాక) రెండవ విడతగా ₹2,000.",
        "శిశువు పుట్టుక నమోదు మరియు మొదటి విడత టీకాలు పూర్తయ్యాక మూడవ విడతగా ₹2,000."
      ],
      es: [
        "Incentivo en efectivo de ₹5,000 pagado en tres cuotas.",
        "Primera cuota (₹1,000) al registrar el embarazo.",
        "Segunda cuota (₹2,000) después de seis meses de embarazo con chequeo médico.",
        "Tercera cuota (₹2,000) después del registro del nacimiento y las primeras vacunas."
      ]
    },
    documentsNeeded: ["aadhaar", "incomeCert", "pregnancyCert"],
    steps: {
      en: [
        "Register at the local Anganwadi Centre (AWC) or approved health facility within 150 days of Last Menstrual Period (LMP).",
        "Submit Form 1-A with details, Aadhaar card, and bank passbook copies.",
        "Provide maternal health cards (MCP Card) updates for subsequent installments.",
        "Register the newborn's birth to claim the final installment."
      ],
      hi: [
        "अंतिम मासिक धर्म (LMP) के 150 दिनों के भीतर स्थानीय आंगनवाड़ी केंद्र (AWC) या अनुमोदित स्वास्थ्य सुविधा में पंजीकरण करें।",
        "विवरण, आधार कार्ड और बैंक पासबुक की प्रतियों के साथ फॉर्म 1-A जमा करें।",
        "बाद की किस्तों के लिए मातृ स्वास्थ्य कार्ड (MCP कार्ड) अपडेट प्रदान करें।",
        "अंतिम किस्त का दावा करने के लिए नवजात शिशु का जन्म पंजीकरण जमा करें।"
      ],
      ta: [
        "கடைசி மாதவிடாய் தேதியிலிருந்து (LMP) 150 நாட்களுக்குள் உள்ளூர் அங்கன்வாடி மையம் அல்லது அரசு ஆரம்ப சுகாதார நிலையத்தில் பதிவு செய்யவும்.",
        "படிவம் 1-A உடன் ஆதார் அட்டை, வங்கி கணக்கு புத்தகம் நகலை சமர்ப்பிக்கவும்.",
        "தொடர்ந்து தடுப்பூசி மற்றும் தாய்-சேய் நல அட்டையை (MCP Card) புதுப்பிக்கவும்.",
        "குழந்தை பிறப்பு சான்றிதழை சமர்ப்பித்து இறுதி தவணையை பெறவும்."
      ],
      te: [
        "చివరి నెలసరి తేదీ (LMP) నుండి 150 రోజులలోపు స్థానిక అంగన్‌వాడీ కేంద్రం (AWC) లేదా ప్రభుత్వ ఆరోగ్య కేంద్రంలో నమోదు చేసుకోండి.",
        "ఫారమ్ 1-A తో పాటు ఆధార్ కార్డ్, బ్యాంక్ పాస్‌బుక్ కాపీలను సమర్పించండి.",
        "తదుపరి విడతల కోసం తల్లి-పిల్లల ఆరోగ్య కార్డు (MCP కార్డ్) వివరాలు అందించండి.",
        "చివరి విడత పొందడానికి శిశువు జనన ధృవీకరణ పత్రాన్ని సమర్పించండి."
      ],
      es: [
        "Regístrese en el Centro Anganwadi local o instalación de salud aprobada dentro de los 150 días de su embarazo.",
        "Presente el Formulario 1-A con detalles, tarjeta Aadhaar y copias de cuenta bancaria.",
        "Proporcione las actualizaciones de la tarjeta de salud materna (MCP Card) para cuotas posteriores.",
        "Registre el nacimiento del recién nacido para reclamar la cuota final."
      ]
    },
    criteria: {
      genderRequired: "Female",
      pregnancyOrNewbornRequired: true,
      maxIncome: 800000,
      govEmployeeAllowed: false
    }
  },
  {
    id: "janani-suraksha",
    category: "newborn",
    officialLink: "https://nhm.gov.in",
    title: {
      en: "Janani Suraksha Yojana (JSY)",
      hi: "जननी सुरक्षा योजना (JSY)",
      ta: "ஜனனி சுரக்ஷா யோஜனா (JSY)",
      te: "జనని సురక్ష యోజన (JSY)",
      es: "Janani Suraksha Yojana (Maternidad Segura)"
    },
    desc: {
      en: "A safe motherhood intervention under the National Health Mission. It aims to reduce maternal and neonatal mortality by promoting institutional delivery among poor pregnant women.",
      hi: "राष्ट्रीय स्वास्थ्य मिशन के तहत एक सुरक्षित मातृत्व हस्तक्षेप। इसका उद्देश्य गरीब गर्भवती महिलाओं में संस्थागत प्रसव को बढ़ावा देकर मातृ और नवजात शिशु मृत्यु दर को कम करना है।",
      ta: "தேசிய சுகாதார இயக்கத்தின் கீழ் ஒரு பாதுகாப்பான மகப்பேறு திட்டம். ஏழை கர்ப்பிணிப் பெண்களிடையே மருத்துவமனை பிரசவத்தை ஊக்குவிப்பதன் மூலம் தாய் மற்றும் குழந்தை இறப்பு விகிதத்தைக் குறைப்பதை நோக்கமாகக் கொண்டது.",
      te: "జాతీయ ఆరోగ్య మిషన్ కింద సురక్షిత మాతృత్వ పథకం. పేద గర్భిణీ స్త్రీలకు ఆసుపత్రి ప్రసవాలను ప్రోత్సహించడం ద్వారా ప్రసవ సమయ మరణాలను తగ్గించడం దీని ముఖ్య ఉద్దేశం.",
      es: "Una intervención de maternidad segura bajo la Misión Nacional de Salud de la India. Su objetivo es reducir la mortalidad materna y neonatal promoviendo el parto en hospitales."
    },
    benefits: {
      en: [
        "Cash assistance of ₹1,400 for rural areas and ₹700 for urban areas paid to the mother.",
        "Cash incentive of ₹600 (rural) / ₹400 (urban) to Accredited Social Health Activist (ASHA) for escorting and supporting the mother.",
        "Free delivery and C-section in government health facilities, including free drugs and diet."
      ],
      hi: [
        "ग्रामीण क्षेत्रों के लिए ₹1,400 और शहरी क्षेत्रों के लिए ₹700 की नकद सहायता मां को दी जाती है।",
        "मां की सहायता करने के लिए आशा कार्यकर्ता (ASHA) को ₹600 (ग्रामीण) / ₹400 (शहरी) का प्रोत्साहन।",
        "सरकारी स्वास्थ्य सुविधाओं में मुफ्त प्रसव और सी-सेक्शन, जिसमें मुफ्त दवाएं और भोजन शामिल हैं।"
      ],
      ta: [
        "கிராமப்புற தாய்மார்களுக்கு ₹1,400 மற்றும் நகர்ப்புற தாய்மார்களுக்கு ₹700 நிதியுதவி பிரசவத்தின் போது வழங்கப்படும்.",
        "தாய்மார்களுக்கு உதவும் ஆஷா (ASHA) பணியாளர்களுக்கு ₹600 (கிராமம்) / ₹400 (நகரம்) ஊக்குவிப்பு தொகை.",
        "அரசு மருத்துவமனைகளில் இலவச பிரசவம், மருந்துகள் மற்றும் உணவு வழங்கப்படுகிறது."
      ],
      te: [
        "గ్రామీణ ప్రాంత బాలింతలకు ₹1,400 మరియు పట్టణ ప్రాంత బాలింతలకు ₹700 నగదు సహాయం లభిస్తుంది.",
        "తల్లిని ఆసుపత్రికి చేర్చినందుకు ఆశా (ASHA) కార్యకర్తకు ₹600 (గ్రామీణ) / ₹400 (పట్టణ) ప్రోత్సాహకం.",
        "ప్రభుత్వ ఆసుపత్రులలో ఉచిత కాన్పు, అవసరమైతే సిజేరియన్ మరియు ఉచిత మందులు, ఆహారం లభిస్తాయి."
      ],
      es: [
        "Asistencia en efectivo de ₹1,400 para áreas rurales y ₹700 para áreas urbanas pagadas a la madre.",
        "Incentivo en efectivo de ₹600 (rural) / ₹400 (urbano) a la activista de salud (ASHA) por acompañar a la madre.",
        "Parto gratuito en instalaciones de salud del gobierno, incluyendo medicamentos y alimentos."
      ]
    },
    documentsNeeded: ["aadhaar", "bplCard", "pregnancyCert"],
    steps: {
      en: [
        "Link with local ASHA worker or register at government primary health centre (PHC).",
        "Get your Maternal and Child Protection (MCP) card.",
        "Ensure delivery is conducted at a government hospital or accredited private facility.",
        "Submit bank details for instant electronic transfer of the cash incentive post-delivery."
      ],
      hi: [
        "स्थानीय आशा कार्यकर्ता से संपर्क करें या सरकारी प्राथमिक स्वास्थ्य केंद्र (PHC) में पंजीकरण करें।",
        "अपना मातृ एवं बाल संरक्षण (MCP) कार्ड प्राप्त करें।",
        "सुनिश्चित करें कि प्रसव सरकारी अस्पताल या मान्यता प्राप्त निजी अस्पताल में हो।",
        "प्रसव के बाद नकद प्रोत्साहन के तुरंत इलेक्ट्रॉनिक हस्तांतरण के लिए बैंक विवरण जमा करें।"
      ],
      ta: [
        "வட்டார ஆஷா (ASHA) பணியாளரை தொடர்பு கொள்ளவும் அல்லது ஆரம்ப சுகாதார நிலையத்தில் (PHC) பதிவு செய்யவும்.",
        "தாய்-சேய் நல அட்டையை (MCP Card) பெற்றுக்கொள்ளவும்.",
        "அரசு அல்லது அங்கீகரிக்கப்பட்ட தனியார் மருத்துவமனையில் பிரசவம் நடப்பதை உறுதி செய்யவும்.",
        "பிரசவத்திற்குப் பிறகு நிதியுதவி பெற வங்கி கணக்கு விவரங்களை சமர்ப்பிக்கவும்."
      ],
      te: [
        "స్థానిక ఆశా (ASHA) కార్యకర్తను సంప్రదించండి లేదా ప్రాథమిక ఆరోగ్య కేంద్రం (PHC) లో నమోదు చేసుకోండి.",
        "మీ తల్లి మరియు పిల్లల రక్షణ (MCP) కార్డును పొందండి.",
        "ప్రభుత్వ ఆసుపత్రి లేదా గుర్తింపు పొందిన ప్రైవేట్ ఆసుపత్రిలోనే కాన్పు జరిగేలా చూసుకోండి.",
        "ప్రసవం ముగిసిన వెంటనే నగదు బదిలీ కోసం మీ బ్యాంక్ వివరాలను సమర్పించండి."
      ],
      es: [
        "Póngase en contacto con la trabajadora ASHA local o regístrese en el centro de salud primaria (PHC).",
        "Obtenga su tarjeta de Protección Materna e Infantil (MCP).",
        "Asegúrese de que el parto se realice en un hospital gubernamental.",
        "Presente los detalles bancarios para la transferencia después del parto."
      ]
    },
    criteria: {
      genderRequired: "Female",
      pregnancyRequired: true,
      bplRequired: true
    }
  },
  {
    id: "post-matric-scholarship",
    category: "education",
    officialLink: "https://scholarships.gov.in",
    title: {
      en: "Post-Matric Scholarship Scheme",
      hi: "मैट्रिकोत्तर छात्रवृत्ति योजना (Post-Matric Scholarship)",
      ta: "பத்தாம் வகுப்புக்கு பிந்தைய கல்வி உதவித்தொகை திட்டம்",
      te: "పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ పథకం",
      es: "Beca Post-Matric para Estudiantes"
    },
    desc: {
      en: "Financial assistance provided to students belonging to minority and marginalized groups pursuing higher education from Class 11 up to PhD.",
      hi: "कक्षा 11 से पीएचडी तक उच्च शिक्षा प्राप्त करने वाले अल्पसंख्यक और हाशिए के समूहों से संबंधित छात्रों को प्रदान की जाने वाली वित्तीय सहायता।",
      ta: "11-ஆம் வகுப்பு முதல் பிஎச்.டி வரை உயர்கல்வி பயிலும் சிறுபான்மையினர் மற்றும் பின்தங்கிய சமூகங்களைச் சேர்ந்த மாணவர்களுக்கு வழங்கப்படும் கல்வி நிதியுதவி.",
      te: "11వ తరగతి నుండి పీహెచ్‌డీ వరకు ఉన్నత చదువులు చదివే వెనుకబడిన మరియు మైనారిటీ వర్గాల విద్యార్థులకు అందించే ఆర్థిక సహాయం.",
      es: "Asistencia financiera brindada a estudiantes de grupos minoritarios y marginados que cursan estudios superiores desde la clase 11 hasta el doctorado."
    },
    benefits: {
      en: [
        "100% reimbursement of non-refundable compulsory course fees.",
        "Monthly maintenance allowance ranging from ₹300 to ₹1,200 depending on course category.",
        "Special allowances for disabled students (reader allowance, transport allowance)."
      ],
      hi: [
        "गैर-वापसीयोग्य अनिवार्य पाठ्यक्रम शुल्क की 100% प्रतिपूर्ति।",
        "पाठ्यक्रम की श्रेणी के आधार पर ₹300 से ₹1,200 तक का मासिक रखरखाव भत्ता।",
        "दिव्यांग छात्रों के लिए विशेष भत्ता (रीडर भत्ता, परिवहन भत्ता)।"
      ],
      ta: [
        "திருப்பிச் செலுத்தப்படாத கட்டாய கல்வி கட்டணத்தின் 100% திரும்பப் பெறலாம்.",
        "படிப்பின் வகையைப் பொறுத்து மாதம் ₹300 முதல் ₹1,200 வரை பராமரிப்பு உதவித்தொகை.",
        "மாற்றுத்திறனாளி மாணவர்களுக்கு சிறப்பு கொடுப்பனவுகள் (வாசிப்பாளர் மற்றும் போக்குவரத்து கொடுப்பனவு)."
      ],
      te: [
        "తిరిగి చెల్లించబడని నిర్బంధ కోర్సు ఫీజుల 100% రీఇంబర్స్‌మెంట్.",
        "కోర్సు రకాన్ని బట్టి నెలకు ₹300 నుండి ₹1,200 వరకు నిర్వహణ భత్యం లభిస్తుంది.",
        "దివ్యాంగ విద్యార్థులకు ప్రత్యేక రవాణా మరియు రీడర్ భత్యాలు లభిస్తాయి."
      ],
      es: [
        "Reembolso del 100% de las tarifas obligatorias de los cursos no reembolsables.",
        "Asignación de manutención mensual de ₹300 a ₹1,200 según el curso.",
        "Subsidios especiales para estudiantes con discapacidad."
      ]
    },
    documentsNeeded: ["aadhaar", "incomeCert", "communityCert"],
    steps: {
      en: [
        "Apply online on the National Scholarship Portal.",
        "Upload student profile photo, income certificate, caste certificate, and academic marksheet.",
        "Submit college verification form stamped by college principal.",
        "Wait for State Nodal Officer validation and DBT credit."
      ],
      hi: [
        "राष्ट्रीय छात्रवृत्ति पोर्टल पर ऑनलाइन आवेदन करें।",
        "छात्र प्रोफ़ाइल फोटो, आय प्रमाण पत्र, जाति प्रमाण पत्र और शैक्षणिक अंक पत्र अपलोड करें।",
        "कॉलेज प्राचार्य द्वारा सत्यापित कॉलेज सत्यापन फॉर्म जमा करें।",
        "राज्य नोडल अधिकारी के सत्यापन और डीबीटी क्रेडिट की प्रतीक्षा करें।"
      ],
      ta: [
        "தேசிய கல்வி உதவித்தொகை போர்ட்டலில் ஆன்லைனில் விண்ணப்பிக்கவும்.",
        "மாணவர் புகைப்படம், வருமான சான்றிதழ், சாதி சான்றிதழ் மற்றும் மதிப்பெண் பட்டியலை பதிவேற்றவும்.",
        "கல்லூரி முதல்வர் கையொப்பமிட்ட சரிபார்ப்பு படிவத்தை சமர்ப்பிக்கவும்.",
        "மாநில ஒருங்கிணைப்பு அலுவலரின் சரிபார்ப்பு மற்றும் வங்கி கணக்கில் பணம் வரவு வைக்கப்படும் வரை காத்திருக்கவும்."
      ],
      te: [
        "జాతీయ స్కాలర్‌షిప్ పోర్టల్ లో ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోండి.",
        "విద్యార్థి ఫోటో, ఆదాయ ధృవీకరణ పత్రం, కుల ధృవీకరణ పత్రం మరియు మార్కుల పత్రాన్ని అప్‌లోడ్ చేయండి.",
        "కళాశాల ప్రిన్సిపాల్ సంతకం చేసిన ధృవీకరణ పత్రాన్ని సమర్పించండి.",
        "రాష్ట్ర నోడல் అధికారి ధృవీకరణ మరియు నగదు బదిలీ కోసం వేచి ఉండండి."
      ],
      es: [
        "Solicite en línea en el Portal Nacional de Becas.",
        "Cargue la foto del estudiante, certificado de ingresos, certificado de casta y calificaciones académicas.",
        "Presente el formulario de verificación sellado por el director de su universidad.",
        "Espere la validación y el crédito bancario directo."
      ]
    },
    criteria: {
      studentRequired: true,
      maxIncome: 250000,
      minAge: 15
    }
  },
  {
    id: "national-means-merit",
    category: "education",
    officialLink: "https://scholarships.gov.in",
    title: {
      en: "National Means-cum-Merit Scholarship (NMMSS)",
      hi: "राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति योजना (NMMSS)",
      ta: "தேசிய வருவாய்வழி மற்றும் தகுதிவழிக் கல்வி உதவித்தொகை திட்டம்",
      te: "నేషనల్ మీన్స్-కమ్-మెరిట్ స్కాలర్‌షిప్ (NMMSS)",
      es: "Beca de Mérito y Recursos Económicos (NMMSS)"
    },
    desc: {
      en: "A centrally sponsored scheme that awards scholarships to meritorious students of economically weaker sections to arrest their drop-out at class 8 and encourage them to continue secondary stage education.",
      hi: "आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों को छात्रवृत्ति प्रदान करने के लिए एक केंद्र प्रायोजित योजना ताकि कक्षा 8 में उनकी पढ़ाई छूटने से रोकी जा सके और उन्हें माध्यमिक स्तर की शिक्षा जारी रखने के लिए प्रोत्साहित किया जा सके।",
      ta: "பொருளாதார ரீதியாக பின்தங்கிய மெரிட் மாணவர்களுக்கு எட்டாம் வகுப்போடு படிப்பை நிறுத்துவதை தவிர்த்து, மேல்நிலை கல்வியை தொடர ஊக்குவிக்கும் மத்திய அரசு நிதியுதவி திட்டம்.",
      te: "ఆర్థికంగా వెనుకబడిన ప్రతిభావంతులైన విద్యార్థులు ఎనిమిదవ తరగతి తర్వాత చదువును ఆపేయకుండా, ఉన్నత పాఠశాల విద్యను కొనసాగించేలా ప్రోత్సహించడానికి ఉద్దేశించిన కేంద్ర ప్రభుత్వ పథకం.",
      es: "Un esquema patrocinado por el gobierno central que otorga becas a estudiantes meritorios de secciones económicamente débiles para evitar la deserción escolar en la clase 8."
    },
    benefits: {
      en: [
        "Scholarship amount of ₹12,000 per annum (₹1,000 per month).",
        "Directly credited into the student's joint bank account with parents.",
        "Valid for classes 9 to 12 in state government, local body and government-aided schools."
      ],
      hi: [
        "₹12,000 प्रति वर्ष (₹1,000 प्रति माह) की छात्रवृत्ति राशि।",
        "माता-पिता के साथ छात्र के संयुक्त बैंक खाते में सीधे क्रेडिट।",
        "राज्य सरकार, स्थानीय निकाय और सरकारी सहायता प्राप्त स्कूलों में कक्षा 9 से 12 तक के लिए मान्य।"
      ],
      ta: [
        "ஆண்டுக்கு ₹12,000 கல்வி உதவித்தொகை (மாதம் ₹1,000 வீதம்) வழங்கப்படும்.",
        "மாணவர் மற்றும் பெற்றோரின் கூட்டு வங்கி கணக்கில் நேரடியாக வரவு வைக்கப்படும்.",
        "அரசு மற்றும் அரசு உதவி பெறும் பள்ளிகளில் 9 முதல் 12 ஆம் வகுப்பு வரை படிக்கும் மாணவர்களுக்கு பொருந்தும்."
      ],
      te: [
        "సంవత్సరానికి ₹12,000 (నెలకు ₹1,000) చొప్పున స్కాలర్‌షిప్ లభిస్తుంది.",
        "తల్లిదండ్రులతో కూడిన విద్యార్థి జాయింట్ బ్యాంక్ ఖాతాలో నేరుగా జమ చేయబడుతుంది.",
        "ప్రభుత్వ మరియు మున్సిపల్ పాఠశాలలలో 9 నుండి 12వ తరగతి చదువుతున్న విద్యార్థులకు వర్తిస్తుంది."
      ],
      es: [
        "Monto de la beca de ₹12,000 al año (₹1,000 al mes).",
        "Acreditado directamente en la cuenta bancaria conjunta del estudiante con los padres.",
        "Válido para las clases 9 a 12 en escuelas públicas y subvencionadas."
      ]
    },
    documentsNeeded: ["aadhaar", "incomeCert"],
    steps: {
      en: [
        "Appear in the State Level NMMSS Selection Test held in Class 8.",
        "Secure minimum qualifying marks (55% for General, 50% for SC/ST) in class 8 exam.",
        "Upon selection, register on the National Scholarship Portal.",
        "Submit annual renewals to continue the scholarship up to class 12."
      ],
      hi: [
        "कक्षा 8 में आयोजित राज्य स्तरीय NMMSS चयन परीक्षा में शामिल हों।",
        "कक्षा 8 की परीक्षा में न्यूनतम अर्हक अंक (सामान्य के लिए 55%, एससी/एसटी के लिए 50%) प्राप्त करें।",
        "चयन होने पर, राष्ट्रीय छात्रवृत्ति पोर्टल पर पंजीकरण करें।",
        "कक्षा 12 तक छात्रवृत्ति जारी रखने के लिए वार्षिक नवीनीकरण जमा करें।"
      ],
      ta: [
        "8-ஆம் வகுப்பில் நடத்தப்படும் மாநில அளவிலான NMMSS தேர்வு எழுத வேண்டும்.",
        "8-ஆம் வகுப்பு தேர்வில் குறைந்தபட்சம் 55% மதிப்பெண்கள் (SC/ST பிரிவினருக்கு 50%) பெற்றிருக்க வேண்டும்.",
        "தேர்வு செய்யப்பட்ட பிறகு, தேசிய கல்வி உதவித்தொகை போர்ட்டலில் பதிவு செய்யவும்.",
        "12-ஆம் வகுப்பு வரை உதவித்தொகை பெற ஆண்டுதோறும் புதுப்பிக்க வேண்டும்."
      ],
      te: [
        "8వ తరగతిలో రాష్ట్ర స్థాయి ఎన్‌ఎమ్‌ఎమ్‌ఎస్ఎస్ (NMMSS) పరీక్ష రాయాల్సి ఉంటుంది.",
        "8వ తరగతి పరీక్షలలో కనీసం 55% మార్కులు (SC/ST లకు 50%) సాధించాలి.",
        "ఎంపికైన తర్వాత, జాతీయ స్కాలర్‌షిప్ పోర్టల్ లో నమోదు చేసుకోవాలి.",
        "12వ తరగతి వరకు స్కాలర్‌షిప్ కొనసాగించడానికి ప్రతిసంవత్సరం రీన్యూవల్ చేయాలి."
      ],
      es: [
        "Rinda la prueba de selección NMMSS a nivel estatal en la clase 8.",
        "Obtenga las calificaciones mínimas de aprobación (55% general, 50% SC/ST).",
        "Tras la selección, regístrese en el Portal Nacional de Becas.",
        "Presente renovaciones anuales para continuar la beca hasta la clase 12."
      ]
    },
    criteria: {
      studentRequired: true,
      maxIncome: 350000,
      maxAge: 16
    }
  },
  {
    id: "old-age-pension",
    category: "seniors",
    officialLink: "https://nsap.nic.in",
    title: {
      en: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
      hi: "इंदीरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)",
      ta: "இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியத் திட்டம் (IGNOAPS)",
      te: "ఇందిరా గాంధీ జాతీయ వృద్ధాప్య పెన్షన్ పథకం (IGNOAPS)",
      es: "Pensión Nacional para el Adulto Mayor (IGNOAPS)"
    },
    desc: {
      en: "A social security scheme offering a monthly pension to senior citizens belonging to households below the poverty line (BPL).",
      hi: "गरीबी रेखा से नीचे (BPL) के परिवारों से संबंधित वरिष्ठ नागरिकों को मासिक पेंशन प्रदान करने वाली एक सामाजिक सुरक्षा योजना।",
      ta: "வறுமைக் கோட்டிற்கு கீழ் உள்ள (BPL) குடும்பங்களைச் சேர்ந்த முதியோர்களுக்கு மாதாந்திர ஓய்வூதியம் வழங்கும் சமூக பாதுகாப்புத் திட்டம்.",
      te: "దారిద్య్ర రేఖకు దిగువన (BPL) ఉన్న కుటుంబాలలోని వృద్ధులకు నెలవారీ పెన్షన్ అందించే సామాజిక భద్రతా పథకం.",
      es: "Un esquema de seguridad social que ofrece una pensión mensual a personas mayores de hogares por debajo de la línea de pobreza (BPL)."
    },
    benefits: {
      en: [
        "Monthly pension of ₹200 for beneficiaries between 60 and 79 years.",
        "Increased pension of ₹500 per month for beneficiaries aged 80 years and above.",
        "Directly deposited to bank account or post office account monthly."
      ],
      hi: [
        "60 से 79 वर्ष के बीच के लाभार्थियों के लिए ₹200 की मासिक पेंशन।",
        "80 वर्ष और उससे अधिक आयु के लाभार्थियों के लिए ₹500 प्रति माह की बढ़ी हुई पेंशन।",
        "बैंक खाते या डाकघर खाते में सीधे मासिक जमा।"
      ],
      ta: [
        "60 முதல் 79 வயதுடைய முதியோர்களுக்கு மாதம் ₹200 ஓய்வூதியம்.",
        "80 வயது மற்றும் அதற்கு மேற்பட்ட முதியோர்களுக்கு மாதம் ₹500 ஓய்வூதியம்.",
        "ஒவ்வொரு மாதமும் நேரடியாக வங்கி அல்லது அஞ்சலக கணக்கில் செலுத்தப்படும்."
      ],
      te: [
        "60 నుండి 79 సంవత్సరాల మధ్య వయస్సు ఉన్న లబ్ధిదారులకు నెలకు ₹200 పెన్షన్ లభిస్తుంది.",
        "80 సంవత్సరాలు నిండిన వృద్ధులకు నెలకు ₹500 పెన్షన్ లభిస్తుంది.",
        "ప్రతినెలా నేరుగా బ్యాంక్ లేదా పోస్టాఫీస్ ఖాతాలో నగదు జమ అవుతుంది."
      ],
      es: [
        "Pensión mensual de ₹200 para beneficiarios entre 60 y 79 años.",
        "Pensión de ₹500 al mes para beneficiarios de 80 años o más.",
        "Depositado directamente en su cuenta bancaria o cuenta postal mensualmente."
      ]
    },
    documentsNeeded: ["aadhaar", "bplCard", "incomeCert"],
    steps: {
      en: [
        "Collect the application form from the local Social Welfare Department, Gram Panchayat, or Municipality.",
        "Attach proof of age (Aadhaar/Voter ID) and BPL card certificate.",
        "Submit the form to the Block Development Officer (BDO) or Tahsildar.",
        "Verification by local panchayat/municipal committee."
      ],
      hi: [
        "स्थानीय समाज कल्याण विभाग, ग्राम पंचायत या नगर पालिका से आवेदन पत्र प्राप्त करें।",
        "आयु का प्रमाण (आधार/मतदाता पहचान पत्र) और बीपीएल कार्ड प्रमाण पत्र संलग्न करें।",
        "ब्लॉक विकास अधिकारी (BDO) या तहसीलदार को फॉर्म जमा करें।",
        "स्थानीय पंचायत/नगर पालिका समिति द्वारा सत्यापन किया जाएगा।"
      ],
      ta: [
        "வட்டார சமூக நலத்துறை அலுவலகம், கிராம ஊராட்சி அல்லது நகராட்சி அலுவலகத்தில் விண்ணப்பப் படிவத்தைப் பெறவும்.",
        "வயது சான்று (ஆதார்/வாக்காளர் அட்டை) மற்றும் பிபிஎல் அட்டை நகலை இணைக்கவும்.",
        "வட்டார வளர்ச்சி அலுவலர் (BDO) அல்லது வட்டாட்சியரிடம் (Tahsildar) சமர்ப்பிக்கவும்.",
        "ஊராட்சி அல்லது நகராட்சி குழுவினால் சரிபார்க்கப்பட்ட பின் ஓய்வூதியம் வழங்கப்படும்."
      ],
      te: [
        "స్థానిక సాంఘిక సంక్షేమ శాఖ, గ్రామ పంచాయతీ లేదా మున్సిపాలిటీ కార్యాలయం నుండి దరఖాస్తు ఫారమ్‌ను తీసుకోండి.",
        "వయస్సు ధృవీకరణ పత్రం (ఆధార్/ఓటర్ ఐడీ) మరియు బిపిఎల్ కార్డ్ కాపీని జతచేయండి.",
        "దరఖాస్తూను బ్లాక్ డెవలప్‌మెంట్ ఆఫీసర్ (BDO) లేదా తహశీల్దార్‌కు సమర్పించండి.",
        "స్థానిక పంచాయతీ/మున్సిపల్ అధికారులు తనిఖీ చేసిన తర్వాత పెన్షన్ మంజూరు అవుతుంది."
      ],
      es: [
        "Recoja el formulario de solicitud en el Departamento de Bienestar Social local, Gram Panchayat o Municipio.",
        "Adjunte prueba de edad (Aadhaar) y certificado de tarjeta BPL.",
        "Presente el formulario al Oficial de Desarrollo de Bloque (BDO) o Tahsildar.",
        "Espera la verificación del comité local."
      ]
    },
    criteria: {
      minAge: 60,
      bplRequired: true
    }
  },
  {
    id: "kalyana-lakshmi",
    category: "marriage",
    officialLink: "https://telangana.gov.in",
    title: {
      en: "Kalyana Lakshmi / Shaadi Mubarak Scheme",
      hi: "कल्याण लक्ष्मी / शादी मुबारक योजना",
      ta: "கல்யாண லட்சுமி / ஷாதி முபாரக் திட்டம்",
      te: "కల్యాణ లక్ష్మి / షాదీ ముబారక్ పథకం",
      es: "Esquema de Kalyana Lakshmi / Boda Mubarak"
    },
    desc: {
      en: "A welfare scheme providing one-time financial assistance for marriage to brides belonging to economically weaker sections.",
      hi: "आर्थिक रूप से कमजोर वर्गों की दुल्हनों को विवाह के लिए एकमुश्त वित्तीय सहायता प्रदान करने वाली एक कल्याणकारी योजना।",
      ta: "பொருளாதார ரீதியாக பின்தங்கிய ஏழைக் குடும்பப் பெண்களின் திருமண செலவுக்கு ஒருமுறை நிதியுதவி வழங்கும் தமிழக/மாநில அரசுத் திட்டம்.",
      te: "ఆధార్ కార్డు ద్వారా ఆర్థికంగా వెనుకబడిన కుటుంబాలకు చెందిన ఆడపిల్లల వివాహ నిమిత్తం ఒకేసారి ఆర్థిక సహాయం అందించే రాష్ట్ర సంక్షేమ పథకం.",
      es: "Un esquema de bienestar que brinda asistencia financiera única para el matrimonio de novias de secciones económicamente débiles."
    },
    benefits: {
      en: [
        "One-time financial assistance of ₹1,00,116 directly credited to the bride's mother's bank account.",
        "Prevents child marriages by enforcing age limits.",
        "Reduces the debt burden on poor families for marriage expenditures."
      ],
      hi: [
        "दुल्हन की मां के बैंक खाते में सीधे ₹1,00,116 की एकमुश्त वित्तीय सहायता।",
        "आयु सीमा लागू करके बाल विवाह को रोकता है।",
        "शादी के खर्चों के लिए गरीब परिवारों पर कर्ज के बोझ को कम करता है।"
      ],
      ta: [
        "மணமகளின் தாயாரின் வங்கி கணக்கில் ₹1,00,116 ஒருமுறை நிதியுதவியாக நேரடியாக செலுத்தப்படும்.",
        "வயது வரம்பு கட்டாயமாக்கப்படுவதன் மூலம் பாலின சமத்துவம் மற்றும் குழந்தை திருமணங்களை தடுக்கிறது.",
        "ஏழை குடும்பங்களுக்கு திருமண கடன் சுமையை குறைக்கிறது."
      ],
      te: [
        "ఆడపిల్ల వివాహం కొరకు పెళ్లికూతురు తల్లి బ్యాంక్ ఖాతాలో ఒకేసారి ₹1,00,116 జమ చేయబడుతుంది.",
        "వయస్సు పరిమితిని ఖచ్చితంగా అమలు చేయడం ద్వారా బాల్య వివాహాలను నివారిస్తుంది.",
        "పేద కుటుంబాలపై పెళ్లి ఖర్చుల అప్పుల భారాన్ని తగ్గిస్తుంది."
      ],
      es: [
        "Asistencia financiera única de ₹1,00,116 acreditada a la cuenta de la madre de la novia.",
        "Previene matrimonios infantiles al hacer cumplir los límites de edad.",
        "Reduce la carga de la deuda en familias de escasos recursos."
      ]
    },
    documentsNeeded: ["aadhaar", "incomeCert", "communityCert"],
    steps: {
      en: [
        "Apply online on the official state web portal prior to or within a month of marriage.",
        "Upload marriage invitation card, bride and groom photos, and residential proof.",
        "Provide bank passbook of the bride's mother.",
        "Revenue Divisional Officer (RDO) approves after verification."
      ],
      hi: [
        "विवाह से पहले या विवाह के एक महीने के भीतर आधिकारिक राज्य वेब पोर्टल पर ऑनलाइन आवेदन करें।",
        "शादी का निमंत्रण पत्र, दूल्हा-दुल्हन की तस्वीरें और आवासीय प्रमाण अपलोड करें।",
        "दुल्हन की मां की बैंक पासबुक प्रदान करें।",
        "सत्यापन के बाद राजस्व मंडल अधिकारी (RDO) मंजूरी देते हैं।"
      ],
      ta: [
        "திருமணத்திற்கு முன்னரோ அல்லது திருமணமான ஒரு மாதத்திற்குள்ளோ அதிகாரப்பூர்வ இணையதளத்தில் விண்ணப்பிக்கவும்.",
        "திருமண பத்திரிக்கை, மணமக்கள் புகைப்படம் மற்றும் முகவரி சான்றை பதிவேற்றவும்.",
        "மணமகளின் தாயாரின் வங்கி கணக்கு புத்தக நகலை சமர்ப்பிக்கவும்.",
        "வருவாய் கோட்டாட்சியர் (RDO) சரிபார்ப்புக்கு பிறகு நிதியுதவி வழங்கப்படும்."
      ],
      te: [
        "పెళ్లికి ముందుగా లేదా పెళ్లయిన నెల రోజులలోపు అధికారిక వెబ్‌సైట్ ద్వారా ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోవాలి.",
        "పెళ్లి పత్రిక, వధూవరుల ఫోటోలు మరియు నివాస ధృవీకరణ పత్రాలను అప్‌లోడ్ చేయాలి.",
        "పెళ్లికూతురు తల్లి బ్యాంక్ పాస్‌బుక్ కాపీని అందించాలి.",
        "రెవెన్యూ అధికారులు (RDO/తహశీల్దార్) క్షేత్రస్థాయి విచారణ చేసి ఆమోదిస్తారు."
      ],
      es: [
        "Solicite en línea en el portal oficial del estado antes o dentro del mes posterior a la boda.",
        "Cargue la tarjeta de invitación de boda, fotos de los novios y comprobante de domicilio.",
        "Proporcione la cuenta bancaria de la madre de la novia.",
        "El Oficial de Ingresos aprueba después de la verificación."
      ]
    },
    criteria: {
      marriageRequired: true,
      minAge: 18,
      genderRequired: "Female",
      maxIncome: 200000
    }
  },
  {
    id: "ayushman-bharat",
    category: "general",
    officialLink: "https://pmjay.gov.in",
    title: {
      en: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
      hi: "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)",
      ta: "ஆயுஷ்மான் பாரத் பிரதம மந்திரி ஜன் ஆரோக்கிய யோயனா (PM-JAY)",
      te: "ఆయుష్మాన్ భారత్ ప్రధాన మంత్రి జన్ ఆరోగ్య యోజన (PM-JAY)",
      es: "Seguro de Salud Ayushman Bharat (PM-JAY)"
    },
    desc: {
      en: "The largest health assurance scheme in the world, which aims to provide free health cover of up to ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
      hi: "दुनिया की सबसे बड़ी स्वास्थ्य आश्वासन योजना, जिसका उद्देश्य माध्यमिक और तृतीयक देखभाल अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का मुफ्त स्वास्थ्य कवर प्रदान करना है।",
      ta: "குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை இலவச மருத்துவ சிகிச்சை வழங்கும் உலகின் மிகப்பெரிய மருத்துவ காப்பீட்டுத் திட்டம்.",
      te: "ప్రపంచంలోనే అతిపెద్ద ఉచిత ఆరోగ్య భీమా పథకం, దీని ద్వారా ఒక కుటుంబానికి సంవత్సరానికి గరిష్టంగా ₹5 లక్షల వరకు ఉచిత వైద్య సేవలు లభిస్తాయి.",
      es: "El esquema de seguro médico más grande del mundo, cuyo objetivo es proporcionar cobertura médica gratuita de hasta ₹5 lakh por familia al año para hospitalización."
    },
    benefits: {
      en: [
        "Health cover of ₹5,00,000 per family per year.",
        "Cashless and paperless access to healthcare services at empaneled hospitals.",
        "Covers pre-existing diseases from day one of enrolment.",
        "Covers up to 3 days of pre-hospitalization and 15 days post-hospitalization expenses."
      ],
      hi: [
        "प्रति परिवार प्रति वर्ष ₹5,00,000 का स्वास्थ्य कवर।",
        "पैनल में शामिल अस्पतालों में स्वास्थ्य सेवाओं तक कैशलेस और पेपरलेस पहुंच।",
        "नामांकन के पहले दिन से ही पहले से मौजूद बीमारियों को कवर करता है।",
        "अस्पताल में भर्ती होने से 3 दिन पहले और भर्ती होने के 15 दिन बाद तक के खर्च को कवर करता है।"
      ],
      ta: [
        "ஒரு குடும்பத்திற்கு வருடத்திற்கு ₹5,00,000 வரை இலவச மருத்துவ காப்பீடு.",
        "அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் ரொக்கமில்லா (Cashless) சிகிச்சை வசதி.",
        "திட்டத்தில் இணைந்த முதல் நாளிலிருந்தே முன்பே உள்ள நோய்களுக்கும் சிகிச்சை அளிக்கப்படும்.",
        "மருத்துவமனையில் அனுமதிக்கப்படுவதற்கு 3 நாட்களுக்கு முன்பும், அதற்குப் பின் 15 நாட்களுக்கான செலவுகளும் சேரும்."
      ],
      te: [
        "సంవత్సరానికి ఒక కుటుంబానికి ₹5,00,000 వరకు ఉచిత వైద్య భీమా.",
        "గుర్తింపు పొందిన ఆసుపత్రులలో నగదు రహిత (Cashless) మరియు కాగిత రహిత వైద్య సేవలు.",
        "పథకంలో చేరిన మొదటి రోజు నుండి ఉన్న పాత వ్యాధులకు కూడా చికిత్స లభిస్తుంది.",
        "ఆసుపత్రిలో చేరడానికి 3 రోజుల ముందు మరియు డిశ్చార్జ్ అయిన 15 రోజుల తర్వాతి ఖర్చులు కూడా లభిస్తాయి."
      ],
      es: [
        "Cobertura de salud de ₹5,00,000 por familia al año.",
        "Acceso sin efectivo (Cashless) en hospitales registrados.",
        "Cubre enfermedades preexistentes desde el primer día de inscripción.",
        "Cubre hasta 3 días antes de la hospitalización y 15 días de gastos posteriores."
      ]
    },
    documentsNeeded: ["aadhaar", "rationCardType"],
    steps: {
      en: [
        "Check your eligibility on the PM-JAY portal using your mobile number or Ration Card (HHD Number).",
        "Visit a PM-JAY kiosk at an empaneled government/private hospital.",
        "Verify your identity with an Ayushman Mitra using Aadhaar card.",
        "Receive your Ayushman Card for cashless treatment access."
      ],
      hi: [
        "अपने मोबाइल नंबर या राशन कार्ड (HHD नंबर) का उपयोग करके पीएम-जेएवाई पोर्टल पर अपनी पात्रता की जांच करें।",
        "पैनल में शामिल सरकारी/निजी अस्पताल में पीएम-जेएवाई कियोस्क पर जाएं।",
        "आधार कार्ड का उपयोग करके आयुष्मान मित्र से अपनी पहचान सत्यापित करें।",
        "कैशलेस उपचार पहुंच के लिए अपना आयुष्मान कार्ड प्राप्त करें।"
      ],
      ta: [
        "உங்கள் மொபைல் எண் அல்லது குடும்ப அட்டையைப் பயன்படுத்தி PM-JAY இணையதளத்தில் உங்கள் தகுதியைச் சரிபார்க்கவும்.",
        "அங்கீகரிக்கப்பட்ட அரசு/தனியார் மருத்துவமனையில் உள்ள PM-JAY உதவி மையத்தை அணுகவும்.",
        "ஆதார் அட்டை மூலம் உங்கள் அடையாளத்தை ஆயுஷ்மான் மித்ராவிடம் சரிபார்க்கவும்.",
        "இலவச சிகிச்சையைப் பெற ஆயுஷ்மான் கார்டைப் பெற்றுக்கொள்ளவும்."
      ],
      te: [
        "మీ మొబైల్ నంబర్ లేదా రేషన్ కార్డ్ ఉపయోగించి పీఎం-జేఏవై పోర్టల్ లో మీ అర్హతను తనిఖీ చేసుకోండి.",
        "గుర్తింపు పొందిన ఏదైనా ఆసుపత్రిలోని పీఎం-జేఏవై సహాయ కేంద్రాన్ని సందర్శించండి.",
        "ఆధార్ కార్డ్ ఉపయోగించి ఆయుష్మాన్ మిత్ర వద్ద మీ గుర్తింపును ధృవీకరించుకోండి.",
        "ఉచిత చికిత్స కోసం మీ ఆయుష్మాన్ కార్డును పొందండి."
      ],
      es: [
        "Verifique su elegibilidad en el portal PM-JAY con su número de teléfono o Tarjeta de Racionamiento.",
        "Visite un quiosco PM-JAY en un hospital público o privado registrado.",
        "Verifique su identidad con un Ayushman Mitra utilizando su tarjeta Aadhaar.",
        "Reciba su tarjeta Ayushman para tratamiento gratuito."
      ]
    },
    criteria: {
      bplRequired: true,
      maxIncome: 250000
    }
  },
  {
    id: "balika-samridhi",
    category: "newborn",
    officialLink: "https://wcd.nic.in",
    title: {
      en: "Balika Samridhi Yojana",
      hi: "बालिका समृद्धि योजना",
      ta: "பாலிகா சம்ரிதி யோஜனா",
      te: "బాలికా సమృద్ధి యోజన",
      es: "Esquema Balika Samridhi (Fondo para Niñas)"
    },
    desc: {
      en: "A welfare scheme to support female newborns in families living below the poverty line (BPL), encouraging parents to educate their daughters.",
      hi: "गरीबी रेखा से नीचे (BPL) रहने वाले परिवारों में नवजात बालिकाओं की सहायता करने और माता-पिता को अपनी बेटियों को शिक्षित करने के लिए प्रोत्साहित करने की योजना।",
      ta: "வறுமைக் கோட்டிற்கு கீழ் (BPL) உள்ள குடும்பங்களில் பிறக்கும் பெண் குழந்தைகளின் கல்வி மற்றும் முன்னேற்றத்திற்காக வழங்கப்படும் அரசு நிதியுதவி திட்டம்.",
      te: "దారిద్య్ర రేఖకు దిగువన (BPL) ఉన్న కుటుంబాలలో జన్మించే ఆడపిల్లలకు వారి విద్యాభ్యాసాన్ని ప్రోత్సహించడానికి అందించే ప్రభుత్వ సంక్షేమ పథకం.",
      es: "Un esquema de bienestar para apoyar a niñas recién nacidas en familias BPL, alentando a los padres a educar a sus hijas."
    },
    benefits: {
      en: [
        "A post-birth cash grant of ₹500 paid to the mother on birth of a girl child.",
        "Annual scholarships from Class 1 (₹300) increasing up to Class 10 (₹1,000) for the girl child.",
        "The accumulated amount is deposited in an interest-bearing account and can be withdrawn when she reaches 18 years."
      ],
      hi: [
        "लड़की के जन्म पर मां को ₹500 का प्रसवोत्तर नकद अनुदान।",
        "लड़की के लिए कक्षा 1 (₹300) से शुरू होकर कक्षा 10 (₹1,000) तक की वार्षिक छात्रवृत्ति।",
        "संचित राशि ब्याज वाले खाते में जमा की जाती है और 18 वर्ष की होने पर निकाली जा सकती है।"
      ],
      ta: [
        "பெண் குழந்தை பிறந்தவுடன் தாய்க்கு ₹500 மகப்பேறுக்கு பிந்தைய நிதியுதவி வழங்கப்படும்.",
        "குழந்தைக்கு 1-ஆம் வகுப்பு முதல் (₹300) 10-ஆம் வகுப்பு வரை (₹1,000) ஆண்டுதோறும் கல்வி உதவித்தொகை வழங்கப்படும்.",
        "சேமிக்கப்பட்ட தொகை வட்டியுடன் 18 வயது நிறைவடைந்தவுடன் வழங்கப்படும்."
      ],
      te: [
        "ఆడపిల్ల జన్మించినప్పుడు తల్లికి ₹500 నగదు సహాయం లభిస్తుంది.",
        "ఆడపిల్ల విద్యాభ్యాసం కోసం 1వ తరగతి (₹300) నుండి 10వ తరగతి (నెలకు ₹1,000) వరకు వార్షిక స్కాలర్‌షిప్ లభిస్తుంది.",
        "ఈ నిధులు వడ్డీతో కూడిన ఖాతాలో డిపాజిట్ చేయబడి, ఆమెకు 18 ఏళ్లు నిండాక విత్ డ్రా చేసుకోవచ్చు."
      ],
      es: [
        "Una donación en efectivo después del parto de ₹500 pagada a la madre al nacer una niña.",
        "Becas anuales desde la Clase 1 (₹300) hasta la Clase 10 (₹1,000) para la niña.",
        "El monto acumulado se retira cuando ella cumple 18 años."
      ]
    },
    documentsNeeded: ["aadhaar", "bplCard", "newbornCert"],
    steps: {
      en: [
        "Fill out the application form available at Health Centres or local Anganwadi Centres.",
        "Provide birth certificate of the girl child and BPL details.",
        "Submit documents within one year of child's birth.",
        "A joint account will be opened under the girl child's name."
      ],
      hi: [
        "स्वास्थ्य केंद्रों या स्थानीय आंगनवाड़ी केंद्रों पर उपलब्ध आवेदन पत्र भरें।",
        "बालिका का जन्म प्रमाण पत्र और बीपीएल विवरण प्रदान करें।",
        "बच्चे के जन्म के एक वर्ष के भीतर दस्तावेज जमा करें।",
        "बालिका के नाम से एक संयुक्त खाता खोला जाएगा।"
      ],
      ta: [
        "சுகாதார நிலையங்கள் அல்லது உள்ளூர் அங்கன்வாடி மையங்களில் கிடைக்கும் விண்ணப்ப படிவத்தை நிரப்பவும்.",
        "பெண் குழந்தையின் பிறப்பு சான்றிதழ் மற்றும் பிபிஎல் கார்டு விவரங்களை வழங்கவும்.",
        "குழந்தை பிறந்து ஒரு வருடத்திற்குள் ஆவணங்களை சமர்ப்பிக்கவும்.",
        "குழந்தையின் பெயரில் கூட்டு வங்கி கணக்கு திறக்கப்படும்."
      ],
      te: [
        "ఆరోగ్య కేంద్రాలు లేదా స్థానిక అంగన్‌వాడీ కేంద్రాలలో లభించే దరఖాస్తు ఫారమ్‌ను పూరించండి.",
        "ఆడపిల్ల జనన ధృవీకరణ పత్రం మరియు బిపిఎల్ వివరాలను సమర్పించండి.",
        "పాప పుట్టిన ఏడాదిలోపు పత్రాలను సమర్పించాల్సి ఉంటుంది.",
        "ఆడపిల్ల పేరు మీద ఉమ్మడి బ్యాంక్ ఖాతా తెరవబడుతుంది."
      ],
      es: [
        "Complete el formulario disponible en los Centros de Salud o Centros Anganwadi locales.",
        "Proporcione el certificado de nacimiento de la niña y los detalles de BPL.",
        "Presente los documentos dentro del año posterior al nacimiento.",
        "Se abrirá una cuenta conjunta a nombre de la niña."
      ]
    },
    criteria: {
      genderRequired: "Female",
      newbornRequired: true,
      bplRequired: true
    }
  },
  {
    id: "vaya-vandana",
    category: "seniors",
    officialLink: "https://www.licindia.in",
    title: {
      en: "Pradhan Mantri Vaya Vandana Yojana (PMVVY)",
      hi: "प्रधानमंत्री वय वंदना योजना (PMVVY)",
      ta: "பிரதான் மந்திரி வய வந்தனா யோஜனா (PMVVY)",
      te: "ప్రధాన మంత్రి వయ వందన యోజన (PMVVY)",
      es: "Plan de Pensiones PMVVY para Adultos Mayores"
    },
    desc: {
      en: "A pension scheme exclusively for senior citizens aged 60 years and above, managed by Life Insurance Corporation (LIC), offering guaranteed payout rates.",
      hi: "60 वर्ष और उससे अधिक आयु के वरिष्ठ नागरिकों के लिए विशेष रूप से एक pension योजना, जिसे भारतीय जीवन बीमा निगम (LIC) द्वारा प्रबंधित किया जाता है और यह गारंटीकृत भुगतान दर प्रदान करती है।",
      ta: "60 வயது மற்றும் அதற்கு மேற்பட்ட முதியோர்களுக்கான பிரத்யேக ஓய்வூதியத் திட்டம், இது LIC நிறுவனத்தால் நிர்வகிக்கப்பட்டு, உத்தரவாதமான வட்டி விகிதத்தை வழங்குகிறது.",
      te: "60 సంవత్సరాలు పైబడిన వృద్ధుల కోసం ఉద్దేశించిన ప్రత్యేక పెన్షన్ పథకం. దీనిని భారతీయ జీవిత బీమా సంస్థ (LIC) నిర్వహిస్తుంది.",
      es: "Un plan de pensiones exclusivo para personas mayores de 60 años o más, administrado por LIC, que ofrece tasas de pago garantizadas."
    },
    benefits: {
      en: [
        "Guaranteed return of 7.40% per annum for a policy term of 10 years.",
        "Pension is payable at the end of each period, monthly, quarterly, half-yearly or yearly.",
        "Loan up to 75% of the purchase price is allowed after 3 policy years.",
        "Exempt from GST or service tax."
      ],
      hi: [
        "10 वर्ष की पॉलिसी अवधि के लिए 7.40% प्रति वर्ष का गारंटीकृत रिटर्न।",
        "पेंशन प्रत्येक अवधि के अंत में मासिक, त्रैमासिक, अर्धवार्षिक या वार्षिक देय है।",
        "पॉलिसी के 3 वर्ष बाद खरीद मूल्य का 75% तक ऋण लिया जा सकता है।",
        "जीएसटी या सेवा कर से छूट।"
      ],
      ta: [
        "10 ஆண்டுகளுக்கு ஆண்டுக்கு 7.40% உத்தரவாதமான வட்டி விகிதம் வழங்கப்படும்.",
        "ஓய்வூதியத்தை மாதந்தோறும், மூன்று மாதங்களுக்கு ஒருமுறை, அரையாண்டு அல்லது ஆண்டிற்கு ஒருமுறை பெறலாம்.",
        "3 ஆண்டுகளுக்கு பிறகு முதலீட்டு தொகையில் 75% வரை கடனுதவி பெறலாம்.",
        "GST அல்லது சேவை வரியிலிருந்து விலக்கு அளிக்கப்படுகிறது."
      ],
      te: [
        "10 సంవత్సరాల పాలసీ వ్యవధికి సంవత్సరానికి 7.40% గ్యారెంటీ రిటర్న్ లభిస్తుంది.",
        "లబ్ధిదారుడు పెన్షన్‌ను నెలవారీ, త్రైమాసిక, అర్ధ-సంవత్సర లేదా వార్షిక ప్రాతిపదికన పొందవచ్చు.",
        "3 సంవత్సరాల పాలసీ పూర్తయిన తర్వాత డిపాజిట్ ధరపై 75% వరకు రుణం పొందే వెసులుబాటు ఉంటుంది.",
        "ఈ పథకానికి జీఎస్టీ (GST) లేదా సేవా పన్ను నుండి మినహాయింపు ఉంటుంది."
      ],
      es: [
        "Rendimiento garantizado de 7.40% anual por un plazo de póliza de 10 años.",
        "La pensión se paga al final de cada período (mensual, trimestral, semestral o anual).",
        "Se permite un préstamo de hasta el 75% del precio de compra después de 3 años.",
        "Exento de impuestos o cargos de servicio."
      ]
    },
    documentsNeeded: ["aadhaar", "pan"],
    steps: {
      en: [
        "Apply online through the LIC India website or visit an LIC branch office.",
        "Invest a lump sum amount (min ₹1,56,000 for ₹1,000/month pension; max ₹15,00,000 for ₹9,250/month).",
        "Choose the pension payout frequency.",
        "Submit bank ECS mandate for direct pension credit."
      ],
      hi: [
        "एलआईसी इंडिया की वेबसाइट के माध्यम से ऑनलाइन आवेदन करें या एलआईसी शाखा कार्यालय में जाएं।",
        "एकमुश्त राशि का निवेश करें (न्यूनतम ₹1,00,000/माह पेंशन के लिए ₹1,56,000; अधिकतम ₹9,250/माह के लिए ₹15,00,000)।",
        "पेंशन भुगतान की आवृत्ति चुनें।",
        "सीधे पेंशन क्रेडिट के लिए बैंक ईसीएस जनादेश जमा करें।",
      ],
      ta: [
        "LIC இணையதளம் மூலம் ஆன்லைனில் விண்ணப்பிக்கலாம் அல்லது உள்ளூர் LIC கிளையை அணுகவும்.",
        "ஒரு குறிப்பிட்ட தொகையை முதலீடு செய்யவும் (குறைந்தது ₹1,56,000 முதலீடு செய்தால் மாதம் ₹1,000; அதிகபட்சமாக ₹15,00,000 முதலீடு செய்தால் மாதம் ₹9,250 ஓய்வூதியம் கிடைக்கும்).",
        "ஓய்வூதியம் பெறும் கால இடைவெளியை தேர்ந்தெடுக்கவும்.",
        "வங்கி நேரடி பரிமாற்றத்திற்கான படிவத்தை சமர்ப்பிக்கவும்."
      ],
      te: [
        "ఎల్ఐసీ వెబ్‌సైట్ ద్వారా ఆన్‌లైన్‌లో లేదా స్థానిక ఎల్ఐసీ కార్యాలయం ద్వారా దరఖాస్తు చేసుకోవచ్చు.",
        "ఒకేసారి నిర్ణీత మొత్తాన్ని డిపాజిట్ చేయాలి (నెలకు ₹1,000 పెన్షన్ కోసం కనీసం ₹1,56,000; నెలకు ₹9,250 పెన్షన్ కోసం గరిష్టంగా ₹15,00,000).",
        "పెన్షన్ పొందే వ్యవధిని ఎంచుకోండి.",
        "బ్యాంక్ ఖాతాకు పెన్షన్ లింక్ చేయడం కోసం ఈసీఎస్ పత్రాలను సమర్పించండి."
      ],
      es: [
        "Solicite en línea a través de la web de LIC India o visite una sucursal de LIC.",
        "Invierta una cantidad de dinero (mínimo ₹1,56,000 para pensión de ₹1,000/mes; máximo ₹15,00,000 para ₹9,250/mes).",
        "Elija la frecuencia de pago de la pensión.",
        "Presente el mandato bancario para el crédito directo de la pensión."
      ]
    },
    criteria: {
      minAge: 60
    }
  }
];
