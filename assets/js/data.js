const CONTACT_INFO = {
  ceo: "Adv. Sam Abedin",
  phones: "+8801410035399 (WhatsApp) | +8613150700439 (China / 中国)",
  whatsapp: "8801410035399",
  email: "abedintrading32@gmail.com",
  address: "House: 21, Sector 11, Uttara, Dhaka, Bangladesh",
  address_zh: "孟加拉国 达卡市 乌塔拉 11区 21号"
};

const TRANSLATIONS = {
  en: {
    brandName: "ABEDIN TRADING GROUP",
    brandTag: "Manufacturer · Importer · Wholesaler",
    allStores: "All Stores",
    abedinTrading: "Abedin Trading",
    samsStallion: "Sam's Stallion",
    satinTradeInt: "Satin Trade Int.",
    searchPlaceholder: "Search SKU, machine type, specs...",
    searchStallion: "Search gloves, kits, SKU, sizes...",
    searchSti: "Search presses, cartons, labels, SKU...",
    emailRfq: "Email RFQ Desk",
    emailSales: "Email Sales Desk",
    emailTrade: "Email Trade Desk",
    viewGallery: "View Gallery",
    requestQuote: "Request Quote / Order",
    orderViaContact: "Order via Contact",
    inquireToOrder: "Inquire to Order",
    orderViaContactTitle: "Order via Contact",
    yourName: "Your Name",
    companyPort: "Company / Port",
    clubBusinessCountry: "Club / Business / Country",
    quantity: "Quantity",
    quantityAndSizes: "Quantity & Sizes",
    notes: "Notes",
    sendEmailInquiry: "Send Email Inquiry",
    whatsappOrder: "WhatsApp Order",
    close: "Close",
    hubTitle: "Select a Storefront",
    hubDesc: "Choose one of our dedicated divisions below to browse catalogs, configure quantities, or place an order.",
    hubCeoPill: "Adv. SAM ABEDIN · CEO · Manufacturer · Importer · Wholesaler",
    enterStore: "Enter Store →",
    categoriesCount: "Categories",
    phoneLabel: "Phone (BD / China)",
    emailLabel: "Email",
    headOfficeLabel: "Head Office",
    langButton: "中文"
  },
  zh: {
    brandName: "阿贝丁贸易集团",
    brandTag: "制造商 · 进口商 · 批发商",
    allStores: "全部店铺",
    abedinTrading: "阿贝丁贸易",
    samsStallion: "山姆种马",
    satinTradeInt: "萨丁国际贸易",
    searchPlaceholder: "搜索SKU、机械类型、规格...",
    searchStallion: "搜索手套、套装、SKU、尺码...",
    searchSti: "搜索压机、纸箱、标签、SKU...",
    emailRfq: "发送询价邮件 (RFQ)",
    emailSales: "发送销售邮件",
    emailTrade: "发送贸易邮件",
    viewGallery: "查看图库",
    requestQuote: "请求报价 / 订购",
    orderViaContact: "通过联系方式订购",
    inquireToOrder: "咨询订购",
    orderViaContactTitle: "通过联系方式订购",
    yourName: "您的姓名",
    companyPort: "公司 / 港口",
    clubBusinessCountry: "俱乐部 / 企业 / 国家",
    quantity: "数量",
    quantityAndSizes: "数量与尺码",
    notes: "备注",
    sendEmailInquiry: "发送电子邮件询价",
    whatsappOrder: "WhatsApp订购",
    close: "关闭",
    hubTitle: "选择店铺专区",
    hubDesc: "请选择下方我们的专业业务部门之一以浏览产品目录、配置数量或提交订单。",
    hubCeoPill: "Adv. SAM ABEDIN · 总裁 · 制造商 · 进口商 · 批发商",
    enterStore: "进入店铺 →",
    categoriesCount: "个产品分类",
    phoneLabel: "电话 (孟加拉 / 中国)",
    emailLabel: "电子邮箱",
    headOfficeLabel: "总部地址",
    langButton: "English"
  }
};

