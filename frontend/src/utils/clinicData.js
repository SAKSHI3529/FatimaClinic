export const CLINIC_INFO = {
  name: "Fatima's General & Laser Skin Hair Clinic",
  shortName: "Fatima Clinic",
  tagline: "CONSULTATION | TREATMENT | CARE",
  phone: "8082569045",
  phoneAlt: "9892326765",
  phoneDisplay: "8082569045 | 9892326765",
  whatsapp: "+918082569045",
  email: "care@fatimaclinic.com",
  consultationFee: 800, // INR
  address: "Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai – 400102",
  city: "Jogeshwari West, Mumbai",
  timings: {
    morning: "11:30 AM - 3:00 PM (11:30 - 15:00)",
    evening: "7:30 PM - 11:30 PM (19:30 - 23:30)",
    display: "Morning: 11:30 AM - 3:00 PM | Evening: 7:30 PM - 11:30 PM"
  },
  workingHours: {
    weekdays: "Morning: 11:30 AM - 3:00 PM | Evening: 7:30 PM - 11:30 PM",
    sunday: "Morning: 11:30 AM - 3:00 PM (Prior Appointment Only)"
  },
  centres: [
    {
      id: "main-centre",
      type: "Main Consultation Centre",
      name: "Fatima's General & Laser Skin Hair Clinic",
      description: "Our primary consultation centre for General Medicine, Skin Care, Hair Treatments, Hair Transplant, PRP Therapy, Chemical Peels, Laser Hair Removal and Family Healthcare.",
      address: {
        line1: "Shop No. 1, Meadows Park CHS",
        line2: "Aqsa Masjid Road, Shastri Nagar",
        area: "Jogeshwari West, Mumbai – 400102"
      },
      phones: ["8082569045", "9892326765"],
      phonesDisplay: "8082569045 | 9892326765",
      timings: "Morning: 11:30 AM - 3:00 PM | Evening: 7:30 PM - 11:30 PM",
      mapQuery: "Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai 400102",
      isPrimary: true
    },
    {
      id: "ashmj-centre",
      type: "Also Consulting At",
      name: "ASHMJ Diagnostic & Daycare",
      description: "",
      address: {
        line1: "Shop No 2, Sunmeet Trade Point",
        line2: "SV Road, Amboli Naka",
        area: "Andheri (w), Mumbai 400058."
      },
      phones: [],
      phonesDisplay: "",
      timings: "",
      mapQuery: "Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri West, Mumbai 400058",
      isPrimary: false
    }
  ],
  social: {
    instagram: "https://instagram.com/fatimaclinic",
    facebook: "https://facebook.com/fatimaclinic",
    youtube: "https://youtube.com/@fatimaclinic"
  }
};

export const DOCTORS = [
  {
    id: "dr-parvez-shaikh",
    name: "Dr. Parvez Shaikh (MBBS)",
    role: "Chief Medical Consultant & Specialist",
    qualifications: "MBBS (GMC JJ Hospital, Mumbai)",
    experience: "10+ Years Experience | Former Ministry Hospital – KSA",
    bio: "Dr. Parvez Shaikh (MBBS) graduated from the prestigious Grant Medical College & Sir J.J. Group of Hospitals, Mumbai. With over a decade of clinical experience, including prestigious service at the Ministry Hospital in the Kingdom of Saudi Arabia (KSA), Dr. Shaikh specializes in comprehensive General Medicine, Diabetes Care, Thyroid Management, and advanced Skin & Hair treatments.",
    image: "/images/dr-parvez-shaikh.jpg",
    mmcRegNo: "2002/09/3343",
    specialties: [
      "General Medicine",
      "Diabetes Care",
      "Thyroid Management",
      "Skin & Hair Treatments",
      "Hair Transplant & PRP Therapy",
      "Chemical Peels & Laser Hair Removal",
      "Family Healthcare"
    ],
    centres: [
      "Fatima's General & Laser Skin Hair Clinic (Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai)",
      "ASHMJ Diagnostic & Daycare (Shop No 2, Sunmeet Trade Point, SV Road, Amboli Naka, Andheri (w), Mumbai 400058.)"
    ]
  }
];

export const CERTIFICATES = [
  {
    id: "mmc-smart-card",
    title: "MMC Smart Doctor ID & Live QR Verification",
    shortTitle: "MMC QR Doctor ID",
    category: "Digital State Verification",
    regNo: "MMC Reg: 2002093343",
    year: "Live Verified Active",
    issuedBy: "Maharashtra Medical Council (KYD Initiative)",
    image: "/certificates/mmc-doctor-id-card.jpg",
    alt: "Maharashtra Medical Council Smart ID Card - Dr. Parvez Shaikh",
    verifyUrl: "https://kyd.co.in/mmc/PARVEZ-SHAIKH/6aas9087e7f54fa0bfcdb890",
    description: "Government-authorized 'Know Your Doctor' verification card featuring an official QR code linked directly to the live state registry database of the Maharashtra Medical Council.",
    highlight: "Scan QR code or click verify link to review real-time state council registration status."
  }
];

