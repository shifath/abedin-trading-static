const CONTACT_INFO = {
  ceo: "Adv. Sam Abedin",
  phones: "+8801410035399 | +8613150700439 (China)",
  whatsapp: "8801410035399",
  email: "abedintrading32@gmail.com",
  address: "House: 21, Sector 11, Uttara, Dhaka, Bangladesh"
};

const STORE_CONFIG = {
  abedin_trading: {
    name: "Abedin Trading",
    tagline: "Industrial Machinery & B2B RFQ",
    logo: "assets/logos/abedin-trading.jpg",
    heroTitle: "Industrial Machinery & Plant Equipment",
    heroDesc: "Injection & blow molding lines, construction gear, feed mills, cargo lifts, generators, cranes, hoists, pallet trucks, winches, rigging hardware, and jacks. Click any item to view grouped product models and images.",
    orderLabel: "Request Quote / Order",
    categories: ["All", "Injection Molding", "Blow Molding", "Construction", "Feed Mill", "Lift", "Generator", "Cranes & Hoists", "Material Handling", "Rigging & Hardware", "Jacks & Trolleys"]
  },
  sams_stallion: {
    name: "Sam's Stallion",
    tagline: "Sportswear & Performance Gloves",
    logo: "assets/logos/sams-stallion.jpg",
    heroTitle: "Sportswear, Training Gear & Gloves",
    heroDesc: "Training gloves, head guards, speed balls, and athletic sportswear for clubs and distributors. Reach out directly via email or WhatsApp.",
    orderLabel: "Order via Contact",
    categories: ["All", "Gloves", "Protective Gear", "Training Gear", "Sportswear"]
  },
  satin_trade_int: {
    name: "Satin Trade Int.",
    tagline: "General Merchandise, Household & Trade",
    logo: "assets/logos/satin-trade-int.jpg",
    heroTitle: "Household Items, Kitchenware, Leather & Stationery",
    heroDesc: "Household items, kitchenware, leather products, stationery, toys, and imported general merchandise. Reach out for bulk orders and trade inquiries.",
    orderLabel: "Inquire to Order",
    categories: ["All", "Household Items", "Kitchen Items", "Leather Products", "Stationery", "Toys"]
  }
};

