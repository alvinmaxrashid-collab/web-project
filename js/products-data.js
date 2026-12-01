// Data configuration for PALMERS GROUP - Stationery & Business Services Organization

// Admin & Executive Information
const adminInfo = {
  organizationName: "PALMERS GROUP",
  tagline: "Premier Printing, Document Publishing, Research & Stationery Center",
  adminDeskStatus: "Online & Dispatch Ready",
  officeHours: "Monday –  7:30 PM | Sunday: 10:00 AM – 6:00 PM",
  adminRoom: "Bugema University Containers",
  headAdmin: "Eliaman Mghweno (Executive Head), Rashid Abdul (Operations Admin)",
  adminHotline: "(+256)770608580",
  adminEmail: "admin@palmersgroup.com",
  treasuryEmail: "treasurer@palmersgroup.com",
  dispatchHotline: "(+256)770608580",
  systemStatus: "Production Floor Operational (12 Industrial Printers Active)",
  notice: "All official purchase orders, university tenders, and express document printing requests are reviewed directly by the Administration Desk within 30 minutes."
};

const serviceRates = [
  { id: "printing-copying", name: "Printing & Copying", price: 100, unit: "page", quantityLabel: "pages" },
  { id: "scanning", name: "Scanning", price: 500, unit: "page", quantityLabel: "pages" },
  { id: "lamination", name: "Lamination", price: 2000, unit: "document", quantityLabel: "documents" },
  { id: "tape-binding", name: "Tape Binding", price: 1500, unit: "book", quantityLabel: "books" },
  { id: "spiral-binding", name: "Spiral Binding", price: 2500, unit: "book", quantityLabel: "books" },
  { id: "editing", name: "Editing", price: 500, unit: "page", quantityLabel: "pages" }
];

// Leadership & Management Team
const leadershipTeam = [
  {
    id: "exec-1",
    name: "Eliaman Mghweno",
    role: "Executive Head (CEO)",
    category: "Executive",
    badge: "Executive Head",
    bio: "Eliaman leads PALMERS GROUP and oversees its strategic direction, partnerships, and overall administration.",
    email: "eliaman@gmail.com",
    phone: "+256770608580",
    image: "CEO.jpeg",
    specialty: "Institutional Tenders & Organizational Governance",
    adminResponsibilities: "Overall organizational oversight, university partnerships, and executive client agreements."
  },
  {
    id: "exec-2",
    name: "Rashid Veeny",
    role: "Operations Administrator",
    category: "Management",
    badge: "Operations Admin",
    bio: "Rashid oversees day-to-day operations and helps coordinate service delivery, production workflows, and customer requests.",
    email: "alvinmaxrashid@gmail.com",
    phone: "+256753032559",
    image: "MANAGER.jpg",
    specialty: "Industrial Print Logistics",
    adminResponsibilities: "Workflow dispatch, workshop staffing, urgent express queues, and equipment calibrations."
  },
  {
    id: "exec-3",
    name: "Cythia Kichwa",
    role: "Company Treasurer",
    category: "Finance",
    badge: "Treasurer Admin",
    bio: "Cythia oversees company financial administration, records, and treasury matters.",
    email: "treasurer@palmersgroup.com",
    phone: "+254742686643",
    image: "FINANCE.png",
    specialty: "Institutional Credit Facilities & Fiscal Auditing",
    adminResponsibilities: "Credit authorizations, accounts receivable/payable, tender quotes, and contract billing."
  },
  {
    id: "exec-4",
    name: "Galaxy graph",
    role: "Graphic Design Manager",
    category: "Design",
    badge: "Design Lead",
    bio: "Galaxy leads the graphic design team, creating brand identities, promotional materials, and publication layouts.",
    email: "galaxygraphceo@gmail.com",
    image: "Galaxy%20graph.jpg",
    specialty: "Brand Identity, Pre-Press Vector & Typography",
    adminResponsibilities: "Visual standards compliance, artwork prepress certification, and brand packaging."
  },
  {
    id: "exec-5",
    name: "Pr. Patrick Mthomi",
    role: "Academic Research & Editorial Manager",
    category: "Research",
    badge: "Editorial Lead",
    bio: "Patrick supports academic research and editing, including thesis formatting, citation compliance, and proofreading.",
    email: "research@palmersgroup.com",
    phone: "+254728579571",
    image: "patrick.png",
    specialty: "Scholarly Research, Peer-Review Editing & Theses",
    adminResponsibilities: "Academic integrity auditing, plagiarism analysis, and thesis formatting standards."
  }
];

