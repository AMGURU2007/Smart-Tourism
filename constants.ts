
export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' }
];

export const UI_TRANSLATIONS: Record<string, any> = {
  en: {
    title: "Distributed Tourism Intelligence Platform",
    subtitle: "AI-powered smart tourism for crowd balance & cultural equity",
    selectState: "Select State / UT",
    selectLang: "Select Language",
    generate: "Generate Smart Itinerary",
    famous: "Famous Hubs",
    balanced: "Emerging Spots",
    hidden: "Hidden Gems",
    aiLogic: "AI Decision Engine Logic",
    crowdHeatmap: "Real-time Crowd Heatmap",
    equityBadge: "Cultural Equity Optimized",
    decongestion: "Decongestion Active",
    itinerary: "Itinerary",
    logic: "AI Logic",
    heatmap: "Heatmap"
  },
  hi: {
    title: "वितरित पर्यटन खुफिया मंच",
    subtitle: "भीड़ संतुलन और सांस्कृतिक समानता के लिए एआई-संचालित स्मार्ट पर्यटन",
    selectState: "राज्य / केंद्र शासित प्रदेश चुनें",
    selectLang: "भाषा चुनें",
    generate: "स्मार्ट यात्रा कार्यक्रम बनाएं",
    famous: "प्रसिद्ध केंद्र",
    balanced: "उभरते स्थान",
    hidden: "छिपे हुए रत्न",
    aiLogic: "एआई निर्णय इंजन तर्क",
    crowdHeatmap: "रीयल-टाइम भीड़ हीटमैप",
    equityBadge: "सांस्कृतिक समानता अनुकूलित",
    decongestion: "भीड़ कम करना सक्रिय",
    itinerary: "यात्रा कार्यक्रम",
    logic: "एआई तर्क",
    heatmap: "हीटमैप"
  },
  ta: {
    title: "விநியோகிக்கப்பட்ட சுற்றுலா நுண்ணறிவு தளம்",
    subtitle: "கூட்ட சமநிலை மற்றும் கலாச்சார சமத்துவத்திற்கான AI-இயங்கும் ஸ்மார்ட் சுற்றுலா",
    selectState: "மாநிலத்தைத் தேர்ந்தெடுக்கவும்",
    selectLang: "மொழியைத் தேர்ந்தெடுக்கவும்",
    generate: "ஸ்மார்ட் பயணத்திட்டத்தை உருவாக்கு",
    famous: "பிரபலமான மையங்கள்",
    balanced: "வளர்ந்து வரும் இடங்கள்",
    hidden: "மறைக்கப்பட்ட இடங்கள்",
    aiLogic: "AI முடிவு இயந்திர தர்க்கம்",
    crowdHeatmap: "நிகழ்நேர கூட்ட வெப்ப வரைபடம்",
    equityBadge: "கலாச்சார சமத்துவம் மேம்படுத்தப்பட்டது",
    decongestion: "கூட்ட நெரிசல் குறைப்பு செயலில் உள்ளது",
    itinerary: "பயணத்திட்டம்",
    logic: "AI தர்க்கம்",
    heatmap: "வெப்ப வரைபடம்"
  }
};

// Fixed error: Added missing INTEREST_CATEGORIES export
export const INTEREST_CATEGORIES = [
  { id: 'heritage', label: 'Heritage & Culture', icon: '🏛️' },
  { id: 'nature', label: 'Nature & Wildlife', icon: '🌲' },
  { id: 'spiritual', label: 'Spiritual', icon: '🕉️' },
  { id: 'adventure', label: 'Adventure', icon: '🧗' },
  { id: 'food', label: 'Culinary', icon: '🍛' },
  { id: 'arts', label: 'Arts & Craft', icon: '🎨' }
];

export const MOCK_STATE_DATA: Record<string, any> = {
  "Tamil Nadu": {
    districts: ["Madurai", "Chennai", "Thanjavur", "Kanyakumari"],
    destinations: [
      { id: 'tn1', name: { en: 'Meenakshi Amman Temple', hi: 'मीनाक्षी अम्मन मंदिर', ta: 'மீனாட்சி அம்மன் கோவில்' }, type: 'Famous', district: 'Madurai', crowdScore: 92 },
      { id: 'tn2', name: { en: 'Thiruparankundram', hi: 'तिरुपरनकुंद्रम', ta: 'திருப்பரங்குன்றம்' }, type: 'Moderate', district: 'Madurai', crowdScore: 45 },
      { id: 'tn3', name: { en: 'Jain Caves (Samunar Hills)', hi: 'जैन गुफाएं', ta: 'சமணர் மலை' }, type: 'Hidden', district: 'Madurai', crowdScore: 12 }
    ]
  },
  "Rajasthan": {
    districts: ["Jaipur", "Udaipur", "Jaisalmer", "Pushkar"],
    destinations: [
      { id: 'rj1', name: { en: 'Amer Fort', hi: 'आमेर किला', ta: 'ஆமர் கோட்டை' }, type: 'Famous', district: 'Jaipur', crowdScore: 88 },
      { id: 'rj2', name: { en: 'Nahargarh Biological Park', hi: 'नाहरगढ़ जैविक उद्यान', ta: 'நஹர்கர் உயிரியல் பூங்கா' }, type: 'Moderate', district: 'Jaipur', crowdScore: 35 },
      { id: 'rj3', name: { en: 'Panna Meena ka Kund', hi: 'पन्ना मीणा का कुंड', ta: 'பன்னா மீனா கா குண்ட்' }, type: 'Hidden', district: 'Jaipur', crowdScore: 15 }
    ]
  }
};

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi (UT)", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu & Kashmir (UT)", "Jharkhand", "Karnataka", "Kerala", "Ladakh (UT)", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];