export const TREATMENTS = [
  // {
  //   id: "laser-hair-removal",
  //   slug: "laser-hair-removal",
  //   name: "Laser Hair Removal",
  //   category: "Laser Treatments",
  //   shortDesc: "Triple-wavelength cooling laser system providing permanent reduction across all skin tones with maximum comfort.",
  //   fullDesc: "Our medical-grade Laser Hair Removal protocol uses integrated 755nm Alexandrite, 808nm Diode, and 1064nm Nd:YAG wavelengths combined with contact sapphire cooling. This permits safe, efficacious follicle coagulation for fine and coarse hair while safeguarding epidermal melanin.",
  //   heroImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
  //   duration: "30 - 60 mins per session",
  //   downtime: "None (zero downtime)",
  //   sessionsRecommended: "6 - 8 sessions spaced 4-6 weeks apart",
  //   priceRange: "₹2,500 - ₹12,000 per session depending on area",
  //   benefits: [
  //     "FDA-cleared cooling technology prevents thermal discomfort",
  //     "Noticeable 85-90% permanent follicle reduction",
  //     "Treats ingrown hairs (folliculitis) effectively",
  //     "Safe for fair to deep melanin-rich complexions"
  //   ],
  //   suitability: "Suitable for men and women wanting long-term elimination of unwanted facial or body hair.",
  //   faqs: [
  //     {
  //       question: "Is laser hair removal painful at Fatima Clinic?",
  //       answer: "Our machines feature continuous -5°C sapphire crystal cooling that numbs the skin on contact. Most patients describe the sensation as a light tingling snap, significantly more comfortable than waxing or threading."
  //     },
  //     {
  //       question: "How should I prepare for my laser session?",
  //       answer: "Shave the treatment area 24 hours prior. Avoid direct sun exposure, waxing, or bleaching for 2 weeks before your appointment."
  //     }
  //   ]
  // },
  // {
  //   id: "skin-treatments",
  //   slug: "skin-treatments",
  //   name: "Clinical Skin & Acne Treatments",
  //   category: "Skin Treatments",
  //   shortDesc: "Medical protocols for active cystic acne, rosacea, open pores, and uneven skin texture.",
  //   fullDesc: "Under Dr. Parvez Shaikh's medical direction, skin therapies treat both acute symptoms and underlying epidermal barrier dysfunctions. We combine prescription topical protocols, comedone extractions, blue light phototherapy, and carbon laser peel treatments to eliminate P. acnes bacteria and restore smooth texture.",
  //   heroImage: "https://images.unsplash.com/photo-1512290900672-1f55b9e59a60?auto=format&fit=crop&w=1200&q=80",
  //   duration: "45 - 60 mins",
  //   downtime: "Mild redness for 2-4 hours",
  //   sessionsRecommended: "4 - 6 sessions for active acne resolution",
  //   priceRange: "₹2,000 - ₹4,500 per session",
  //   benefits: [
  //     "Rapidly reduces active inflammatory papules and cysts",
  //     "Regulates excess sebum production",
  //     "Minimizes enlarged facial pores",
  //     "Prevents post-inflammatory hyperpigmentation (PIH)"
  //   ],
  //   suitability: "Ideal for teens and adults struggling with persistent breakouts, oily skin, or redness.",
  //   faqs: [
  //     {
  //       question: "Will the acne return after treatment?",
  //       answer: "Our comprehensive protocol includes a post-treatment medical maintenance regimen that keeps follicular turnover balanced, preventing recurrence."
  //     }
  //   ]
  // },
  // {
  //   id: "chemical-peels",
  //   slug: "chemical-peels",
  //   name: "Medical Chemical Peels",
  //   category: "Skin Treatments",
  //   shortDesc: "Dermatological exfoliation with Salicylic, Glycolic, Mandelic, and TCA peels for clarity and radiance.",
  //   fullDesc: "Medical chemical peels involve controlled application of dermatological peeling agents to accelerate epidermal cell renewal. We offer customized concentrations tailored to melasma, sun spots, dullness, and acne scarring with predictable, safe outcomes.",
  //   heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
  //   duration: "30 - 45 mins",
  //   downtime: "1 - 3 days of mild micro-flaking",
  //   sessionsRecommended: "3 - 5 sessions spaced 3 weeks apart",
  //   priceRange: "₹2,200 - ₹5,000 per session",
  //   benefits: [
  //     "Fades stubborn epidermal melasma and tanning",
  //     "Smooths skin roughness and crepey texture",
  //     "Stimulates natural hyaluronic acid production",
  //     "Instantly reveals luminous, glowing complexion"
  //   ],
  //   suitability: "Recommended for uneven tone, dull complexions, sun damage, and surface acne scarring.",
  //   faqs: [
  //     {
  //       question: "Will my skin peel off in large sheets?",
  //       answer: "No. Modern medical peels cause microscopic desquamation rather than harsh peeling, allowing you to resume normal activities with sunscreen."
  //     }
  //   ]
  // },
  // {
  //   id: "prp-treatments",
  //   slug: "prp-treatments",
  //   name: "PRP Treatments (Platelet-Rich Plasma)",
  //   category: "PRP Treatments",
  //   shortDesc: "Autologous growth factor therapy for cellular facial rejuvenation, microneedling, and collagen renewal.",
  //   fullDesc: "Platelet-Rich Plasma (PRP) utilizes high-concentration bioactive platelets harvested from your own blood. Rich in PDGF, VEGF, and TGF-beta growth factors, PRP is micro-injected into the dermis to stimulate dormant fibroblasts, diminish fine lines, and heal atrophic acne scars naturally.",
  //   heroImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
  //   duration: "60 mins (includes numbing)",
  //   downtime: "24 - 48 hours mild swelling/erythema",
  //   sessionsRecommended: "3 - 4 sessions spaced 4 weeks apart",
  //   priceRange: "₹4,500 - ₹9,000 per session",
  //   benefits: [
  //     "100% natural, biocompatible autologous therapy",
  //     "Increases dermal collagen and elastin thickness",
  //     "Significantly improves under-eye dark hollows and fine wrinkles",
  //     "Synergizes with microneedling for deep acne scar elevation"
  //   ],
  //   suitability: "Patients seeking natural anti-aging, texture improvement, and scar remodeling without synthetic foreign fillers.",
  //   faqs: [
  //     {
  //       question: "How soon do I see results from PRP?",
  //       answer: "Collagen synthesis takes approximately 3 to 4 weeks. Patients notice enhanced skin glow and firmness within one month, with cumulative improvements over subsequent sessions."
  //     }
  //   ]
  // },
  // {
  //   id: "hair-fall-treatment",
  //   slug: "hair-fall-treatment",
  //   name: "Hair Fall & Scalp Rejuvenation",
  //   category: "Hair Treatments",
  //   shortDesc: "Comprehensive trichology diagnostics, scalp mesotherapy, and PRP to arrest hair thinning.",
  //   fullDesc: "Hair thinning requires clinical investigation into hormonal, nutritional, and genetic contributors. Our protocol combines digital trichoscopy, prescription DHT blockers/minoxidil compounding, and scalp PRP growth factor micro-infusions to reactivate dormant hair follicles.",
  //   heroImage: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
  //   duration: "45 mins",
  //   downtime: "None (zero downtime)",
  //   sessionsRecommended: "4 - 6 sessions followed by maintenance",
  //   priceRange: "₹3,500 - ₹7,000 per session",
  //   benefits: [
  //     "Halts active telogen effluvium and hair shedding",
  //     "Thickens miniaturized follicular shafts",
  //     "Nourishes hair roots with peptide cocktails",
  //     "Improves scalp blood micro-circulation"
  //   ],
  //   suitability: "Men and women noticing excessive hair fall, widening parting, or crown thinning.",
  //   faqs: [
  //     {
  //       question: "Can PRP re-grow hair in completely bald areas?",
  //       answer: "PRP reactivates dormant, miniaturized follicles. In areas where follicles have been completely fibrosed and absent for years, a hair transplant is the medically appropriate solution."
  //     }
  //   ]
  // },
  // {
  //   id: "hair-transplant",
  //   slug: "hair-transplant",
  //   name: "FUE Hair Transplantation",
  //   category: "Hair Treatments",
  //   shortDesc: "Painless Follicular Unit Extraction with natural angle implantation for permanent hairline restoration.",
  //   fullDesc: "Performed by Dr. Adnan and our specialized surgical team, FUE extracts individual healthy follicular units from the donor occipital area using micro-punches (0.75mm - 0.9mm). Grafts are kept in chilled bio-solutions and implanted following your facial golden ratio for dense, undetectable results.",
  //   heroImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80",
  //   duration: "4 - 7 hours (outpatient day procedure)",
  //   downtime: "5 - 7 days for micro-crust detachment",
  //   sessionsRecommended: "1 procedure (1,500 to 4,000 grafts)",
  //   priceRange: "Customized quote based on graft count",
  //   benefits: [
  //     "Permanent, natural growing hair that you can cut and style",
  //     "Minimally invasive micro-punch leaves no linear surgical scar",
  //     "Natural hairline angle and directional density placement",
  //     "Performed under gentle local anesthesia with zero hospital stay"
  //   ],
  //   suitability: "Patients with androgenetic alopecia, receding temple hair lines, or crown baldness with adequate donor hair.",
  //   faqs: [
  //     {
  //       question: "When does the transplanted hair start growing?",
  //       answer: "Transplanted hairs enter a resting phase and shed within 3-4 weeks (shock loss). New permanent hairs sprout by month 3-4, with full final density visible between 9 and 12 months."
  //     }
  //   ]
  // },
  // {
  //   id: "general-healthcare",
  //   slug: "general-healthcare",
  //   name: "General Healthcare & Dermatological Consultation",
  //   category: "General Healthcare",
  //   shortDesc: "In-depth dermoscopy diagnostics, full-body mole mapping, eczema, psoriasis, and allergy assessments.",
  //   fullDesc: "Not all skin concerns are aesthetic. We provide evidence-based medical diagnostics for chronic dermatoses, fungal infections, eczema, psoriasis, vitiligo, and suspicious mole surveillance using cross-polarized dermatoscopy.",
  //   heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
  //   duration: "30 - 45 mins",
  //   downtime: "None",
  //   sessionsRecommended: "Initial consult + follow-up as advised",
  //   priceRange: "₹800 consultation fee",
  //   benefits: [
  //     "Accurate microscopic dermatoscopic diagnosis",
  //     "Evidence-based oral and topical pharmacology",
  //     "Routine screening for cutaneous lesions",
  //     "Patient education on gentle daily barrier care"
  //   ],
  //   suitability: "Anyone experiencing itchy rashes, unexplained skin lesions, suspicious moles, or chronic skin disorders.",
  //   faqs: [
  //     {
  //       question: "Is the consultation fee adjustable against treatments?",
  //       answer: "Yes, if you proceed with a specialized procedure on the day of your consultation, your initial consultation fee is adjusted into the treatment invoice."
  //     }
  //   ]
  // }


  // ==========================================
  // 1. SKIN & LASER TREATMENTS
  // ==========================================

  {
    id: "laser-hair-removal",
    slug: "laser-hair-removal",
    name: "Laser Hair Reduction",
    category: "Laser Treatments",
    shortDesc:
      "Professional laser hair reduction treatment for unwanted facial and body hair.",
    fullDesc:
      "Laser Hair Removal is a treatment designed to reduce unwanted hair by directing controlled laser energy towards hair follicles. The treatment area, skin type, hair characteristics and suitable laser settings are assessed during consultation.",
    heroImage: "/treatments/laser-hair-removal.jpg",
    duration: "Varies depending on the treatment area",
    downtime: "Depends on individual skin response",
    sessionsRecommended:
      "Multiple sessions may be required depending on hair growth and individual assessment.",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Helps reduce unwanted facial and body hair",
      "Can provide longer-lasting hair reduction",
      "Can be performed on selected treatment areas",
      "Treatment settings can be adjusted following skin assessment"
    ],
    suitability:
      "For individuals seeking professional treatment for unwanted hair. A consultation is required to assess skin type, hair characteristics and suitability.",
    faqs: [
      {
        question: "Is laser hair removal painful?",
        answer:
          "Patients may experience mild discomfort or a snapping sensation during treatment. The experience varies depending on the treatment area and individual sensitivity."
      },
      {
        question: "How many sessions are required?",
        answer:
          "Multiple sessions are generally needed. The recommended schedule depends on the treatment area, hair growth cycle and individual response."
      },
      {
        question: "Can all skin types undergo laser hair removal?",
        answer:
          "Suitability depends on the laser technology and individual skin characteristics. A professional skin assessment is recommended before treatment."
      }
    ]
  },

  {
    id: "skin-treatments",
    slug: "skin-treatments",
    name: "Skin Treatments",
    category: "Skin Treatments",
    shortDesc:
      "Personalized skincare treatments for acne, pigmentation, dullness and other common skin concerns.",
    fullDesc:
      "Fatima Clinic offers skin-focused consultation and treatment for various skin concerns. Treatment recommendations are based on an assessment of the patient's skin condition, medical history and individual skincare requirements.",
    heroImage: "/treatments/skin-treatments.jpg",
    duration: "Depends on the selected procedure",
    downtime: "Depends on the treatment performed",
    sessionsRecommended:
      "Determined after consultation and skin assessment",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Addresses different skin-related concerns",
      "Personalized treatment recommendations",
      "Supports an appropriate skincare routine",
      "Treatment options based on individual skin assessment"
    ],
    suitability:
      "Individuals experiencing acne, pigmentation, dull skin, uneven skin tone or other skin concerns. A professional consultation is recommended.",
    faqs: [
      {
        question: "What skin concerns can be treated?",
        answer:
          "Skin consultation may cover acne, pigmentation, dullness, uneven skin tone and other concerns. The suitable treatment depends on the diagnosis."
      },
      {
        question: "How do I choose the right skin treatment?",
        answer:
          "A consultation helps assess your skin condition and identify appropriate treatment options."
      }
    ]
  },

  {
    id: "chemical-peel",
    slug: "chemical-peel",
    name: "Chemical Peel",
    category: "Skin Treatments",
    shortDesc:
      "A professional exfoliation treatment designed to improve skin texture and address selected skin concerns.",
    fullDesc:
      "Chemical peeling involves applying a selected chemical solution to the skin to promote controlled exfoliation. The type and strength of the peel are selected according to the patient's skin condition and professional assessment.",
    heroImage: "/treatments/chemical-peel.jpg",
    duration: "To be confirmed based on peel type",
    downtime: "May vary depending on peel strength and skin response",
    sessionsRecommended:
      "Determined according to skin condition and selected peel",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Helps improve uneven skin texture",
      "May help address selected pigmentation concerns",
      "Can support acne-related skincare management",
      "Promotes controlled exfoliation of the skin"
    ],
    suitability:
      "Individuals seeking professional treatment for selected skin concerns. A skin assessment is necessary to determine suitability and peel strength.",
    faqs: [
      {
        question: "What happens during a chemical peel?",
        answer:
          "A selected chemical solution is applied to the skin for a controlled period and then removed according to the procedure protocol."
      },
      {
        question: "Will my skin peel after treatment?",
        answer:
          "Some chemical peels cause visible peeling, while others produce minimal visible exfoliation. This depends on the formulation and treatment strength."
      },
      {
        question: "Is aftercare important?",
        answer:
          "Yes. Following the recommended skincare routine and sun-protection instructions is important after treatment."
      }
    ]
  },

  {
    id: "carbon-laser-facial",
    slug: "carbon-laser-facial",
    name: "Carbon Laser Facial",
    category: "Laser Treatments",
    shortDesc:
      "A laser-based facial procedure designed to exfoliate the skin and address selected cosmetic skin concerns.",
    fullDesc:
      "Carbon Laser Facial is a cosmetic procedure that uses a carbon-based preparation along with laser technology. The procedure is performed following an assessment of skin type and treatment suitability.",
    heroImage: "/treatments/carbon-laser.jpg",
    duration: "To be confirmed by clinic",
    downtime: "Varies depending on individual skin response",
    sessionsRecommended:
      "Based on skin condition and professional recommendation",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Supports removal of surface impurities",
      "May improve the appearance of skin texture",
      "Addresses selected cosmetic skin concerns",
      "Provides a professional facial treatment option"
    ],
    suitability:
      "Individuals interested in laser-based facial treatments. Consultation is required to assess skin sensitivity and suitability.",
    faqs: [
      {
        question: "What is a Carbon Laser Facial?",
        answer:
          "It is a cosmetic facial procedure combining a carbon-based preparation with laser treatment."
      },
      {
        question: "Is there any recovery time?",
        answer:
          "Recovery varies depending on individual skin response. Follow the clinic's post-treatment instructions."
      }
    ]
  },

  // {
  //   id: "hydra-facial",
  //   slug: "hydra-facial",
  //   name: "14-Step Hydra Facial",
  //   category: "Skin Treatments",
  //   shortDesc:
  //     "Advanced 14-step clinical procedure combining deep cleansing, exfoliation, ultrasound infusion, RF skin tightening, and medical LED light therapy.",
  //   fullDesc:
  //     "Our 14-step Hydra Facial is an advanced medical-grade aesthetic treatment designed for complete dermal rejuvenation. Utilizing the multi-probe AquaSkin platform under clinical direction, this comprehensive protocol thoroughly exfoliates congested pores, infuses bioactive hydration serums, stimulates collagen via radiofrequency, and finishes with LED phototherapy for an instantly radiant, smoother complexion with zero downtime.",
  //   heroImage: "/treatments/hydra-facial.jpg",
  //   duration: "60 - 75 mins",
  //   downtime: "None (Zero downtime, instant glass-skin glow)",
  //   sessionsRecommended:
  //     "Monthly maintenance or as a pre-event revitalization protocol",
  //   priceRange: "Consultation & booking available on request",
  //   benefits: [
  //     "Deep cleansing & pore unclogging",
  //     "Hydration boost & barrier nourishment",
  //     "Smoother-looking, refined skin texture",
  //     "Brighter, visibly refreshed complexion glow",
  //     "Non-invasive, comfortable procedure with zero downtime",
  //     "Targeted RF collagen tightening & lymphatic drainage"
  //   ],
  //   fourteenSteps: [
  //     { step: 1, name: "Girl Line", desc: "Jawline & facial contouring" },
  //     { step: 2, name: "Abrasion", desc: "Hydro-dermabrasion deep exfoliation" },
  //     { step: 3, name: "Ultra Sound", desc: "Deep cellular nutrient infusion" },
  //     { step: 4, name: "Cold Hammer", desc: "Cryo-soothing & pore tightening" },
  //     { step: 5, name: "Shovel", desc: "Ultrasonic blackhead skin scrubber" },
  //     { step: 6, name: "Ultra Sound Eye", desc: "Peri-orbital dark circle care" },
  //     { step: 7, name: "RF", desc: "Radio frequency collagen stimulation" },
  //     { step: 8, name: "Spray Gun", desc: "High-pressure oxygen nutrient mist" },
  //     { step: 9, name: "Magic Ball", desc: "Bio-microcurrent lymphatic lifting" },
  //     { step: 10, name: "Bubble Pen", desc: "Vacuum vortex follicle extraction" },
  //     { step: 11, name: "HF", desc: "High-frequency anti-bacterial ozone" },
  //     { step: 12, name: "LED Mask", desc: "Medical chromotherapy rejuvenation" },
  //     { step: 13, name: "Oxygeno Handle", desc: "Bohr effect epidermal oxygenation" },
  //     { step: 14, name: "Diamond Derma Abrasion", desc: "Micro-crystal surface polishing" }
  //   ],
  //   suitability:
  //     "Suitable for all skin types seeking intensive hydration, comedone extraction, anti-dullness, and non-invasive facial rejuvenation. Ideal before special occasions or as a monthly skin health routine.",
  //   faqs: [
  //     {
  //       question: "What are the 14 steps of the Hydra Facial?",
  //       answer:
  //         "The 14 steps include Girl Line contouring, Hydro-abrasion, Ultra Sound infusion, Cold Hammer tightening, Ultrasonic Shovel scrubbing, Eye Ultra Sound, RF tightening, Oxygen Spray Gun, Magic Ball drainage, Bubble Pen extraction, High-Frequency ozone purification, Medical LED Mask, Oxygeno Handle oxygenation, and Diamond Micro-dermabrasion."
  //     },
  //     {
  //       question: "Is there any pain or downtime after the 14-Step Hydra Facial?",
  //       answer:
  //         "No. The treatment is gentle, refreshing, and completely non-invasive. You can immediately return to work or social events with a luminous, dewy complexion."
  //     },
  //     {
  //       question: "How soon do I see results?",
  //       answer:
  //         "Results are visible immediately after the session. Pores appear unclogged, skin texture is noticeably smoother, and skin hydration is significantly elevated."
  //     }
  //   ]
  // },

  // ==========================================
  // 2. HAIR RESTORATION
  // ==========================================

  {
    id: "hair-fall-treatment",
    slug: "hair-fall-treatment",
    name: "Hair Fall Treatment",
    category: "Hair Treatments",
    shortDesc:
      "Professional consultation and treatment options for hair fall, thinning and scalp-related concerns.",
    fullDesc:
      "Hair Fall Treatment focuses on evaluating hair loss, thinning and related scalp concerns. The treatment approach depends on identifying possible contributing factors and assessing the patient's hair and scalp condition.",
    heroImage: "/treatments/hair-fall-treatment.jpg",
    duration: "Depends on consultation and selected treatment",
    downtime: "Depends on the recommended procedure",
    sessionsRecommended:
      "Based on the underlying cause and treatment plan",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Helps identify possible causes of hair fall",
      "Supports personalized hair-care planning",
      "Addresses selected scalp and hair concerns",
      "Provides professional hair and scalp assessment"
    ],
    suitability:
      "Individuals experiencing excessive hair shedding, hair thinning or scalp-related concerns.",
    faqs: [
      {
        question: "What causes hair fall?",
        answer:
          "Hair fall can have several contributing factors, including genetics, hormonal changes, nutritional factors and scalp conditions. A professional assessment helps identify possible causes."
      },
      {
        question: "Can hair fall be treated?",
        answer:
          "Treatment depends on the underlying cause. A doctor can recommend appropriate options after examining the hair and scalp."
      }
    ]
  },

  {
    id: "prp-therapy",
    slug: "prp-therapy",
    name: "PRP Therapy (Hair & Skin)",
    category: "PRP Treatments",
    shortDesc:
      "Platelet-Rich Plasma therapy offered for selected hair and skin-related concerns.",
    fullDesc:
      "Platelet-Rich Plasma (PRP) therapy involves collecting a blood sample, processing it to concentrate platelets and using the prepared plasma for an appropriate clinical procedure. PRP may be considered for selected hair and skin concerns following professional assessment.",
    heroImage: "/treatments/prp-therapy.jpg",
    duration: "To be confirmed by clinic",
    downtime: "May include temporary redness, swelling or tenderness",
    sessionsRecommended:
      "Depends on the treatment area and individual assessment",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Uses a preparation derived from the patient's own blood",
      "Can be considered for selected hair concerns",
      "Can be considered for selected skin procedures",
      "Treatment planning is based on individual assessment"
    ],
    suitability:
      "Selected individuals seeking PRP-based hair or skin procedures. Medical history and suitability must be reviewed before treatment.",
    faqs: [
      {
        question: "What does PRP stand for?",
        answer:
          "PRP stands for Platelet-Rich Plasma. It is prepared from a patient's own blood using a processing procedure."
      },
      {
        question: "Can PRP be used for both hair and skin?",
        answer:
          "PRP has applications in selected hair and skin procedures. The appropriate application depends on professional assessment."
      },
      {
        question: "Are there any side effects?",
        answer:
          "Temporary redness, swelling, tenderness or bruising may occur. Discuss potential risks with the treating doctor."
      }
    ]
  },

  {
    id: "hair-transplant",
    slug: "hair-transplant",
    name: "Hair Transplant",
    category: "Hair Treatments",
    shortDesc:
      "A surgical hair restoration procedure involving the transfer of hair follicles to selected areas.",
    fullDesc:
      "Hair transplantation is a surgical procedure in which hair follicles are taken from a donor area and transferred to areas experiencing hair loss. The procedure, expected outcome and suitability depend on donor hair availability and individual assessment.",
    heroImage: "/treatments/hair-transplant.jpg",
    duration: "To be confirmed by the treating specialist",
    downtime: "Recovery varies depending on the surgical technique",
    sessionsRecommended:
      "Depends on the extent of hair loss and treatment plan",
    priceRange: "To be confirmed after consultation",
    benefits: [
      "Offers a surgical hair restoration option",
      "Uses hair follicles from a donor area",
      "Treatment planning can be individualized",
      "May address selected patterns of hair loss"
    ],
    suitability:
      "Individuals experiencing hair loss who have sufficient donor hair and meet the medical criteria for surgery. Specialist assessment is essential.",
    faqs: [
      {
        question: "What is a hair transplant?",
        answer:
          "Hair transplantation involves transferring hair follicles from a donor area to selected areas affected by hair loss."
      },
      {
        question: "Is everyone suitable for a hair transplant?",
        answer:
          "No. Donor hair availability, the pattern of hair loss, general health and other factors must be evaluated."
      }
    ]
  },

  {
    id: "fue-hair-transplant",
    slug: "fue-hair-transplant",
    name: "FUE Hair Transplant",
    category: "Hair Treatments",
    shortDesc:
      "Follicular Unit Extraction is a hair transplantation technique involving the individual extraction of hair follicles.",
    fullDesc:
      "Follicular Unit Extraction (FUE) is a hair transplantation technique in which individual follicular units are extracted from a donor area and prepared for transplantation into selected recipient areas. Suitability and surgical planning require specialist evaluation.",
    heroImage: "/treatments/fue-hair-transplant.jpg",
    duration: "To be confirmed by the treating specialist",
    downtime: "Recovery depends on the procedure and individual healing",
    sessionsRecommended:
      "Determined by the extent of hair loss and surgical plan",
    priceRange: "To be confirmed after consultation",
    benefits: [
      "Uses individual follicular unit extraction",
      "Does not require removal of a linear strip of scalp",
      "Allows targeted follicle placement",
      "Provides an alternative hair transplantation technique"
    ],
    suitability:
      "Individuals assessed as suitable candidates for surgical hair restoration. Donor hair quality and medical history must be evaluated.",
    faqs: [
      {
        question: "What is FUE?",
        answer:
          "FUE stands for Follicular Unit Extraction. Individual hair follicular units are extracted from the donor area for transplantation."
      },
      {
        question: "What is the difference between FUE and other hair transplant methods?",
        answer:
          "FUE involves individual follicle extraction rather than removing a linear strip of scalp. The appropriate method depends on specialist assessment."
      }
    ]
  },

  // ==========================================
  // 3. GENERAL HEALTHCARE
  // ==========================================

  {
    id: "general-healthcare",
    slug: "general-healthcare",
    name: "General Healthcare",
    category: "General Healthcare",
    shortDesc:
      "General medical consultation and healthcare support for common health concerns and routine checkups.",
    fullDesc:
      "Fatima Clinic lists general healthcare services covering common medical concerns and routine health consultations. Patients can seek medical evaluation and guidance for conditions such as diabetes, blood pressure, thyroid concerns, fever, infections and asthma.",
    heroImage: "/treatments/general_healthcare.jpg",
    duration: "Depends on consultation requirements",
    downtime: "Not applicable to routine consultation",
    sessionsRecommended:
      "Based on the patient's medical requirements",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "General medical consultation",
      "Diabetes-related healthcare guidance",
      "Blood pressure assessment",
      "Thyroid-related consultation",
      "Evaluation of common health concerns",
      "Routine medical checkups"
    ],
    suitability:
      "Individuals seeking medical consultation for common health concerns and routine healthcare requirements.",
    faqs: [
      {
        question: "What conditions are covered under general healthcare?",
        answer:
          "The listed services include diabetes, blood pressure, thyroid concerns, fever, infections, asthma and routine medical checkups."
      },
      {
        question: "Do I need an appointment?",
        answer:
          "Booking an appointment in advance is recommended to help arrange your consultation."
      }
    ]
  },

  // ==========================================
  // 4. SPECIALIZED THERAPIES
  // ==========================================

  {
    id: "acupressure-therapy",
    slug: "acupressure-therapy",
    name: "Acupressure Therapy",
    category: "Specialized Therapies",
    shortDesc:
      "A pressure-point based complementary therapy offered as part of specialized care.",
    fullDesc:
      "Acupressure is a complementary therapy involving the application of pressure to selected points on the body. The technique and areas involved depend on the individual's requirements and professional assessment.",
    heroImage: "/treatments/acupressure.jpg",
    duration: "To be confirmed by clinic",
    downtime: "Generally minimal; individual response may vary",
    sessionsRecommended:
      "Based on individual requirements and practitioner recommendation",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Non-invasive pressure-point based approach",
      "Does not require surgical procedures",
      "Can be considered as a complementary therapy",
      "Treatment can be tailored to individual requirements"
    ],
    suitability:
      "Individuals interested in complementary pressure-point therapy. Suitability should be reviewed in relation to existing medical conditions.",
    faqs: [
      {
        question: "What is acupressure therapy?",
        answer:
          "Acupressure is a complementary technique that applies physical pressure to selected points on the body."
      },
      {
        question: "Is acupressure suitable for everyone?",
        answer:
          "Not necessarily. Individuals with certain medical conditions should consult a healthcare professional before undergoing therapy."
      }
    ]
  },

  {
    id: "hijama-therapy",
    slug: "hijama-therapy",
    name: "Hijama (Cupping Therapy)",
    category: "Specialized Therapies",
    shortDesc:
      "A traditional cupping therapy offered as a specialized treatment option.",
    fullDesc:
      "Hijama, also known as wet cupping, is a traditional procedure involving the application of suction cups to selected areas of the body. Wet cupping may involve superficial skin incisions and requires appropriate hygiene, infection-control and clinical safety protocols.",
    heroImage: "/treatments/hijama.jpg",
    duration: "To be confirmed by clinic",
    downtime: "Temporary marks, soreness or skin irritation may occur",
    sessionsRecommended:
      "Requires individual assessment and practitioner guidance",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Traditional cupping-based therapy",
      "Procedure can be planned according to individual assessment",
      "Provides an option for patients interested in traditional therapies",
      "Requires appropriate clinical hygiene protocols"
    ],
    suitability:
      "Suitability must be assessed by a qualified practitioner. Individuals with bleeding disorders, certain medical conditions or those taking blood-thinning medication require particular caution.",
    faqs: [
      {
        question: "What is Hijama therapy?",
        answer:
          "Hijama is a traditional form of cupping therapy. Wet cupping involves suction and superficial skin incisions."
      },
      {
        question: "Does Hijama leave marks?",
        answer:
          "Temporary circular marks, redness, bruising or soreness may occur after cupping."
      },
      {
        question: "Are hygiene precautions important?",
        answer:
          "Yes. Proper sterilization, single-use equipment where appropriate and infection-control procedures are essential."
      }
    ]
  },

  {
    id: "iv-glutathione-injection",
    slug: "iv-glutathione-injection",
    name: "IV Glutathione Injection",
    category: "Specialized Therapies",
    shortDesc:
      "An injectable glutathione service listed on the clinic's original website, subject to medical and regulatory review.",
    fullDesc:
      "Intravenous glutathione involves administering glutathione through a vein. The clinic's original website lists this service in connection with skin whitening. The safety, effectiveness, indication and regulatory status of this use require careful medical review. It must not be marketed as a guaranteed skin-whitening treatment.",
    heroImage: "/treatments/skin-whitening.jpg",
    duration: "To be confirmed by clinic",
    downtime: "Depends on individual response and clinical circumstances",
    sessionsRecommended:
      "No schedule should be advertised without medical review",
    priceRange: "To be confirmed by clinic",
    benefits: [
      "Listed as an injectable service by the original clinic website",
      "Requires medical assessment before consideration",
      "Treatment information must be reviewed by the treating doctor"
    ],
    suitability:
      "Must only be considered after an appropriate medical evaluation by a qualified healthcare professional. Do not advertise for cosmetic skin whitening until the clinic has confirmed the medical indication and applicable regulatory requirements.",
    faqs: [
      {
        question: "What is IV glutathione?",
        answer:
          "It is a procedure involving administration of glutathione through an intravenous route. Its use should be discussed with a qualified medical professional."
      },
      {
        question: "Is IV glutathione suitable for skin whitening?",
        answer:
          "It should not be presented as a proven or guaranteed skin-whitening treatment. Patients should discuss evidence, safety and alternatives with a qualified doctor."
      },
      {
        question: "Is medical consultation required?",
        answer:
          "Yes. Any injectable procedure requires medical evaluation, informed consent and appropriate clinical supervision."
      }
    ]
  }
];