// Comprehensive Core Services (Printing, Scanning, Laminating, Binding, Research, Editing, Design, Supplies)
const fullServicesList = [
  {
    id: "srv-print",
    icon: "bi-printer-fill",
    title: "Printing & Copying",
    subtitle: "Document printing, copying & bulk jobs",
    image: "PRINTER.png",
    description: "Industrial laser and offset printing with crisp 1200+ DPI resolution on premium 80gsm to 350gsm bond, silk, and glossy stocks. From urgent multi-page booklets to A0 architectural CAD plots.",
    features: [
      "Ultra-vibrant digital color & deep black laser printing",
      "Wide format engineering & architectural plots up to A0",
      "Automated duplex collation, folding, and stapling",
      "Same-day high volume capacity up to 50,000 prints"
    ],
    pricing: "UGX 100 / page",
    badge: "High Demand"
  },
  {
    id: "srv-scan",
    icon: "bi-upc-scan",
    title: "Document Scanning & Digitization",
    subtitle: "High-Resolution OCR, Legal Archiving & Cloud Storage",
    image: "SCREEN%202.png",
    description: "Transform filing cabinets, legal briefs, blueprints, and manuscripts into searchable, high-resolution PDFs with smart optical character recognition (OCR) and encrypted delivery.",
    features: [
      "High-speed duplex sheet-fed scanning (120 ppm)",
      "Flatbed optical scanning for delicate archival documents",
      "Full OCR searchable text generation (PDF/A standard)",
      "Direct encrypted email dispatch or USB delivery"
    ],
    pricing: "UGX 500 / page",
    badge: "Same-Day OCR"
  },
  {
    id: "srv-lam",
    icon: "bi-layers-fill",
    title: "Heavy-Duty Thermal Laminating",
    subtitle: "Pouch & Roll Encapsulation (Gloss & Matte)",
    image: "Laminator.png",
    description: "Provide waterproof, UV-shielded, wipeable protection for certificates, ID cards, classroom teaching aids, menus, and blueprints from pocket card sizes up to wide meter-wide rolls.",
    features: [
      "Thickness options from 80 to 250 heavy-gauge microns",
      "Ultra-crystal high gloss or non-glare satin matte",
      "Pocket size (54x86mm) up to wide continuous roll lengths",
      "Heat-bonded moisture & tear resistance"
    ],
    pricing: "UGX 2,000 / document",
    badge: "100% Waterproof"
  },
  {
    id: "srv-bind",
    icon: "bi-journal-bookmark-fill",
    title: "Professional Bookbinding & Finishing",
    subtitle: "Hardcover Thesis, Spiral Twin-Wire & Thermal Glue",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    description: "Elevate your documents into university-approved dissertations, company board manuals, or executive proposals. Includes hot-stamped gold or silver foil spine debossing.",
    features: [
      "Hardcover thesis binding conforming to university guidelines",
      "Gold & silver hot-foil spine and cover stamping",
      "Twin-loop metal wire and lay-flat plastic comb binding",
      "Perfect thermal adhesive binding with spine wrapping"
    ],
    pricing: "Tape: UGX 1,500 / book · Spiral: UGX 2,500 / book",
    badge: "Academic Grade"
  },
  {
    id: "srv-research",
    icon: "bi-search-heart",
    title: "Scholarly & Corporate Research Support",
    subtitle: "Literature Review, Data Indexing & Citation Audit",
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=800&q=80",
    description: "Rigorous academic and market research assistance guided by Prof. Mensah. We assist in gathering peer-reviewed literature, empirical data synthesis, and comprehensive reference compiling.",
    features: [
      "Access to global academic journal indexes & archives",
      "Quantitative & qualitative study data organization",
      "Standard reference formatting: APA 7th, Harvard, IEEE, MLA",
      "Strict academic integrity and non-disclosure standards"
    ],
    pricing: "Custom scope consultation",
    badge: "Prof. Led"
  },
  {
    id: "srv-edit",
    icon: "bi-pencil-square",
    title: "Professional Proofreading & Editing",
    subtitle: "Grammar, Academic Syntax & Plagiarism Reduction",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    description: "Our certified editors refine your doctoral theses, journal articles, and business proposals to ensure flawless clarity, eloquent academic tone, and seamless grammatical precision.",
    features: [
      "Line-by-line syntax, diction, and flow enhancements",
      "Track-changes transparency with editorial comments",
      "In-depth similarity & plagiarism report analysis",
      "Express 24-hour editorial turnaround available"
    ],
    pricing: "UGX 500 / page",
    badge: "Guaranteed Polish"
  },
  {
    id: "srv-design",
    icon: "bi-palette-fill",
    title: "Graphic Design & Brand Identity",
    subtitle: "Logos, Publication Layouts, Collateral & Banners",
    image: "PHOTOS%20FROM%20GRAPHICS.png",
    description: "Award-winning visual creativity by Elena Rostova's studio. We craft modern vector logos, company profiles, pull-up banners, flyers, and ready-to-print digital vector graphics.",
    features: [
      "Original vector logo creation with brand guidelines",
      "Corporate letterheads, business cards & envelopes",
      "Event banners, rollup displays & packaging",
      "Complete print-ready pre-press Adobe files (AI, PDF)"
    ],
    pricing: "Package & hourly rates available",
    badge: "Award Winning"
  },
  {
    id: "srv-supplies",
    icon: "bi-box-seam-fill",
    title: "Stationery & Wholesale Supplies",
    subtitle: "Copier Paper Reams, Executive Gifts & Office Tools",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80",
    description: "Direct wholesale and retail inventory of 80gsm A4 copier paper boxes, premium leather journals, laser-engraved bamboo writing pens, desk organizers, and art kits.",
    features: [
      "Pallet & box supply of 80gsm ultra-white copier paper",
      "Custom corporate embossed leather gift notebooks",
      "Laser-engraved eco-friendly bamboo pens",
      "Next-day office delivery with bulk discount pricing"
    ],
    pricing: "Competitive wholesale catalog rates",
    badge: "In Stock"
  }
];