const CATALOG_ITEMS = [
  // Abedin Trading
  {
    id: "at-1", store: "abedin_trading", sku: "AT-IM-250",
    name: "250T Hydraulic Injection Molding Machine", category: "Injection Molding",
    specs: "Servo drive · 380V/3P · Lead time 4–6 wks",
    image: "assets/abedin_trading/injection_molding.jpg",
    images: ["assets/abedin_trading/injection_molding.jpg"]
  },
  {
    id: "at-2", store: "abedin_trading", sku: "AT-BM-04",
    name: "Automatic PET Blow Molding Line", category: "Blow Molding",
    specs: "Up to 2L bottles · PLC control",
    image: "assets/abedin_trading/blow_molding.jpg",
    images: ["assets/abedin_trading/blow_molding.jpg"]
  },
  {
    id: "at-3", store: "abedin_trading", sku: "AT-GN-100",
    name: "100 kVA Silent Diesel Generator", category: "Generator",
    specs: "Soundproof canopy · 50/60Hz",
    image: "assets/abedin_trading/generator.jpg",
    images: ["assets/abedin_trading/generator.jpg"]
  },
  {
    id: "at-4", store: "abedin_trading", sku: "AT-FM-5T",
    name: "Commercial Feed Mill Pelleting Unit", category: "Feed Mill",
    specs: "Poultry & cattle feed · Heavy-duty die",
    image: "assets/abedin_trading/feed_mill.jpg",
    images: ["assets/abedin_trading/feed_mill.jpg"]
  },
  {
    id: "at-5", store: "abedin_trading", sku: "AT-CONST-50",
    name: "Heavy-Duty Construction Equipment & Mixer", category: "Construction",
    specs: "Robust build · Site-ready durability",
    image: "assets/abedin_trading/construction.jpg",
    images: ["assets/abedin_trading/construction.jpg"]
  },
  {
    id: "at-6", store: "abedin_trading", sku: "AT-LFT-05",
    name: "Heavy-Duty Hydraulic Cargo & Freight Lift", category: "Lift",
    specs: "2T–5T capacity · Vertical platform lift · Safety anti-drop brakes",
    image: "assets/abedin_trading/cargo_lift.webp",
    images: [
      "assets/abedin_trading/cargo_lift.webp",
      "assets/abedin_trading/lift.jpg"
    ]
  },
  {
    id: "at-7", store: "abedin_trading", sku: "AT-CRN-HST",
    name: "Industrial Cranes, Jib Cranes & Chain Hoists Collection", category: "Cranes & Hoists",
    specs: "7 grouped models · Electric & manual hoists · Jib & gantry cranes",
    image: "assets/abedin_trading/electric_chain.jpeg",
    images: [
      "assets/abedin_trading/electric_chain.jpeg",
      "assets/abedin_trading/Electric-Chain-Hoist.jpg",
      "assets/abedin_trading/chain_hoist.jpg",
      "assets/abedin_trading/chain_hoist_2.jpg",
      "assets/abedin_trading/hoist.jpg",
      "assets/abedin_trading/crane.jpeg",
      "assets/abedin_trading/360_degree_rotating_jib_crane.jpg"
    ]
  },
  {
    id: "at-8", store: "abedin_trading", sku: "AT-MHP-STK",
    name: "Pallet Trucks, Hand Stackers & Magnetic Lifters Collection", category: "Material Handling",
    specs: "5 grouped models · 1T-3T capacity · Hydraulic & magnetic lifting",
    image: "assets/abedin_trading/heavy-duty-manual-hydraulic-pallet-stacker.jpg",
    images: [
      "assets/abedin_trading/heavy-duty-manual-hydraulic-pallet-stacker.jpg",
      "assets/abedin_trading/HYDRAULICHANDSTACKERTRUCK.png",
      "assets/abedin_trading/manual_stacker.jpg",
      "assets/abedin_trading/hydraulic_pallet_truck.jpg",
      "assets/abedin_trading/kawasaki-magnetic-lifter.jpg"
    ]
  },
  {
    id: "at-9", store: "abedin_trading", sku: "AT-WNC-SHK",
    name: "Industrial Winches, Lifting Hooks & Rigging Shackles", category: "Rigging & Hardware",
    specs: "4 grouped models · High tensile steel · Certified load rated",
    image: "assets/abedin_trading/hydrauic_winch.jpg",
    images: [
      "assets/abedin_trading/hydrauic_winch.jpg",
      "assets/abedin_trading/wenches.jpg",
      "assets/abedin_trading/lifting_hooks.jpg",
      "assets/abedin_trading/shackles.jpg"
    ]
  },
  {
    id: "at-10", store: "abedin_trading", sku: "AT-CHN-SLG",
    name: "Alloy Lifting Chains, Chain Slings & Flat Webbing Slings", category: "Rigging & Hardware",
    specs: "4 grouped models · G80/G100 alloy steel · Woven webbing",
    image: "assets/abedin_trading/alloy_lifting_chains.jpg",
    images: [
      "assets/abedin_trading/alloy_lifting_chains.jpg",
      "assets/abedin_trading/chain.jpg",
      "assets/abedin_trading/chain_slings.jpg",
      "assets/abedin_trading/flat-webbing-slings.jpg"
    ]
  },
  {
    id: "at-11", store: "abedin_trading", sku: "AT-JCK-TRL",
    name: "Hydraulic Jacks, Beam Trolleys, Cargo Skates & Load Binders", category: "Jacks & Trolleys",
    specs: "5 grouped models · Low clearance toe jacks · Heavy machinery skates",
    image: "assets/abedin_trading/hydraulic_jack.webp",
    images: [
      "assets/abedin_trading/hydraulic_jack.webp",
      "assets/abedin_trading/hydraulic_toe_jack.jpg",
      "assets/abedin_trading/beam_trolleys.jpg",
      "assets/abedin_trading/cargo_skates_trolleys.jpg",
      "assets/abedin_trading/load_binder.jpg"
    ]
  },

  // Sam's Stallion
  {
    id: "ss-1", store: "sams_stallion", sku: "SS-GLV-12",
    name: "Pro Leather Training & Sparring Gloves", category: "Gloves",
    specs: "10oz, 12oz, 14oz, 16oz · Multi-layer foam",
    image: "assets/sam's_stallion/boxing_gloves.jpg"
  },
  {
    id: "ss-2", store: "sams_stallion", sku: "SS-HG-01",
    name: "Professional Boxing & Sparring Head Guard", category: "Protective Gear",
    specs: "Full face protection · Shock absorption padding",
    image: "assets/sam's_stallion/head_gaurd.jpg"
  },
  {
    id: "ss-3", store: "sams_stallion", sku: "SS-SB-05",
    name: "Reflex Speed Ball & Training Set", category: "Training Gear",
    specs: "Adjustable height · Heavy-duty spring base",
    image: "assets/sam's_stallion/speed_ball.jpg"
  },
  {
    id: "ss-4", store: "sams_stallion", sku: "SS-SW-09",
    name: "Sublimated Athletic Sportswear & Team Kit", category: "Sportswear",
    specs: "Breathable moisture-wicking fabric · Custom colors",
    image: "assets/sam's_stallion/sports_wear.jpg"
  },

  // Satin Trade Int.
  {
    id: "sti-1", store: "satin_trade_int", sku: "STI-HH-01",
    name: "Premium Household Items & Daily Essentials", category: "Household Items",
    specs: "Durable design · Home & utility storage",
    image: "assets/Satin_trade_int/household_items.jpg"
  },
  {
    id: "sti-2", store: "satin_trade_int", sku: "STI-KT-02",
    name: "Stainless Steel & Quality Kitchenware Items", category: "Kitchen Items",
    specs: "Food-grade materials · Modern finish",
    image: "assets/Satin_trade_int/kitchen_items.png"
  },
  {
    id: "sti-3", store: "satin_trade_int", sku: "STI-LP-03",
    name: "Genuine Leather Goods & Accessories", category: "Leather Products",
    specs: "Finest grain leather · Handcrafted durability",
    image: "assets/Satin_trade_int/leather_products.jpg"
  },
  {
    id: "sti-4", store: "satin_trade_int", sku: "STI-ST-04",
    name: "Office & School Stationery Supplies", category: "Stationery",
    specs: "Bulk pack · Premium paper & writing gear",
    image: "assets/Satin_trade_int/stationery.jpg"
  },
  {
    id: "sti-5", store: "satin_trade_int", sku: "STI-TY-05",
    name: "Educational & Fun Toys Collection", category: "Toys",
    specs: "Child-safe materials · Certified quality",
    image: "assets/Satin_trade_int/toys.jpg"
  }
];