// export const PRODUCTS = [
//   {
//     id: "prod-1",
//     slug: "niacinamide-clarifying-serum",
//     name: "Fatima Clinic Clarifying 10% Niacinamide Serum",
//     category: "Serums & Treatments",
//     price: 899,
//     size: "30 ml",
//     image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Clinical-grade 10% Niacinamide with 1% Zinc PCA to balance sebum, tighten pores, and fade blemishes.",
//     description: "Formulated specifically for acne-prone and congested skin, this lightweight, oil-free serum calms inflammation, strengthens the lipid barrier, and clears lingering post-acne dark spots.",
//     keyIngredients: ["10% Niacinamide (Vitamin B3)", "1% Zinc PCA", "Centella Asiatica (Cica) Extract", "Hyaluronic Acid"],
//     howToUse: "Apply 3-4 drops morning and evening to cleansed face before moisturizer. Follow with sunscreen during daytime."
//   },
//   {
//     id: "prod-2",
//     slug: "invisible-spf50-gel",
//     name: "Broad Spectrum Invisible Matte SPF 50+ Gel",
//     category: "Sun Protection",
//     price: 749,
//     size: "50 g",
//     image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Zero white-cast, ultralight gel sunscreen with PA++++ protection against UVA, UVB, and blue light.",
//     description: "Designed for oily, sensitive, and post-procedure skin. Water-resistant, non-comedogenic formula that absorbs in seconds with a velvet matte finish.",
//     keyIngredients: ["Tinosorb M & S", "Uvinul A Plus", "Silica Microspheres", "Vitamin E Antioxidant"],
//     howToUse: "Apply generously 15 minutes before sun exposure as the final step of your morning skincare routine. Reapply every 3-4 hours."
//   },
//   {
//     id: "prod-3",
//     slug: "salicylic-foaming-cleanser",
//     name: "Medical Salicylic Acid 2% Purifying Cleanser",
//     category: "Cleansers",
//     price: 599,
//     size: "150 ml",
//     image: "https://images.unsplash.com/photo-1556228722-d0b5de70d77d?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Gentle lathering cleanser with 2% BHA to dissolve pore-clogging debris without drying out the skin.",
//     description: "Deeply clears stubborn blackheads, whiteheads, and dead keratin without stripping essential moisture. Balanced at pH 5.5 to respect the skin's acid mantle.",
//     keyIngredients: ["2% Encapsulated Salicylic Acid", "Tea Tree Leaf Water", "Panthenol (Pro-Vitamin B5)", "Aloe Barbadensis"],
//     howToUse: "Lather a small pump with lukewarm water, gently massage across face for 60 seconds, then rinse thoroughly."
//   },
//   {
//     id: "prod-4",
//     slug: "barrier-repair-cica-cream",
//     name: "Dermal Barrier Repair Ceramide & Cica Cream",
//     category: "Moisturizers",
//     price: 849,
//     size: "50 ml",
//     image: "https://images.unsplash.com/photo-1608248597359-2e6f47761d4e?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Intensive 5-ceramide complex with Madecassoside to repair compromised, dry, or peeling skin.",
//     description: "A clinical rescue cream for post-laser, post-chemical peel, or damaged barrier conditions. Seals in moisture, stops trans-epidermal water loss (TEWL), and calms redness.",
//     keyIngredients: ["5 Essential Ceramides (EOP, NS, NP, AS, AP)", "Madecassoside", "Squalane", "Oat Beta-Glucan"],
//     howToUse: "Smooth onto face and neck as the moisturizing step morning and evening, or as needed for soothing."
//   },
//   {
//     id: "prod-5",
//     slug: "hyaluronic-b5-hydration-elixir",
//     name: "Multi-Molecular Hyaluronic Acid B5 Elixir",
//     category: "Serums & Treatments",
//     price: 799,
//     size: "30 ml",
//     image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Deep hydration serum featuring 4 molecular weights of Hyaluronic Acid for plump, bouncy glass skin.",
//     description: "Draws moisture deep into all epidermal tiers. Plumps dehydration lines, provides immediate dewy radiance, and enhances post-facial recovery.",
//     keyIngredients: ["4D Hyaluronic Acid Matrix", "Vitamin B5 (Panthenol)", "Glycerin", "Allantoin"],
//     howToUse: "Apply to damp skin after cleansing. Gently press into face and neck before applying cream or oil."
//   },
//   {
//     id: "prod-6",
//     slug: "retinoid-05-renewal-complex",
//     name: "Clinical Retinoid 0.5% Night Cell-Renewal Complex",
//     category: "Serums & Treatments",
//     price: 1099,
//     size: "30 ml",
//     image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
//     shortDesc: "Encapsulated gentle retinoid that accelerates skin turnover, softens fine wrinkles, and refines texture.",
//     description: "High-efficacy, low-irritation night treatment. Stimulates collagen renewal, smooths surface irregularities, and prevents adult comedones without peeling.",
//     keyIngredients: ["0.5% Encapsulated Retinol", "Granactive Retinoid", "Bakuchiol", "Squalane"],
//     howToUse: "Apply a pea-sized amount at night onto completely dry skin. Start 2 nights per week, gradually increasing frequency. Use SPF daily."
//   }
// ];