// Product packages & supplies catalog
const stationeryProducts = [
  {
    id: "prod-print-thesis",
    name: "Hardcover Thesis Printing & Binding Package",
    category: "academic-service",
    categoryLabel: "Academic & Binding",
    badge: "University Standard",
    rating: 5.0,
    reviews: 184,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    description: "Complete academic package: Double-sided 100gsm acid-free color printing, genuine leatherette hard cover, gold or silver foil letter debossing, and compliance with university thesis guidelines.",
    specs: ["Gold/Silver Spine & Cover Foil", "100 GSM Archival White Paper", "Includes Ribbon Bookmark", "Same-Day / 24h Express Available"]
  },
  {
    id: "prod-design-kit",
    name: "Corporate Brand Identity & Logo Package",
    category: "design-service",
    categoryLabel: "Graphic Design",
    badge: "Full Package",
    rating: 4.9,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive corporate branding: 3 custom logo concepts, brand guidelines book, business card design, letterhead & envelope layout, plus ready-to-print vector files (AI, PDF, PNG).",
    specs: ["3 Initial Design Concepts", "Unlimited Revisions", "Print-Ready Vector Files", "Complete Stationery Templates Included"]
  },
  {
    id: "prod-editing-pkg",
    name: "Comprehensive Thesis / Manuscript Editing (Up to 10k Words)",
    category: "research-service",
    categoryLabel: "Research & Editorial",
    badge: "Certified Editors",
    rating: 5.0,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    description: "In-depth proofreading, grammatical syntax correction, citation audit (APA, Harvard, Chicago, IEEE), readability improvement, and academic consistency review with detailed Track Changes.",
    specs: ["Line-by-Line Linguistic Editing", "Citation & Bibliography Check", "Plagiarism & Similarity Review", "Includes Direct Editor Notes"]
  },
  {
    id: "prod-paper-box",
    name: "Ultra-White 80 GSM A4 Copier Paper (Box of 5 Reams / 2,500 Sheets)",
    category: "stationery",
    categoryLabel: "Stationery Supplies",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 430,
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
    description: "Jam-free, high opacity 80gsm pure wood pulp paper engineered for laser printing, high-speed photocopiers, and duplex commercial scanning.",
    specs: ["104% Brightness (CIE 167)", "Jam-Free Guarantee", "Acid-Free Archival Longevity", "5 Reams (500 Sheets per ream)"]
  },
  {
    id: "prod-lam-pouches",
    name: "Heavy-Duty Thermal Laminating Pouches A4 (Pack of 100)",
    category: "stationery",
    categoryLabel: "Stationery Supplies",
    badge: "Supplies",
    rating: 4.8,
    reviews: 110,
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80",
    description: "125 Micron crystal-clear gloss thermal laminating film pouches. Bubble-free bonding for documents, diplomas, IDs, signs, and classroom visual materials.",
    specs: ["125 Micron (2x125 = 250 Total)", "Rounded Safety Corners", "Moisture & Tear Proof", "Works with all standard laminators"]
  },
  {
    id: "prod-spiral-comb",
    name: "Spiral Wire & Comb Binding Service (Per Document)",
    category: "academic-service",
    categoryLabel: "Binding & Finishing",
    badge: "Instant Service",
    rating: 4.9,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
    description: "Includes heavy frosted transparent PVC front cover, rigid 350gsm leathergrain back card, and twin-loop metal wire or plastic comb spine for lay-flat reading.",
    specs: ["Up to 300 Pages Capacity", "Frosted Clear Protective Cover", "Durable Twin-Wire Spine", "Same-Hour In-Shop Turnaround"]
  },
  {
    id: "prod-exec-leather",
    name: "Executive Leatherbound Notebook with Custom Debossed Logo",
    category: "stationery",
    categoryLabel: "Stationery Supplies",
    badge: "Custom Debossed",
    rating: 5.0,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    description: "192 ruled pages of 120gsm fountain-pen friendly ivory paper with refillable PU leather cover, ribbon bookmark, pen loop, and custom company logo stamping.",
    specs: ["192 Ruled Ivory Pages", "120 GSM Acid-Free Paper", "Foil Stamping Included on Bulk", "Inner Expandable Pocket"]
  },
  {
    id: "prod-bamboo-pens",
    name: "Eco-Friendly Bamboo Ballpoint Pens with Laser Engraving (Pack of 50)",
    category: "stationery",
    categoryLabel: "Stationery Supplies",
    badge: "Eco Choice",
    rating: 4.9,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1569683795645-b62e50fbf103?auto=format&fit=crop&w=800&q=80",
    description: "Natural organic bamboo barrel with 0.7mm smooth German black gel ink. Includes custom laser engraving of your organization name or logo.",
    specs: ["100% Biodegradable Barrel", "Custom Laser Engraved", "Refillable Gel Cartridge", "Plastic-Free Packaging"]
  }
];

