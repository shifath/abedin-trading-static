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
    heroDesc: "Injection & blow molding lines, construction gear, feed mills, cargo lifts, and generators. Contact us with your MOQ and port for a Proforma Invoice.",
    orderLabel: "Request Quote / Order",
    categories: ["All", "Injection Molding", "Blow Molding", "Construction", "Feed Mill", "Lift", "Generator"]
  },
  sams_stallion: {
    name: "Sam's Stallion",
    tagline: "Sportswear & Performance Gloves",
    logo: "assets/logos/sams-stallion.jpg",
    heroTitle: "Sportswear, Team Kits & Gloves",
    heroDesc: "Training gloves, match gear, and athletic apparel for clubs and distributors. Reach out directly via email or WhatsApp to place bulk or sample orders.",
    orderLabel: "Order via Contact",
    categories: ["All", "Gloves", "Team Kits", "Training Wear", "Accessories"]
  },
  satin_trade_int: {
    name: "Satin Trade Int.",
    tagline: "Business Beyond Borders · Printing & Imports",
    logo: "assets/logos/satin-trade-int.jpg",
    heroTitle: "Printing Machinery, Packaging & Imports",
    heroDesc: "Flexo & offset presses, die-cutting units, thermal labels, corrugated cartons, foils, and imported print consumables.",
    orderLabel: "Inquire to Order",
    categories: ["All", "Printing Presses", "Packaging", "Labels & Foils", "Consumables"]
  }
};

const CATALOG_ITEMS = [
  // Abedin Trading
  {
    id: "at-1", store: "abedin_trading", sku: "AT-IM-250",
    name: "250T Hydraulic Injection Molding Machine", category: "Injection Molding",
    price: "From $28,500", moq: "1 unit", specs: "Servo drive · 380V/3P · Lead time 4–6 wks",
    image: "assets/products/injection-molding.jpg"
  },
  {
    id: "at-2", store: "abedin_trading", sku: "AT-BM-04",
    name: "Automatic PET Blow Molding Line", category: "Blow Molding",
    price: "From $19,200", moq: "1 unit", specs: "Up to 2L bottles · PLC control",
    image: "assets/products/blow-molding.jpg"
  },
  {
    id: "at-3", store: "abedin_trading", sku: "AT-GN-100",
    name: "100 kVA Silent Diesel Generator", category: "Generator",
    price: "From $9,400", moq: "2 units", specs: "Soundproof canopy · 50/60Hz",
    image: "assets/products/generator.jpg"
  },
  {
    id: "at-4", store: "abedin_trading", sku: "AT-FM-5T",
    name: "Commercial Feed Mill Pelleting Unit", category: "Feed Mill",
    price: "From $12,800", moq: "1 set", specs: "Poultry & cattle feed · Heavy-duty die",
    image: "assets/products/feed-mill.jpg"
  },

  // Sam's Stallion
  {
    id: "ss-1", store: "sams_stallion", sku: "SS-GLV-12",
    name: "Pro Leather Training & Sparring Gloves", category: "Gloves",
    price: "$24 / pair", moq: "20 pairs", specs: "10oz, 12oz, 14oz, 16oz · Multi-layer foam",
    image: "assets/products/boxing-gloves.jpg"
  },
  {
    id: "ss-2", store: "sams_stallion", sku: "SS-KIT-09",
    name: "Sublimated Club Jersey & Short Set", category: "Team Kits",
    price: "$11 / set", moq: "50 sets", specs: "Breathable mesh · Custom cresting",
    image: "assets/products/team-kit.jpg"
  },
  {
    id: "ss-3", store: "sams_stallion", sku: "SS-TRK-04",
    name: "Woven Warm-Up Tracksuit", category: "Training Wear",
    price: "$19 / set", moq: "30 sets", specs: "Zip pockets · Unisex sizing S–3XL",
    image: "assets/products/tracksuit.jpg"
  },

  // Satin Trade Int.
  {
    id: "sti-1", store: "satin_trade_int", sku: "STI-FX-6C",
    name: "6-Color CI Flexographic Printing Press", category: "Printing Presses",
    price: "From $64,000", moq: "1 unit", specs: "Film, foil & paper · High-speed drying",
    image: "assets/products/flexo-press.jpg"
  },
  {
    id: "sti-2", store: "satin_trade_int", sku: "STI-LBL-50",
    name: "Thermal Transfer & Barcode Label Rolls", category: "Labels & Foils",
    price: "$1.85 / roll", moq: "500 rolls", specs: "Custom cores · Smudge-resistant",
    image: "assets/products/label-rolls.jpg"
  },
  {
    id: "sti-3", store: "satin_trade_int", sku: "STI-PKG-02",
    name: "Export Corrugated Carton Supply", category: "Packaging",
    price: "From $0.65 / box", moq: "2,000 pcs", specs: "5-ply & 7-ply · Custom die-cut",
    image: "assets/products/cartons.jpg"
  }
];