export const PRODUCTS = [
  // ==========================================
  // ACNE CARE – ACABENHYDRA
  // ==========================================

  {
    id: "prod-1",
    slug: "acabenhydra-microbiome-lotion",
    name: "Biodose AcabenHydra 2% Microbiome Moisturizing Lotion",
    category: "Acne Care",
    price: 829,
    size: "100 ml",
    image: "/products/acabenhydra-microbiome-lotion.png",
    shortDesc: "Moisturizing lotion formulated for acne-prone skin with microbiome-focused skincare ingredients.",
    description: "An advanced moisturizing lotion designed to hydrate and soothe acne-prone skin while supporting the skin barrier.",
    keyIngredients: [
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "1% Salicylic Acid",
      "1% Centella Asiatica",
      "1% Pentavitin",
      "1% Ceramide Complex",
      "0.5% Jojoba Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-2",
    slug: "acabenhydra-microbiome-cream",
    name: "Biodose AcabenHydra 2% Microbiome Moisturizing Cream",
    category: "Acne Care",
    price: 699,
    size: "50 gm",
    image: "/products/acabenhydra-microbiome-cream.png",
    shortDesc: "Moisturizing cream designed to hydrate and support the skin barrier of acne-prone skin.",
    description: "A moisturizing cream formulated for acne-prone skin with niacinamide, hyaluronic acid, salicylic acid and barrier-supporting ingredients.",
    keyIngredients: [
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "1% Salicylic Acid",
      "1% Centella Asiatica",
      "1% Pentavitin",
      "1% Ceramide Complex",
      "0.5% Jojoba Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-3",
    slug: "acabenhydra-azelaic-acid-serum",
    name: "Biodose AcabenHydra 4% Azelaic Acid Dual-Recovery Face Serum",
    category: "Acne Care",
    price: 999,
    size: "30 ml",
    image: "/products/acabenhydra-azelaic-acid-serum.png",
    shortDesc: "Multi-ingredient corrective face serum designed for breakouts, post-acne marks and skin barrier care.",
    description: "A dual-recovery face serum combining azelaic acid, niacinamide, tranexamic acid and other skincare ingredients for acne-prone and uneven-looking skin.",
    keyIngredients: [
      "4% Niacinamide",
      "3% Ethyl Ascorbic Acid",
      "2% Tranexamic Acid",
      "1.5% Salicylic Acid",
      "1% Alpha-Arbutin",
      "1% Tremella Mushroom Extract",
      "1% Green Tea Extract",
      "0.5% Polyglutamic Acid",
      "0.5% Saccharide Isomerate",
      "0.5% Ceramide NP",
      "0.3% Hyaluronic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-4",
    slug: "acabenhydra-benzoyl-peroxide-face-wash",
    name: "Biodose AcabenHydra 2% Benzoyl Peroxide Foaming Face Wash",
    category: "Cleansers & Face Wash",
    price: 699,
    size: "100 ml",
    image: "/products/acabenhydra-benzoyl-peroxide-face-wash.png",
    shortDesc: "Foaming face wash formulated for acne-prone skin with benzoyl peroxide and hydrating ingredients.",
    description: "A foaming cleanser designed for clear and balanced skin, combining benzoyl peroxide with niacinamide, hyaluronic acid and other skincare ingredients.",
    keyIngredients: [
      "2% Niacinamide",
      "2% Hyaluronic Acid",
      "2% Aloe Barbadensis",
      "1% Witch Hazel Extract",
      "1% Salicylic Acid",
      "0.5% Vitamin C",
      "0.5% Ceramide Complex",
      "0.1% Vitamin E"
    ],
    howToUse: "Follow the product label and clinic-approved cleansing instructions."
  },

  {
    id: "prod-5",
    slug: "acabenhydra-microbiome-body-wash",
    name: "Biodose AcabenHydra 1% Microbiome Body Wash",
    category: "Body Care",
    price: 799,
    size: "200 ml",
    image: "/products/acabenhydra-microbiome-body-wash.png",
    shortDesc: "Body wash formulated for acne-prone skin with niacinamide and colloidal oatmeal.",
    description: "A daily body cleansing formula designed for acne-prone skin, combining cleansing and skin-conditioning ingredients.",
    keyIngredients: [
      "3% Niacinamide",
      "2% Colloidal Oatmeal",
      "1% Willow Bark Extract",
      "0.5% Tea Tree Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved cleansing instructions."
  },

  // ==========================================
  // PIGMENTATION & EYE CARE – CLARIDERM
  // ==========================================

  {
    id: "prod-6",
    slug: "clariderm-tranexamic-acid-cream",
    name: "Biodose Clariderm 3% Tranexamic Acid Cream",
    category: "Brightening & Pigmentation",
    price: 799,
    size: "30 gm",
    image: "/products/clariderm-tranexamic-acid-cream.png",
    shortDesc: "Tranexamic acid-based cream formulated for an even-looking and radiant complexion.",
    description: "A multi-ingredient facial cream combining tranexamic acid, niacinamide and other skincare ingredients for pigmentation-focused skincare.",
    keyIngredients: [
      "4% Niacinamide",
      "2% Zinc Oxide Nanoparticles",
      "2% Vitamin C",
      "1% Alpha Arbutin",
      "1% Kojic Acid",
      "1% Hyaluronic Acid",
      "1% Centella Asiatica",
      "0.5% Ceramides",
      "0.1% Retinol"
    ],
    howToUse: "Follow the product label and clinic-approved skincare instructions."
  },

  {
    id: "prod-7",
    slug: "clariderm-tranexamic-under-eye-serum",
    name: "Biodose Clariderm 2% Tranexamic Acid Under Eye Serum",
    category: "Eye Care",
    price: 899,
    size: "30 ml",
    image: "/products/clariderm-tranexamic-under-eye-serum.png",
    shortDesc: "Under-eye serum formulated for the appearance of under-eye pigmentation and skin hydration.",
    description: "A multi-ingredient under-eye serum featuring tranexamic acid, niacinamide, caffeine and moisturizing ingredients.",
    keyIngredients: [
      "4% Niacinamide",
      "2% Ethyl Ascorbic Acid",
      "1% Caffeine",
      "1% Ceramide Complex",
      "1% Hyaluronic Acid",
      "1% Alpha Arbutin",
      "1% Licorice Root Extract",
      "1% Centella Extract",
      "1% Squalene",
      "1% Aloe Vera Extract",
      "0.5% Ferulic Acid",
      "0.1% Retinol"
    ],
    howToUse: "Follow the product packaging and clinic-approved eye-care instructions."
  },

  {
    id: "prod-8",
    slug: "clariderm-tranexamic-face-serum",
    name: "Biodose Clariderm 3% Tranexamic Acid Face Serum",
    category: "Serums & Treatments",
    price: 1499,
    size: "30 ml",
    image: "/products/clariderm-tranexamic-face-serum.png",
    shortDesc: "Multi-ingredient facial serum formulated for radiant-looking skin and pigmentation-focused skincare.",
    description: "A facial serum combining tranexamic acid, vitamin C, niacinamide, hyaluronic acid and other skin-conditioning ingredients.",
    keyIngredients: [
      "5% Vitamin C",
      "3% Niacinamide",
      "2% Hyaluronic Acid",
      "2% Micronized Titanium Dioxide",
      "2% Mulberry Extract",
      "1% Alpha Arbutin",
      "1% Glycolic Acid",
      "0.5% Ceramide",
      "0.5% Bakuchiol",
      "0.5% Glutathione",
      "0.5% Ferulic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-9",
    slug: "clariderm-sch-blend-eye-lift-serum",
    name: "Biodose Clariderm 2.5% SCH Blend Eye Lift Serum",
    category: "Eye Care",
    price: 799,
    size: "15 ml",
    image: "/products/clariderm-sch-blend-eye-lift-serum.png",
    shortDesc: "Triple-action eye serum designed for under-eye puffiness, dark-looking areas and visible wrinkles.",
    description: "An eye-care formulation combining niacinamide, ferulic acid, vitamin E, bisabolol and low-molecular-weight hyaluronic acid.",
    keyIngredients: [
      "3% Niacinamide",
      "0.5% Ferulic Acid",
      "0.5% Vitamin E",
      "0.5% Bisabolol",
      "0.3% LMW Hyaluronic Acid",
      "0.05% Menthyl Lactate"
    ],
    howToUse: "Follow the product packaging and clinic-approved eye-care instructions."
  },

  // ==========================================
  // ANTIOXIDANT & AGE CARE – DECGLOW
  // ==========================================

  {
    id: "prod-10",
    slug: "decaglow-ethyl-ascorbic-face-serum",
    name: "Biodose Decaglow 5% Ethyl Ascorbic Acid Face Serum",
    category: "Antioxidant Serums",
    price: 1099,
    size: "30 ml",
    image: "/products/decaglow-ethyl-ascorbic-face-serum.png",
    shortDesc: "Antioxidant face serum formulated with ethyl ascorbic acid and complementary skincare ingredients.",
    description: "A facial serum combining ethyl ascorbic acid, niacinamide, green tea extract and antioxidant ingredients for a radiant-looking skincare routine.",
    keyIngredients: [
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "1% Green Tea Extract",
      "0.5% Resveratrol",
      "0.5% Alpha Lipoic Acid",
      "0.5% Vitamin E",
      "0.5% Ferulic Acid",
      "0.05% Coenzyme Q10",
      "0.02% Astaxanthin"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // SOOTHING & AGE-DEFYING CARE
  // ==========================================

  {
    id: "prod-11",
    slug: "epicalm-calamine-lotion",
    name: "Biodose Epicalm 5% Calamine Lotion",
    category: "Soothing & Calming Care",
    price: 499,
    size: "100 ml",
    image: "/products/epicalm-calamine-lotion.png",
    shortDesc: "Calamine lotion formulated with skin-conditioning ingredients for soothing skincare.",
    description: "A calamine-based lotion combining zinc oxide, glycerine and other ingredients in a skin-conditioning formula.",
    keyIngredients: [
      "5% Calamine",
      "10% Zinc Liquid Paraffin",
      "2% Zinc Oxide",
      "2% Glycerine",
      "1% Colloidal Oatmeal",
      "0.5% Inulin",
      "0.5% Niacinamide",
      "0.2% Vitamin E",
      "0.1% Bisabolol"
    ],
    howToUse: "Follow the product packaging and clinic-approved instructions."
  },

  {
    id: "prod-12",
    slug: "epicalm-centella-bi-phase-formula",
    name: "Biodose Epicalm Next Gen 2% Centella Asiatica Extract Bi-Phase Formula",
    category: "Soothing & Calming Care",
    price: 799,
    size: "100 ml",
    image: "/products/epicalm-centella-bi-phase-formula.png",
    shortDesc: "Bi-phase skincare formula designed to soothe redness and support the skin barrier.",
    description: "A bi-phase formulation featuring Centella Asiatica, calamine, niacinamide, ceramides and other skin-conditioning ingredients.",
    keyIngredients: [
      "2% Centella Asiatica Extract",
      "8% Calamine",
      "2% Niacinamide",
      "2% Colloidal Oatmeal",
      "1% Ceramide Complex",
      "0.5% Ectoin",
      "0.5% Tocopherol",
      "0.5% Inulin",
      "0.5% Menthyl Lactate",
      "0.3% Bisabolol",
      "2% Zinc Oxide"
    ],
    howToUse: "Follow the product packaging and clinic-approved instructions."
  },

  {
    id: "prod-13",
    slug: "eternaglow-age-defying-cream",
    name: "Biodose EternaGlow 2% Acetyl Hexapeptide-8 Age-Defying Cream",
    category: "Anti-Aging Care",
    price: 1599,
    size: "50 gm",
    image: "/products/eternaglow-age-defying-cream.png",
    shortDesc: "Age-defying cream formulated with peptides, bakuchiol and skin-conditioning ingredients.",
    description: "A moisturizing age-care formulation combining Acetyl Hexapeptide-8, niacinamide, sodium hyaluronate, bakuchiol and other ingredients.",
    keyIngredients: [
      "2% Acetyl Hexapeptide-8",
      "3% Niacinamide",
      "2% Sodium Hyaluronate (LMW)",
      "1% Bakuchiol",
      "1% Resveratrol",
      "1% Centella Asiatica Extract",
      "1% Ceramides",
      "1% Marine Collagen",
      "0.15% Coenzyme Q10",
      "0.5% Ferulic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // HAIR CARE – FOLLIDOSE
  // ==========================================

  {
    id: "prod-14",
    slug: "follidose-redensyl-hair-shampoo",
    name: "Biodose Follidose 0.2% Redensyl Hair Fortifier Shampoo",
    category: "Hair Care",
    price: 1141,
    size: "100 ml",
    image: "/products/follidose-redensyl-hair-shampoo.png",
    shortDesc: "Hair fortifier shampoo formulated with Redensyl, niacinamide, keratin and hair-conditioning ingredients.",
    description: "A hair-cleansing formula featuring Redensyl, niacinamide, keratin, argan oil and other hair-care ingredients.",
    keyIngredients: [
      "0.2% Redensyl",
      "1% Niacinamide",
      "1% Keratin",
      "1% Argan Oil",
      "1% Hydrovance",
      "0.2% Anagain",
      "0.1% Caffeine",
      "Biotin",
      "0.1% Tea Tree Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved hair-care instructions."
  },

  {
    id: "prod-15",
    slug: "follidose-biotin-tablets",
    name: "Biodose Follidose Biotin Hair Fortifier Tablets",
    category: "Hair Supplements",
    price: 799,
    size: "3 x 10 Tablets",
    image: "/products/follidose-biotin-tablets.png",
    shortDesc: "Biotin-based nutraceutical tablet formulation with additional nutritional ingredients.",
    description: "A hair fortifier nutraceutical listed in the Biodose compendium, containing biotin and other nutritional ingredients.",
    keyIngredients: [
      "50 mg N-Acetyl L-Cysteine",
      "50 mg Borage Oil",
      "14 mg Niacin",
      "10 mg Choline",
      "Biotin"
    ],
    howToUse: "Use only according to the product label and advice from a qualified healthcare professional."
  },

  // ==========================================
  // GREY HAIR CARE – FOLLIDOSE GREYGUARD
  // ==========================================

  {
    id: "prod-16",
    slug: "greyguard-ghk-cu-hair-serum",
    name: "Biodose Follidose GreyGuard 2% GHK-Cu Anti-Greying Hair Serum",
    category: "Hair Care",
    price: 699,
    size: "30 ml",
    image: "/products/greyguard-ghk-cu-hair-serum.png",
    shortDesc: "Hair serum featuring GHK-Cu solution, botanical extracts and hair-conditioning ingredients.",
    description: "An anti-greying hair serum featuring GHK-Cu solution, amla, bhringraj, rosemary and other ingredients as listed in the product compendium.",
    keyIngredients: [
      "2% GHK-Cu Solution",
      "10% Eclipta Alba Extract",
      "10% Amla Extract",
      "5% Bhringraj",
      "5% Rosemary Hydrosol",
      "3% Niacinamide",
      "2% Catalase Enzyme",
      "1.5% L-Tyrosine",
      "0.5% Ferulic Acid",
      "0.5% Vitamin E",
      "0.3% Melatonin",
      "0.2% Piperine"
    ],
    howToUse: "Follow the product packaging and clinic-approved hair-care instructions."
  },

  {
    id: "prod-17",
    slug: "greyguard-gray-reversing-shampoo",
    name: "Biodose Follidose GreyGuard 1% GHK-Cu Gray-Reversing Shampoo",
    category: "Hair Care",
    price: 699,
    size: "100 ml",
    image: "/products/greyguard-gray-reversing-shampoo.png",
    shortDesc: "Hair shampoo formulated with GHK-Cu solution, amla, aloe vera and botanical extracts.",
    description: "A hair-cleansing formula designed around the GreyGuard range, combining GHK-Cu solution with botanical extracts and hair-conditioning ingredients.",
    keyIngredients: [
      "1% GHK-Cu Solution",
      "10% Aloe Vera Extract",
      "8% Amla Extract",
      "8% Bhringraj Extract",
      "5% Rosemary Hydrosol",
      "2% Niacinamide",
      "1% Catalase Enzyme",
      "1% Nigella Sativa",
      "0.25% Piperine",
      "0.1% Melatonin"
    ],
    howToUse: "Follow the product packaging and clinic-approved hair-care instructions."
  },

  {
    id: "prod-18",
    slug: "greyguard-l-tyrosine-tablets",
    name: "Biodose Follidose GreyGuard 350 mg L-Tyrosine Anti-Greying Oral Supplement",
    category: "Hair Supplements",
    price: 799,
    size: "30 Tablets",
    image: "/products/greyguard-l-tyrosine-tablets.png",
    shortDesc: "L-Tyrosine-based oral nutraceutical with additional nutritional ingredients.",
    description: "An anti-greying oral supplement listed in the Biodose GreyGuard range, containing L-Tyrosine and a combination of nutritional ingredients.",
    keyIngredients: [
      "350 mg L-Tyrosine",
      "150 mg Amla Extract",
      "150 mg Quercetin",
      "150 mg Cuminum Cyminum",
      "100 mg L-Cysteine",
      "100 mg Ashwagandha Extract",
      "600 IU Vitamin D3",
      "15 mg Zinc Sulphate",
      "10 mg Vitamin E",
      "10 mg Piperine",
      "17 mg Copper Sulphate",
      "Biotin",
      "Folic Acid",
      "Selenium",
      "Cyanocobalamin"
    ],
    howToUse: "Use only according to the product label and advice from a qualified healthcare professional."
  },

  // ==========================================
  // HAIR SUPPLEMENTS – FOLLIDOSE DHT
  // ==========================================

  {
    id: "prod-19",
    slug: "follidose-beta-sitosterol-tablets",
    name: "Biodose Follidose DHT 100 mg Beta Sitosterol Hair Fortifier Tablets",
    category: "Hair Supplements",
    price: 899,
    size: "3 x 10 Tablets",
    image: "/products/follidose-beta-sitosterol-tablets.png",
    shortDesc: "Hair fortifier nutraceutical formulation containing beta sitosterol and botanical ingredients.",
    description: "A hair fortifier tablet formulation in the Follidose DHT range, combining beta sitosterol with selected botanical and nutritional ingredients.",
    keyIngredients: [
      "100 mg Beta Sitosterol",
      "100 mg Rosemary Extract",
      "50 mg Pumpkin Seed Extract",
      "50 mg Black Cohosh",
      "50 mg N-Acetyl L-Cysteine",
      "25 mg Gotu Kola",
      "25 mg Quercetin",
      "10 mg Grape Seed Extract",
      "40 mcg Biotin"
    ],
    howToUse: "Use only according to the product label and advice from a qualified healthcare professional."
  },

  // ==========================================
  // ANTIOXIDANT CARE – GLOWFUSION
  // ==========================================

  {
    id: "prod-20",
    slug: "glowfusion-liposomal-vitamin-c-serum",
    name: "Biodose GlowFusion 15% Liposomal Vitamin C Face Serum",
    category: "Antioxidant Serums",
    price: 1899,
    size: "30 ml",
    image: "/products/glowfusion-liposomal-vitamin-c-serum.png",
    shortDesc: "Liposomal vitamin C facial serum with antioxidant and skin-conditioning ingredients.",
    description: "A facial serum featuring liposomal vitamin C, alpha-tocopherol, niacinamide, hyaluronic acid and ferulic acid.",
    keyIngredients: [
      "15% Liposomal Vitamin C",
      "1% Alpha-Tocopherol",
      "1% Niacinamide",
      "1% Hyaluronic Acid",
      "0.5% Ferulic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // HYDRATION – HYDRABAR
  // ==========================================

  {
    id: "prod-21",
    slug: "hydrabar-hyaluronic-acid-lotion",
    name: "Biodose Hydrabar 2% Hyaluronic Acid Moisturizing Lotion",
    category: "Moisturizers & Hydration",
    price: 1099,
    size: "200 ml",
    image: "/products/hydrabar-hyaluronic-acid-lotion.png",
    shortDesc: "Hydrating moisturizing lotion featuring hyaluronic acid and skin-conditioning ingredients.",
    description: "A moisturizing lotion designed for hydration and skin conditioning, formulated with hyaluronic acid, niacinamide, jojoba oil and ceramides.",
    keyIngredients: [
      "2% Hyaluronic Acid",
      "2% Niacinamide",
      "2% Jojoba Oil",
      "2% Aloe Vera Extract",
      "1% Centella Asiatica",
      "1% Oatmeal Extract",
      "1% Wheat Germ Oil",
      "1% Ceramide Complex",
      "1% Microbiome",
      "0.5% Pentavitin",
      "1% Peptides"
    ],
    howToUse: "Follow the product packaging and clinic-approved moisturizing instructions."
  },

  {
    id: "prod-22",
    slug: "hydrabar-ad-hydrogen-aquaporin-lotion",
    name: "Biodose Hydrabar AD 2% Hydrogen Aquaporin Moisturizing Lotion",
    category: "Moisturizers & Hydration",
    price: 910,
    size: "100 ml",
    image: "/products/hydrabar-ad-hydrogen-aquaporin-lotion.png",
    shortDesc: "Moisturizing lotion formulated with hydrogen aquaporin and multiple hydrating ingredients.",
    description: "A hydration-focused moisturizing lotion combining hydrogen aquaporin, niacinamide, hyaluronic acid, shea butter and skin-conditioning ingredients.",
    keyIngredients: [
      "2% Hydrogen Aquaporin",
      "5% Niacinamide",
      "2% Hyaluronic Acid",
      "2% Shea Butter",
      "2% Pentavitin",
      "1% Ceramide Complex",
      "1% Jojoba Oil",
      "1% Avocado Oil",
      "1% Microbiome",
      "0.05% Aloe Vera Powder 200X",
      "0.2% Beta Glucan",
      "0.2% Bisabolol",
      "0.02% Tetrapeptide-21"
    ],
    howToUse: "Follow the product packaging and clinic-approved moisturizing instructions."
  },

  {
    id: "prod-23",
    slug: "hydrabar-essentia-creamy-gel",
    name: "Biodose Hydrabar Essentia 2% Sodium Hyaluronate Creamy Gel",
    category: "Moisturizers & Hydration",
    price: 799,
    size: "50 gm",
    image: "/products/hydrabar-essentia-creamy-gel.png",
    shortDesc: "Multi-ingredient creamy gel formulated for dryness, wrinkles and dull-looking skin.",
    description: "A creamy gel featuring sodium hyaluronate, niacinamide, pentavitin, squalane and ceramide complex for skin hydration and conditioning.",
    keyIngredients: [
      "2% Sodium Hyaluronate",
      "2% Niacinamide",
      "1% Pentavitin",
      "1% Squalane",
      "1% Centella Asiatica",
      "1% Aloe Vera Leaf Extract",
      "0.5% Polyglutamic Acid",
      "0.5% Ceramide Complex",
      "0.20% Ectoin",
      "0.20% Bisabolol",
      "0.05% Matrixyl 3000",
      "0.05% Acetyl Tetrapeptide-6",
      "0.10% Acetyl Tetrapeptide-9"
    ],
    howToUse: "Follow the product packaging and clinic-approved moisturizing instructions."
  },

  {
    id: "prod-24",
    slug: "hydrabar-hydrating-cleanser",
    name: "Biodose Hydrabar 3X Hydrating Cleanser",
    category: "Cleansers & Face Wash",
    price: 599,
    size: "100 ml",
    image: "/products/hydrabar-hydrating-cleanser.png",
    shortDesc: "Gentle hydrating cleanser featuring microbiome ingredients, niacinamide and fermented rice water.",
    description: "A cleansing formulation designed for hydration and skin conditioning, combining microbiome ingredients, niacinamide and fermented rice water.",
    keyIngredients: [
      "1% Microbiome",
      "2% Niacinamide",
      "3% Fermented Rice Water",
      "Hyaluronic Acid",
      "Hydrolysed Rice Protein",
      "Hydrolyzed Oats",
      "0.5% Ceramide Complex",
      "0.2% Vitamin E",
      "0.2% Tinosorb M",
      "Natural Fruit Extract"
    ],
    howToUse: "Follow the product packaging and clinic-approved cleansing instructions."
  },

  {
    id: "prod-25",
    slug: "hydrabar-5x-hyaluronic-face-serum",
    name: "Biodose Hydrabar 5X 2% Low MW Hyaluronic Acid Face Serum",
    category: "Hydrating Serums",
    price: 999,
    size: "30 ml",
    image: "/products/hydrabar-5x-hyaluronic-face-serum.png",
    shortDesc: "Hydrating face serum featuring low-molecular-weight hyaluronic acid and complementary moisturizers.",
    description: "A five-step hydration-focused face serum formulated with low-molecular-weight hyaluronic acid, niacinamide and aloe vera juice.",
    keyIngredients: [
      "2% Low MW 50–100 kDa Hyaluronic Acid",
      "3% Niacinamide",
      "2% Aloe Vera Juice",
      "1% Betaine",
      "1% Vitamin B5",
      "0.5% Ceramides NP"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-26",
    slug: "hydrabar-sppf-4d-silky-cream",
    name: "Biodose Hydrabar SPPF 4D SPF 50+ PA++++ Silky Cream",
    category: "Sunscreen & Sun Protection",
    price: 999,
    size: "50 gm",
    image: "/products/hydrabar-sppf-4d-silky-cream.png",
    shortDesc: "Multi-dimensional sunscreen cream featuring SPF 50+ PA++++ and skin-conditioning ingredients.",
    description: "A sunscreen formulation featuring UV filters, blue-light defense positioning and hydrating ingredients, as described in the product compendium.",
    keyIngredients: [
      "Uvinul MC 80",
      "Uvinul A",
      "Tinosorb S",
      "Zinc Oxide",
      "3% Niacinamide",
      "2% Hyaluronic Acid",
      "2% Ceramide Complex",
      "1% Pentavitin",
      "1% Ectoin",
      "Tinosorb M",
      "0.3% Glutathione",
      "0.5% Ferulic Acid"
    ],
    howToUse: "Follow the product packaging for application quantity and reapplication frequency."
  },

  {
    id: "prod-27",
    slug: "hydrabar-neuro-soothe-moisturizer",
    name: "Biodose Hydrabar Neuro-Soothe 5% Centella Asiatica Extract Moisturizer",
    category: "Moisturizers & Hydration",
    price: 699,
    size: "50 gm",
    image: "/products/hydrabar-neuro-soothe-moisturizer.png",
    shortDesc: "Skin-conditioning moisturizer formulated with Centella Asiatica and barrier-supporting ingredients.",
    description: "A moisturizing formulation featuring Centella Asiatica, niacinamide, squalane, ceramide complex and other soothing ingredients.",
    keyIngredients: [
      "5% Centella Asiatica Extract",
      "Niacinamide",
      "Squalane",
      "Pentavitin",
      "Lactobacillus Ferment Lysate",
      "Ceramide Complex",
      "Alpha Glucan Oligosaccharide",
      "Alpha Bisabolol",
      "Tetrahydrocurcuminoids"
    ],
    howToUse: "Follow the product packaging and clinic-approved moisturizing instructions."
  },

  // ==========================================
  // NOURISHMENT – LUMAROOTS
  // ==========================================

  {
    id: "prod-28",
    slug: "lumaroots-facial-moisturizing-cream",
    name: "Biodose LumaRoots 3X Facial Moisturizing Cream",
    category: "Moisturizers & Hydration",
    price: 899,
    size: "50 gm",
    image: "/products/lumaroots-facial-moisturizing-cream.png",
    shortDesc: "Facial moisturizing cream formulated with hyaluronic acid, ceramides and vitamin C.",
    description: "A facial moisturizer featuring a combination of hyaluronic acid, ceramide complex, vitamin C and additional skin-conditioning ingredients.",
    keyIngredients: [
      "1% Hyaluronic Acid",
      "1% Ceramide Complex",
      "1% Vitamin C",
      "2% Niacinamide",
      "2% Aloe Vera Gel",
      "Squalane",
      "1% Centella Asiatica",
      "1% Tremella Fuciformis Extract",
      "1% Marine Collagen",
      "1% Green Tea Extract",
      "1% Zinc Oxide",
      "1% Titanium Dioxide",
      "0.5% Bakuchiol",
      "0.5% Sea Buckthorn Oil",
      "Vitamin E"
    ],
    howToUse: "Follow the product packaging and clinic-approved moisturizing instructions."
  },

  // ==========================================
  // ADVANCED HAIR SERUM – LUXELOCKS
  // ==========================================

  {
    id: "prod-29",
    slug: "luxelocks-redensyl-hair-serum",
    name: "Biodose LuxeLocks 3% Redensyl Hair Serum with Cu Peptide, Ceramides & Lipids",
    category: "Hair Care",
    price: 1999,
    size: "30 ml",
    image: "/products/luxelocks-redensyl-hair-serum.png",
    shortDesc: "Advanced hair serum featuring Redensyl, Procapil, Anagain and copper peptide solution.",
    description: "A multi-ingredient hair serum formulated with hair-care actives, peptides, ceramides and lipid-supporting ingredients.",
    keyIngredients: [
      "3% Redensyl",
      "4% Procapil",
      "4% Anagain",
      "3% Rice Water",
      "2% Baicapil",
      "1% Pentavitin",
      "1% Copper Peptide Solution"
    ],
    howToUse: "Follow the product packaging and clinic-approved hair-care instructions."
  },

  // ==========================================
  // NIACINAMIDE – NIAVIVE
  // ==========================================

  {
    id: "prod-30",
    slug: "niavive-niacinamide-face-serum",
    name: "Biodose NiaVive 10% Niacinamide Face Serum",
    category: "Serums & Treatments",
    price: 1099,
    size: "30 ml",
    image: "/products/niavive-niacinamide-face-serum.png",
    shortDesc: "10% niacinamide face serum with zinc PCA, licorice root and skin-conditioning ingredients.",
    description: "A facial serum formulated with niacinamide, licorice root extract, zinc PCA and complementary ingredients for everyday skincare.",
    keyIngredients: [
      "10% Niacinamide",
      "1% Licorice Root Extract",
      "1% Zinc PCA",
      "1% Vitamin C",
      "1% Hyaluronic Acid",
      "1% Green Tea Extract",
      "0.5% Ceramide B",
      "0.5% Bakuchiol",
      "0.5% Beta Glucan"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // BRIGHTENING – OPTIGLUTA
  // ==========================================

  {
    id: "prod-31",
    slug: "optigluta-glutathione-brightening-cream",
    name: "Biodose Optigluta 2% Glutathione Triple Brightening Cream",
    category: "Brightening & Pigmentation",
    price: 749,
    size: "30 gm",
    image: "/products/optigluta-glutathione-brightening-cream.png",
    shortDesc: "Glutathione-based facial cream with niacinamide, tranexamic acid and skin-conditioning ingredients.",
    description: "A facial cream formulated with glutathione, niacinamide, tranexamic acid and botanical ingredients for a brightening-focused skincare routine.",
    keyIngredients: [
      "2% Glutathione",
      "3% Niacinamide",
      "2% Tranexamic Acid",
      "1% Centella Asiatica Extract",
      "1% Kakadu Plum Extract",
      "1% Aloe Vera Extract",
      "0.5% Ceramide Complex",
      "0.2% Tocopherol"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-32",
    slug: "optigluta-glutathione-advanced-serum",
    name: "Biodose Optigluta 2% Glutathione Advanced Brightening Serum",
    category: "Brightening Serums",
    price: 1199,
    size: "30 ml",
    image: "/products/optigluta-glutathione-advanced-serum.png",
    shortDesc: "Advanced serum featuring glutathione, niacinamide, hyaluronic acid and alpha arbutin.",
    description: "A brightening-focused facial serum combining glutathione with niacinamide, hyaluronic acid, licorice root and antioxidant ingredients.",
    keyIngredients: [
      "2% Glutathione",
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "1% N-Acetylcysteine",
      "1% Licorice Root Extract",
      "0.5% Alpha Arbutin",
      "0.5% Glutamic Acid",
      "0.5% Ethyl Ascorbic Acid",
      "0.5% Ferulic Acid",
      "0.5% Aloe Vera Extract",
      "0.2% Ceramide Complex"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-33",
    slug: "optigluta-glutathione-face-wash",
    name: "Biodose Optigluta 2% Glutathione & Cu Peptide Solution Face Wash",
    category: "Cleansers & Face Wash",
    price: 799,
    size: "100 ml",
    image: "/products/optigluta-glutathione-face-wash.png",
    shortDesc: "Facial cleanser formulated with glutathione, niacinamide and copper peptide solution.",
    description: "A cleansing formulation from the Optigluta range combining glutathione, Cu peptide solution and skin-conditioning ingredients.",
    keyIngredients: [
      "2% Glutathione",
      "Cu Peptide Solution",
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "1% Betaine",
      "1% Mandelic Acid",
      "1% Aloe Vera Extract",
      "0.5% Pentavitin",
      "0.5% Ceramide Complex",
      "0.5% Inulin",
      "0.2% Beta-Arbutin"
    ],
    howToUse: "Follow the product packaging and clinic-approved cleansing instructions."
  },

  {
    id: "prod-34",
    slug: "optigluta-dew-glutathione-creamy-gel",
    name: "Biodose Optigluta Dew 2% Glutathione Creamy Gel",
    category: "Moisturizers & Brightening",
    price: 849,
    size: "50 gm",
    image: "/products/optigluta-dew-glutathione-creamy-gel.png",
    shortDesc: "Hydrating creamy gel featuring glutathione and a multi-ingredient brightening formulation.",
    description: "A creamy gel formulated with glutathione, niacinamide, alpha arbutin, ceramides and hydration-supporting ingredients.",
    keyIngredients: [
      "2% Glutathione",
      "Niacinamide",
      "Squalane",
      "Alpha Arbutin",
      "Ceramide Complex",
      "Tranexamic Acid",
      "Pentavitin",
      "Sodium Hyaluronate",
      "Vitamin E",
      "Bisabolol",
      "Astaxanthin",
      "Ectoin",
      "Licorice Root Extract",
      "Polyglutamic Acid",
      "Moringa Seed Extract",
      "Ferulic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  {
    id: "prod-35",
    slug: "optigluta-forte-glutathione-tablets",
    name: "Biodose Optigluta Forte 600 mg Glutathione Tablets",
    category: "Nutraceuticals & Supplements",
    price: 699,
    size: "10 x 1 x 10 Tablets",
    image: "/products/optigluta-forte-glutathione-tablets.png",
    shortDesc: "Glutathione-based nutraceutical tablet formulation with antioxidant ingredients.",
    description: "A nutraceutical product containing 600 mg glutathione and a combination of additional nutritional ingredients as listed on the packaging.",
    keyIngredients: [
      "600 mg Glutathione",
      "250 mg Grape Seed Extract",
      "150 mg N-Acetyl Cysteine",
      "80 mg Vitamin C",
      "50 mg Alpha Lipoic Acid",
      "50 mg Bilberry Extract",
      "50 mg Milk Thistle",
      "10 mg Astaxanthin",
      "10 mg Coenzyme Q10"
    ],
    howToUse: "Use only according to the product label and advice from a qualified healthcare professional."
  },

  // ==========================================
  // RETINOL – RETIDOSE
  // ==========================================

  {
    id: "prod-36",
    slug: "retidose-03-liposomal-retinol-serum",
    name: "Biodose Retidose 0.3% Liposomal Retinol Face Serum",
    category: "Anti-Aging Serums",
    price: 1099,
    size: "30 ml",
    image: "/products/retidose-03-liposomal-retinol-serum.png",
    shortDesc: "Beginner-positioned liposomal retinol serum with niacinamide and complementary skincare ingredients.",
    description: "A facial serum featuring 0.3% liposomal retinol, niacinamide, vitamin C, rosehip oil and bakuchiol.",
    keyIngredients: [
      "0.3% Liposomal Retinol",
      "3% Niacinamide",
      "2% Vitamin C",
      "1% Rosehip Oil",
      "0.5% Bakuchiol Oil",
      "0.5% Coenzyme Q10"
    ],
    howToUse: "Follow the product packaging and clinic-approved retinol instructions. Retinol products require appropriate sun protection and professional guidance."
  },

  {
    id: "prod-37",
    slug: "retidose-06-liposomal-retinol-serum",
    name: "Biodose Retidose 0.6% Liposomal Retinol Face Serum",
    category: "Anti-Aging Serums",
    price: 1199,
    size: "30 ml",
    image: "/products/retidose-06-liposomal-retinol-serum.png",
    shortDesc: "Liposomal retinol serum positioned for experienced retinol users.",
    description: "A higher-strength retinol formulation featuring 0.6% liposomal retinol with niacinamide, vitamin C, rosehip oil and bakuchiol.",
    keyIngredients: [
      "0.6% Liposomal Retinol",
      "3% Niacinamide",
      "2% Vitamin C",
      "1% Rosehip Oil",
      "0.5% Bakuchiol Oil",
      "0.5% Coenzyme Q10"
    ],
    howToUse: "Follow the product packaging and clinic-approved retinol instructions. Retinol products require appropriate sun protection and professional guidance."
  },

  {
    id: "prod-38",
    slug: "retidose-duo-day-night-serum",
    name: "Biodose Retidose Duo Day & Night Serum",
    category: "Anti-Aging Serums",
    price: 1199,
    size: "2 Units x 30 ml",
    image: "/products/retidose-duo-day-night-serum.png",
    shortDesc: "Chrono-renewal day and night serum combination with phyto-retinol formulations.",
    description: "A two-product skincare combination consisting of a 0.1% phyto-retinol day serum and a 0.5% phyto-retinol night serum.",
    keyIngredients: [
      "0.1% Phyto Retinol Day Serum",
      "0.5% Phyto Retinol Night Serum",
      "Niacinamide",
      "Ethyl Ascorbic Acid",
      "Centella Asiatica Extract",
      "Pentavitin",
      "Sodium Hyaluronate",
      "Ceramide Complex",
      "Coenzyme Q10",
      "Bakuchiol",
      "D-Panthenol",
      "Bisabolol"
    ],
    howToUse: "Use the day and night products according to their individual packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // STRETCH MARK & SCAR CARE – ELASTRYA
  // ==========================================

  {
    id: "prod-39",
    slug: "elastrya-oligopeptide-stretch-marks-solution",
    name: "Biodose Elastrya 2% Oligopeptide-24 Targeted Solution",
    category: "Stretch Mark & Scar Care",
    price: 999,
    size: "50 gm",
    image: "/products/elastrya-oligopeptide-stretch-marks-solution.png",
    shortDesc: "Targeted skincare formulation designed for stretch marks and scar-focused care.",
    description: "A targeted formulation combining Oligopeptide-24, niacinamide, squalane, Centella Asiatica and other skin-conditioning ingredients.",
    keyIngredients: [
      "2% Oligopeptide-24",
      "4% Niacinamide",
      "4% Squalane",
      "3% Centella Asiatica Extract",
      "1% Bakuchiol",
      "1% Matrixyl 3000",
      "1% Pentavitin",
      "1% Marine Collagen",
      "1% Vitamin E",
      "0.5% Allium Cepa",
      "0.5% Sodium Hyaluronate",
      "0.5% Ceramide Complex",
      "0.5% Polyglutamic Acid"
    ],
    howToUse: "Follow the product packaging and clinic-approved skincare instructions."
  },

  // ==========================================
  // DANDRUFF CARE – SCALP 360
  // ==========================================

  {
    id: "prod-40",
    slug: "scalp360-dandruff-free-shampoo",
    name: "Biodose Scalp 360 3X Next-Gen Dandruff Free Shampoo",
    category: "Scalp & Dandruff Care",
    price: 669,
    size: "100 ml",
    image: "/products/scalp360-dandruff-free-shampoo.png",
    shortDesc: "Anti-dandruff shampoo featuring climbazole, ketoconazole and piroctone olamine.",
    description: "A multi-active scalp cleansing formulation featuring three highlighted anti-dandruff ingredients alongside botanical and hair-conditioning ingredients.",
    keyIngredients: [
      "1% Climbazole",
      "1% Ketoconazole",
      "1% Piroctone Olamine",
      "2% Pomegranate Water Extract",
      "Aloe Vera Extract",
      "1% Zinc Pyrithione",
      "1% Niacinamide",
      "1% Salicylic Acid",
      "1% Jojoba Oil",
      "Argan Oil",
      "0.5% Hydrolyzed Wheat Protein",
      "0.2% Lemon Oil",
      "0.1% Tea Tree Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved scalp-care instructions."
  },

  {
    id: "prod-41",
    slug: "scalp360-dandruff-free-lotion",
    name: "Biodose Scalp 360 3X Next-Gen Dandruff Free Lotion",
    category: "Scalp & Dandruff Care",
    price: 499,
    size: "100 ml",
    image: "/products/scalp360-dandruff-free-lotion.png",
    shortDesc: "Scalp lotion formulated with climbazole, ketoconazole and zinc pyrithione.",
    description: "A scalp-care lotion featuring three highlighted anti-dandruff ingredients with niacinamide and additional scalp-conditioning ingredients.",
    keyIngredients: [
      "1% Climbazole",
      "1% Ketoconazole",
      "1% Zinc Pyrithione",
      "Niacinamide",
      "Tea Tree Oil",
      "Salicylic Acid",
      "Hydrolyzed Wheat Protein",
      "Pomegranate Water Extract"
    ],
    howToUse: "Follow the product packaging and clinic-approved scalp-care instructions."
  },

  {
    id: "prod-42",
    slug: "scalp360-tea-tree-hair-oil",
    name: "Biodose Scalp 360 2% Tea Tree Dandruff Free Hair Oil",
    category: "Scalp & Dandruff Care",
    price: 849,
    size: "100 ml",
    image: "/products/scalp360-tea-tree-hair-oil.png",
    shortDesc: "Hair oil formulated with tea tree and botanical oils for scalp and hair care.",
    description: "A botanical hair oil combining tea tree oil with rosemary, argan, neem, olive, jaborandi and lemon oils.",
    keyIngredients: [
      "2% Tea Tree Oil",
      "3% Rosemary Oil",
      "2% Argan Oil",
      "Neem Oil",
      "Olive Oil",
      "Jaborandi Oil",
      "Lemon Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved hair-care instructions."
  },

  {
    id: "prod-43",
    slug: "scalp360-dandruff-free-scrub",
    name: "Biodose Scalp 360 3X Next-Gen Dandruff Free Scrub",
    category: "Scalp & Dandruff Care",
    price: 599,
    size: "100 ml",
    image: "/products/scalp360-dandruff-free-scrub.png",
    shortDesc: "Scalp scrub featuring piroctone olamine, climbazole and salicylic acid.",
    description: "A scalp exfoliating formulation featuring selected anti-dandruff ingredients and skin-conditioning components.",
    keyIngredients: [
      "0.7% Piroctone Olamine",
      "0.5% Climbazole",
      "1% Salicylic Acid",
      "Jojoba Esters",
      "2% Niacinamide",
      "2% Squalane",
      "0.30% Bisabolol",
      "0.20% Tea Tree Oil"
    ],
    howToUse: "Follow the product packaging and clinic-approved scalp-care instructions."
  },

  // ==========================================
  // SUN PROTECTION – PROBIOAQUA
  // ==========================================

  {
    id: "prod-44",
    slug: "probioaqua-prebiotics-sunscreen-gel",
    name: "Biodose ProbioAqua SPF 50 PA++++ Prebiotics Sunscreen Gel",
    category: "Sunscreen & Sun Protection",
    price: 799,
    size: "50 gm",
    image: "/products/probioaqua-prebiotics-sunscreen-gel.png",
    shortDesc: "Prebiotic sunscreen gel featuring SPF 50 PA++++ and skin-conditioning ingredients.",
    description: "A sunscreen gel from the ProbioAqua range featuring UV filters, niacinamide, Centella Asiatica, green tea extract and prebiotic ingredients.",
    keyIngredients: [
      "SPF 50 PA++++",
      "Uvinul MC 80",
      "3% Niacinamide",
      "2% Tinosorb M",
      "2% Zinc Oxide",
      "1% Centella Asiatica",
      "1% Green Tea Extract",
      "1% Microbiome Complex",
      "0.5% Inulin",
      "0.5% Alpha-Glucan Oligosaccharide",
      "0.2% Ferulic Acid"
    ],
    howToUse: "Follow the product packaging for application quantity and reapplication frequency."
  },

  // ==========================================
  // SUN PROTECTION – VELVETSHIELD
  // ==========================================

  {
    id: "prod-45",
    slug: "velvetshield-ultra-matte-detan-sunscreen",
    name: "Biodose VelvetShield SPF 50 PA++++ Ultra Matte Detan Sunscreen",
    category: "Sunscreen & Sun Protection",
    price: 899,
    size: "50 gm",
    image: "/products/velvetshield-ultra-matte-detan-sunscreen.png",
    shortDesc: "Ultra-matte sunscreen featuring SPF 50 PA++++ and a combination of UV filters and skincare ingredients.",
    description: "A sunscreen formulation positioned for sun protection and detan-focused skincare, featuring UV filters, turmeric root oil, silk protein and kojic acid dipalmitate.",
    keyIngredients: [
      "SPF 50 PA++++",
      "Uvinul MC 80",
      "2% Tinosorb M",
      "2% Turmeric Root Oil",
      "1% Silk Protein",
      "Kojic Acid Dipalmitate",
      "0.5% Ferulic Acid",
      "0.5% Daucus Carota Sativa (Carrot) Root Oil"
    ],
    howToUse: "Follow the product packaging for application quantity and reapplication frequency."
  },

  // ==========================================
  // FOOT CARE – VELVETSTEP
  // ==========================================

  {
    id: "prod-46",
    slug: "velvetstep-urea-foot-mousse",
    name: "Biodose VelvetStep 10% Urea Leave-On Foot Mousse",
    category: "Foot Care",
    price: 699,
    size: "100 ml",
    image: "/products/velvetstep-urea-foot-mousse.png",
    shortDesc: "Leave-on foot mousse formulated with urea and moisturizing ingredients for foot care.",
    description: "A foot-care mousse featuring 10% urea, aloe vera, glycerin, niacinamide and moisturizing ingredients.",
    keyIngredients: [
      "10% Urea",
      "15% Aloe Barbadensis Leaf Juice",
      "5% Glycerin",
      "3% Niacinamide",
      "1% Hyaluronic Acid",
      "0.5% Ceramide Complex",
      "0.5% Lactic Acid",
      "0.3% Tea Tree Oil",
      "0.3% Bisabolol"
    ],
    howToUse: "Follow the product packaging and clinic-approved foot-care instructions."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rhea Sharma",
    treatment: "Laser Hair Removal",
    rating: 5,
    comment: "I was very nervous about laser hair removal due to my sensitive skin, but Dr. Parvez Shaikh's team made me feel completely at ease. The cooling laser was painless, and after 6 sessions, I haven't had to wax or shave for 8 months!",
    date: "2 months ago",
    verified: true
  },
  {
    id: 2,
    name: "Mohammad Farhan",
    treatment: "FUE Hair Transplant",
    rating: 5,
    comment: "Dr. Parvez Shaikh and the surgical team handled my 2,800 graft FUE transplant with incredible artistry. The hairline looks completely natural, and my friends can't even tell I had a procedure done. Best decision of my life.",
    date: "3 months ago",
    verified: true
  },
  {
    id: 3,
    name: "Pooja Varma",
    treatment: "Acne Clearance & Chemical Peels",
    rating: 5,
    comment: "My stubborn cystic acne on my cheeks is 100% gone after 4 customized chemical peels and Dr. Parvez Shaikh's medical skincare protocol. Highly recommended for anyone tired of wasting money on random creams.",
    date: "1 month ago",
    verified: true
  },
  {
    id: 4,
    name: "Ananya Deshmukh",
    treatment: "PRP Facial Rejuvenation",
    rating: 5,
    comment: "The clinic atmosphere is peaceful, pristine, and thoroughly professional. The PRP treatment restored life and glow to my dull skin before my wedding. The online booking and payment was seamless.",
    date: "4 weeks ago",
    verified: true
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 1,
    title: "Personalized Consultation",
    description: "Every treatment starts with a 1-on-1 doctor assessment using digital dermoscopy to diagnose your skin's root needs.",
    icon: "Stethoscope"
  },
  {
    id: 2,
    title: "Professional Care",
    description: "Treatments are carried out strictly by certified doctors and trained medical aestheticians under clinical protocols.",
    icon: "ShieldCheck"
  },
  {
    id: 3,
    title: "Modern Treatment Approach",
    description: "Triple-wavelength laser systems, hospital-grade sterilization, and FDA-cleared energy devices ensure safe, lasting outcomes.",
    icon: "Sparkles"
  },
  {
    id: 4,
    title: "Patient-Focused Experience",
    description: "Discreet private suites, transparent pricing, advance payment confirmation, and dedicated post-care follow-up support.",
    icon: "HeartHandshake"
  }
];