// Company FAQs
const faqsData = [
  {
    q: "How fast can you print, bind, and laminate my thesis or document?",
    a: "We offer express same-day turnaround! Standard spiral/comb binding and laminating can be completed within 1 to 2 hours in our Palmers Group facility. Hardcover thesis binding with gold foil debossing takes 4 to 24 hours depending on queue and quantity."
  },
  {
    q: "How does the research assistance and editing service operate?",
    a: "You submit your draft, brief, or proposal through our quote form or via email to research@palmersgroup.com. Prof. Mensah and our certified editorial managers review your word count and guidelines, delivering line-by-line Track Changes edits, reference compliance checks, and similarity reduction reports."
  },
  {
    q: "Can I send files online for printing and scanning without visiting in person?",
    a: "Yes! You can email your PDFs or design files directly to print@palmersgroup.com or use the contact form on this website. We prepare, print, bind, and pack your job, and can dispatch it to your doorstep via courier or hold it for quick counter pickup."
  },
  {
    q: "What graphic design services do you offer?",
    a: "Our creative department, led by Elena Rostova, creates everything from corporate logos, brand manuals, and letterheads to promotional flyers, pull-up banners, packaging, and book covers. We deliver 100% print-ready vector files."
  },
  {
    q: "Who should I contact for large corporate contracts or institutional invoicing?",
    a: "For credit accounts, university tenders, or monthly corporate supplies, please contact our Company Treasurer Cythia Kichwa at treasurer@palmersgroup.com or Operations Admin Rashid Abdul at admin@palmersgroup.com."
  }
];

// Customer Testimonials
const companyTestimonials = [
  {
    quote: "Palmers Group handled my PhD dissertation from editing and citation check to gold-embossed hardcover binding. The quality was sublime and passed university review effortlessly!",
    name: "Dr. Amanda Wright",
    role: "Researcher",
    organization: "National University",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "Our law firm relies on Palmers Group for urgent courtroom document printing, high-volume scanning, and lamination. Their turnaround is lightning-fast and error-free.",
    name: "Arthur Sterling, Esq.",
    role: "Managing Partner",
    organization: "Sterling & Ross Legal LLP",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "Their graphic design team completely revamped our company brand identity and stationery suites. The branded debossed journals and bamboo pens were a smash hit at our conference.",
    name: "Lydia Chen",
    role: "Head of Marketing",
    organization: "Veloce Technologies",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  }
];