const STORE_CONFIG = {
  abedin_trading: {
    name: { en: "Abedin Trading", zh: "阿贝丁贸易" },
    tagline: { en: "Industrial Machinery & B2B RFQ", zh: "工业机械与B2B询价" },
    logo: "assets/logos/abedin-trading.jpg",
    heroTitle: { en: "Industrial Machinery, Power Tools & Plant Equipment", zh: "工业机械、电力工具与成套厂房设备" },
    heroDesc: {
      en: "Injection & blow molding lines, construction gear, feed mills, cargo lifts, generators, cranes, hoists, pallet trucks, winches, rigging hardware, jacks, power drills, saws, welding equipment, electric bikes, solar panels, lithium batteries, and power converters. Click any item to view grouped product models and images.",
      zh: "注塑与吹塑生产线、建筑机械、饲料机、货梯、发电机、起重机、葫芦、托盘车、绞盘、索具五金、千斤顶、电钻、锯床、电焊设备、电动自行车、太阳能光伏板、锂电池及电源转换器。点击任意项目可查看分组型号与图片。"
    },
    orderLabel: { en: "Request Quote / Order", zh: "请求报价 / 订购" },
    categories: {
      en: ["All", "Injection Molding", "Blow Molding", "Construction", "Feed Mill", "Lift", "Generator", "Cranes & Hoists", "Material Handling", "Rigging & Hardware", "Jacks & Trolleys", "Power Tools & Hardware", "Renewable Energy & EVs"],
      zh: ["全部", "注塑机", "吹塑机", "建筑设备", "饲料机械", "升降设备", "发电机", "起重与葫芦", "物料搬运", "索具与五金", "千斤顶与搬运车", "电力工具与五金", "新能源与电动车"]
    }
  },
  sams_stallion: {
    name: { en: "Sam's Stallion", zh: "山姆种马" },
    tagline: { en: "Sportswear & Performance Gloves", zh: "运动服饰与高性能手套" },
    logo: "assets/logos/sams-stallion.jpg",
    heroTitle: { en: "Sportswear, Training Gear & Gloves", zh: "运动服饰、训练装备与手套" },
    heroDesc: {
      en: "Training gloves, head guards, speed balls, and athletic sportswear for clubs and distributors. Reach out directly via email or WhatsApp.",
      zh: "为各大俱乐部和分销商提供训练手套、护头、速度球和运动服装。可通过电子邮件或WhatsApp直接联系。"
    },
    orderLabel: { en: "Order via Contact", zh: "通过联系方式订购" },
    categories: {
      en: ["All", "Gloves", "Protective Gear", "Training Gear", "Sportswear"],
      zh: ["全部", "手套", "防护装备", "训练装备", "运动服饰"]
    }
  },
  satin_trade_int: {
    name: { en: "Satin Trade Int.", zh: "萨丁国际贸易" },
    tagline: { en: "General Merchandise, Household & Trade", zh: "一般百货、家居用品与贸易" },
    logo: "assets/logos/satin-trade-int.jpg",
    heroTitle: { en: "Household Items, Kitchenware, Leather & Stationery", zh: "家居用品、厨房用具、皮革制品与文具" },
    heroDesc: {
      en: "Household items, kitchenware, leather products, stationery, toys, and imported general merchandise. Reach out for bulk orders and trade inquiries.",
      zh: "家居用品、厨房用具、皮革制品、文具、玩具及全球进口百货。欢迎批量订购与贸易咨询。"
    },
    orderLabel: { en: "Inquire to Order", zh: "咨询订购" },
    categories: {
      en: ["All", "Household Items", "Kitchen Items", "Leather Products", "Stationery", "Toys"],
      zh: ["全部", "家居用品", "厨房用品", "皮革制品", "文具", "玩具"]
    }
  }
};

const CATALOG_ITEMS = [
  // Abedin Trading
  {
    id: "at-1", store: "abedin_trading", sku: "AT-IM-250",
    name: "250T Hydraulic Injection Molding Machine",
    name_zh: "250T 液压注塑机",
    category: "Injection Molding",
    category_zh: "注塑机",
    specs: "Servo drive · 380V/3P · Lead time 4–6 wks",
    specs_zh: "伺服驱动 · 380V/三相 · 交货期 4-6周",
    image: "assets/abedin_trading/injection_molding.jpg",
    images: ["assets/abedin_trading/injection_molding.jpg"]
  },
  {
    id: "at-2", store: "abedin_trading", sku: "AT-BM-04",
    name: "Automatic PET Blow Molding Line",
    name_zh: "全自动PET吹瓶生产线",
    category: "Blow Molding",
    category_zh: "吹塑机",
    specs: "Up to 2L bottles · PLC control",
    specs_zh: "最大2L瓶子 · PLC控制",
    image: "assets/abedin_trading/blow_molding.jpg",
    images: ["assets/abedin_trading/blow_molding.jpg"]
  },
  {
    id: "at-3", store: "abedin_trading", sku: "AT-GN-100",
    name: "100 kVA Silent Diesel Generator",
    name_zh: "100 kVA 静音柴油发电机",
    category: "Generator",
    category_zh: "发电机",
    specs: "Soundproof canopy · 50/60Hz",
    specs_zh: "静音箱体 · 50/60Hz",
    image: "assets/abedin_trading/generator.jpg",
    images: ["assets/abedin_trading/generator.jpg"]
  },
  {
    id: "at-4", store: "abedin_trading", sku: "AT-FM-5T",
    name: "Commercial Feed Mill Pelleting Unit",
    name_zh: "商用饲料厂制粒机组",
    category: "Feed Mill",
    category_zh: "饲料机械",
    specs: "Poultry & cattle feed · Heavy-duty die",
    specs_zh: "禽畜饲料 · 重载模具",
    image: "assets/abedin_trading/feed_mill.jpg",
    images: ["assets/abedin_trading/feed_mill.jpg"]
  },
  {
    id: "at-5", store: "abedin_trading", sku: "AT-CONST-50",
    name: "Heavy-Duty Construction Equipment & Mixer",
    name_zh: "重型建筑设备与搅拌机",
    category: "Construction",
    category_zh: "建筑设备",
    specs: "Robust build · Site-ready durability",
    specs_zh: "坚固结构 · 施工现场耐用",
    image: "assets/abedin_trading/construction.jpg",
    images: ["assets/abedin_trading/construction.jpg"]
  },
  {
    id: "at-6", store: "abedin_trading", sku: "AT-LFT-05",
    name: "Heavy-Duty Hydraulic Cargo & Freight Lift",
    name_zh: "重型液压货梯与升降平台",
    category: "Lift",
    category_zh: "升降设备",
    specs: "2T–5T capacity · Vertical platform lift · Safety anti-drop brakes",
    specs_zh: "2T-5T载重 · 垂直平台升降 · 安全防坠制动",
    image: "assets/abedin_trading/cargo_lift.webp",
    images: [
      "assets/abedin_trading/cargo_lift.webp",
      "assets/abedin_trading/lift.jpg"
    ]
  },
  {
    id: "at-7", store: "abedin_trading", sku: "AT-CRN-HST",
    name: "Industrial Cranes, Jib Cranes & Chain Hoists Collection",
    name_zh: "工业起重机、旋臂吊与环链电动葫芦系列",
    category: "Cranes & Hoists",
    category_zh: "起重与葫芦",
    specs: "7 grouped models · Electric & manual hoists · Jib & gantry cranes",
    specs_zh: "7个组合型号 · 电动与手动葫芦 · 旋臂吊与龙门吊",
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
    name: "Pallet Trucks, Hand Stackers & Magnetic Lifters Collection",
    name_zh: "托盘车、手动堆高机与永磁起重器系列",
    category: "Material Handling",
    category_zh: "物料搬运",
    specs: "5 grouped models · 1T-3T capacity · Hydraulic & magnetic lifting",
    specs_zh: "5个组合型号 · 1T-3T载重 · 液压与磁力起重",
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
    name: "Industrial Winches, Lifting Hooks & Rigging Shackles",
    name_zh: "工业绞盘、吊钩与索具卸扣",
    category: "Rigging & Hardware",
    category_zh: "索具与五金",
    specs: "4 grouped models · High tensile steel · Certified load rated",
    specs_zh: "4个组合型号 · 高强度钢 · 经认证额定载荷",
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
    name: "Alloy Lifting Chains, Chain Slings & Flat Webbing Slings",
    name_zh: "合金起重链条、链条索具与扁平织带吊索",
    category: "Rigging & Hardware",
    category_zh: "索具与五金",
    specs: "4 grouped models · G80/G100 alloy steel · Woven webbing",
    specs_zh: "4个组合型号 · G80/G100合金钢 · 编织织带",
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
    name: "Hydraulic Jacks, Beam Trolleys, Cargo Skates & Load Binders",
    name_zh: "液压千斤顶、工字钢小车、搬运小坦克与紧链器",
    category: "Jacks & Trolleys",
    category_zh: "千斤顶与搬运车",
    specs: "5 grouped models · Low clearance toe jacks · Heavy machinery skates",
    specs_zh: "5个组合型号 · 低间隙爪式千斤顶 · 重型机械搬运小车",
    image: "assets/abedin_trading/hydraulic_jack.webp",
    images: [
      "assets/abedin_trading/hydraulic_jack.webp",
      "assets/abedin_trading/hydraulic_toe_jack.jpg",
      "assets/abedin_trading/beam_trolleys.jpg",
      "assets/abedin_trading/cargo_skates_trolleys.jpg",
      "assets/abedin_trading/load_binder.jpg"
    ]
  },
  {
    id: "at-12", store: "abedin_trading", sku: "AT-TLS-DRL",
    name: "Professional Power Drills & Precision Screwdrivers Set",
    name_zh: "专业电钻与精密螺丝刀套装",
    category: "Power Tools & Hardware",
    category_zh: "电力工具与五金",
    specs: "Variable speed · Heavy-duty motor · Multi-bit sets",
    specs_zh: "无极变速 · 重载电机 · 多头套装",
    image: "assets/abedin_trading/drills.jpg",
    images: [
      "assets/abedin_trading/drills.jpg",
      "assets/abedin_trading/screwdrivers.jpg"
    ]
  },
  {
    id: "at-13", store: "abedin_trading", sku: "AT-TLS-SAW",
    name: "Industrial Circular Saws, Chainsaws & Electric Jigsaws",
    name_zh: "工业圆盘锯、链锯与电动曲线锯系列",
    category: "Power Tools & Hardware",
    category_zh: "电力工具与五金",
    specs: "4 grouped models · High-speed carbide blades · Precision cutting",
    specs_zh: "4个组合型号 · 高速硬质合金锯片 · 精密切割",
    image: "assets/abedin_trading/circular_saw.jpg",
    images: [
      "assets/abedin_trading/circular_saw.jpg",
      "assets/abedin_trading/chainsaw.jpg",
      "assets/abedin_trading/electric_jigsaw.jpg",
      "assets/abedin_trading/manual_jigsaw.jpg"
    ]
  },
  {
    id: "at-14", store: "abedin_trading", sku: "AT-TLS-WLD",
    name: "Professional Heavy-Duty Welding Tools & Equipment",
    name_zh: "专业重型电焊工具与设备",
    category: "Power Tools & Hardware",
    category_zh: "电力工具与五金",
    specs: "Inverter technology · Stable arc · Thermal overload protection",
    specs_zh: "逆变技术 · 电弧稳定 · 热过载保护",
    image: "assets/abedin_trading/welding_tools.jpg",
    images: [
      "assets/abedin_trading/welding_tools.jpg"
    ]
  },
  {
    id: "at-15", store: "abedin_trading", sku: "AT-EV-BIKE",
    name: "Electric Bikes & EV Mobility Collection",
    name_zh: "电动自行车与新能源电动车系列",
    category: "Renewable Energy & EVs",
    category_zh: "新能源与电动车",
    specs: "3 grouped models · High-capacity battery · Eco-friendly commuter",
    specs_zh: "3个组合型号 · 大容量电池 · 环保通勤",
    image: "assets/abedin_trading/ev_bike_1.jpg",
    images: [
      "assets/abedin_trading/ev_bike_1.jpg",
      "assets/abedin_trading/ev_bike_2.jpg",
      "assets/abedin_trading/ev_bike_3.jpg"
    ]
  },
  {
    id: "at-16", store: "abedin_trading", sku: "AT-SOL-PANEL",
    name: "High-Efficiency Solar PV Panels",
    name_zh: "高效率太阳能光伏板",
    category: "Renewable Energy & EVs",
    category_zh: "新能源与电动车",
    specs: "Monocrystalline · High output power · Weather resistant",
    specs_zh: "单晶硅 · 高输出功率 · 耐候抗风雪",
    image: "assets/abedin_trading/solar_panel_1.jpg",
    images: [
      "assets/abedin_trading/solar_panel_1.jpg"
    ]
  },
  {
    id: "at-18", store: "abedin_trading", sku: "AT-LITH-BAT",
    name: "Advanced Lithium Battery Energy Storage Systems",
    name_zh: "高级锂电池储能系统",
    category: "Renewable Energy & EVs",
    category_zh: "新能源与电动车",
    specs: "Deep cycle LiFePO4 · Long cycle life · BMS intelligent protection",
    specs_zh: "深循环磷酸铁锂 · 超长循环寿命 · BMS智能保护",
    image: "assets/abedin_trading/lithium_battery_1.jpg",
    images: [
      "assets/abedin_trading/lithium_battery_1.jpg",
      "assets/abedin_trading/lithium_battery_2.jpg"
    ]
  },
  {
    id: "at-17", store: "abedin_trading", sku: "AT-PWR-CNV",
    name: "Industrial Power Converters & Inverters",
    name_zh: "工业电源转换器与逆变器",
    category: "Power Tools & Hardware",
    category_zh: "电力工具与五金",
    specs: "Pure sine wave · High surge capacity · Voltage stabilization",
    specs_zh: "纯正弦波 · 高浪涌容量 · 稳压保护",
    image: "assets/abedin_trading/converter.jpg",
    images: [
      "assets/abedin_trading/converter.jpg"
    ]
  },

  // Sam's Stallion
  {
    id: "ss-1", store: "sams_stallion", sku: "SS-GLV-12",
    name: "Pro Leather Training & Sparring Gloves",
    name_zh: "专业真皮训练与实战拳击手套",
    category: "Gloves",
    category_zh: "手套",
    specs: "10oz, 12oz, 14oz, 16oz · Multi-layer foam",
    specs_zh: "10oz, 12oz, 14oz, 16oz · 多层泡棉填充",
    image: "assets/sam's_stallion/boxing_gloves.jpg"
  },
  {
    id: "ss-2", store: "sams_stallion", sku: "SS-HG-01",
    name: "Professional Boxing & Sparring Head Guard",
    name_zh: "专业拳击与实战护头",
    category: "Protective Gear",
    category_zh: "防护装备",
    specs: "Full face protection · Shock absorption padding",
    specs_zh: "全脸面部保护 · 减震缓冲垫",
    image: "assets/sam's_stallion/head_gaurd.jpg"
  },
  {
    id: "ss-3", store: "sams_stallion", sku: "SS-SB-05",
    name: "Reflex Speed Ball & Training Set",
    name_zh: "回弹速度球与训练套装",
    category: "Training Gear",
    category_zh: "训练装备",
    specs: "Adjustable height · Heavy-duty spring base",
    specs_zh: "高度可调 · 重型弹簧底座",
    image: "assets/sam's_stallion/speed_ball.jpg"
  },
  {
    id: "ss-4", store: "sams_stallion", sku: "SS-SW-09",
    name: "Sublimated Athletic Sportswear & Team Kit",
    name_zh: "升华印花运动服饰与团队队服",
    category: "Sportswear",
    category_zh: "运动服饰",
    specs: "Breathable moisture-wicking fabric · Custom colors",
    specs_zh: "透气吸汗面料 · 自定义颜色",
    image: "assets/sam's_stallion/sports_wear.jpg"
  },

  // Satin Trade Int.
  {
    id: "sti-1", store: "satin_trade_int", sku: "STI-HH-01",
    name: "Premium Household Items & Daily Essentials",
    name_zh: "优质家居用品与日常必需品",
    category: "Household Items",
    category_zh: "家居用品",
    specs: "Durable design · Home & utility storage",
    specs_zh: "耐用设计 · 家居与多功能收纳",
    image: "assets/Satin_trade_int/household_items.jpg"
  },
  {
    id: "sti-2", store: "satin_trade_int", sku: "STI-KT-02",
    name: "Stainless Steel & Quality Kitchenware Items",
    name_zh: "不锈钢与优质厨房用具",
    category: "Kitchen Items",
    category_zh: "厨房用品",
    specs: "Food-grade materials · Modern finish",
    specs_zh: "食品级材质 · 现代工艺处理",
    image: "assets/Satin_trade_int/kitchen_items.png"
  },
  {
    id: "sti-3", store: "satin_trade_int", sku: "STI-LP-03",
    name: "Genuine Leather Goods & Accessories",
    name_zh: "真皮皮具与精美配饰",
    category: "Leather Products",
    category_zh: "皮革制品",
    specs: "Finest grain leather · Handcrafted durability",
    specs_zh: "精选头层牛皮 · 手工精制耐用",
    image: "assets/Satin_trade_int/leather_products.jpg"
  },
  {
    id: "sti-4", store: "satin_trade_int", sku: "STI-ST-04",
    name: "Office & School Stationery Supplies",
    name_zh: "办公与学校文具用品",
    category: "Stationery",
    category_zh: "文具",
    specs: "Bulk pack · Premium paper & writing gear",
    specs_zh: "大宗包装 · 优质纸品与书写工具",
    image: "assets/Satin_trade_int/stationery.jpg"
  },
  {
    id: "sti-5", store: "satin_trade_int", sku: "STI-TY-05",
    name: "Educational & Fun Toys Collection",
    name_zh: "益智与趣味玩具系列",
    category: "Toys",
    category_zh: "玩具",
    specs: "Child-safe materials · Certified quality",
    specs_zh: "儿童安全材质 · 品质认证",
    image: "assets/Satin_trade_int/toys.jpg"
  }
];

// Language Helper Functions
function getCurrentLang() {
  return localStorage.getItem("site_lang") || "en";
}

function setLang(lang) {
  localStorage.setItem("site_lang", lang);
}

function toggleLanguage() {
  const current = getCurrentLang();
  const next = current === "en" ? "zh" : "en";
  setLang(next);
  location.reload();
}

function t(key) {
  const lang = getCurrentLang();
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS["en"]?.[key] || key;
}

function getStoreText(storeKey, field) {
  const lang = getCurrentLang();
  const cfg = STORE_CONFIG[storeKey];
  if (!cfg) return "";
  const val = cfg[field];
  if (val && typeof val === "object") {
    return val[lang] || val["en"] || "";
  }
  return val || "";
}

function getItemText(item, field) {
  const lang = getCurrentLang();
  if (lang === "zh") {
    if (field === "name" && item.name_zh) return item.name_zh;
    if (field === "category" && item.category_zh) return item.category_zh;
    if (field === "specs" && item.specs_zh) return item.specs_zh;
  }
  return item[field] || "";
}
