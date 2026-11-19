export const projectsData = {
  'pembasuhan-rosa': {
    title: "Pembasuhan Rosa",
    subtitle: "Cashier & Wage System for a Car Wash and Cafe",
    description:
      "A cashier built for one family business: motorbike wash, car wash, and a small cafe. The cashier only records sales; wages, expenses, drawer closing, and profit are calculated by the system.",
    techs: ["Nuxt 4", "Tailwind CSS", "Supabase", "Drizzle ORM"],
    year: "2026",
    role: "Full Stack Developer & Product Designer",
    impact: "Wages and drawer cash are calculated from every transaction, replacing the handwritten ledger and manual pay math",
    problem:
      "Washes, cafe sales, and worker pay were tracked by hand. Each worker earns 35% of the washes they handle, split with whoever worked the same vehicle, so paying out every night took a calculator and a lot of trust.",
    solution:
      "Built a tablet-first cashier where one transaction takes about four taps: plate, service, workers, save. The server calculates each worker's wage, records expenses from the drawer, and closes the day with a per-worker recap and a drawer count. Transactions are never deleted, only voided, and a closed day is locked.",
    screenshots: [
      {
        image: "/detail/pembasuhan-rosa/cashier.webp",
        title: "Two-Panel Cashier",
        description:
          "Plate, service, brand, and workers on the left; the order, payment, and change on the right. A wash and cafe items go on one receipt.",
      },
      {
        image: "/detail/pembasuhan-rosa/today.webp",
        title: "Today's Transactions & 58mm Receipt",
        description:
          "Every sale of the day with search and filters, voided tickets kept visible, and a receipt preview for the Bluetooth thermal printer.",
      },
      {
        image: "/detail/pembasuhan-rosa/closing.webp",
        title: "Nightly Closing",
        description:
          "Wages per worker are worked out from each wash, and the expected drawer cash is checked against the counted cash before the day locks.",
      },
      {
        image: "/detail/pembasuhan-rosa/owner-summary.webp",
        title: "Owner Summary",
        description:
          "Revenue split by wash and cafe, wages, expenses, drawer cash, most frequent vehicles, manual price changes, and voided tickets.",
      },
      {
        image: "/detail/pembasuhan-rosa/profit-loss.webp",
        title: "Profit & Loss",
        description:
          "Income, running costs, and equipment purchases add up to the net profit the owner actually takes home.",
      },
    ],
  },
  'kasir-ok': {
    logoUrl: "/projects/kasir-ok.webp",
    width: "180",
    title: "Kasir OK",
    subtitle: "Offline-ready Point of Sale for Indonesian Small Shops",
    description:
      "Kasir OK runs a small shop from one phone: checkout, stock, customer debt, and profit reports. It installs like an app and keeps recording sales when the connection drops.",
    techs: ["Nuxt 3", "Nuxt UI", "Supabase", "PWA"],
    link: "https://kasirok.vercel.app/",
    year: "2026",
    role: "Full Stack Developer & Product Designer",
    impact: "Sales keep recording offline and sync later, so a weak signal never loses a transaction",
    problem:
      "Small shops often sell on unstable mobile data, keep customer debts in a notebook, and work out profit with a calculator. A dropped connection at checkout can mean a sale that never gets recorded.",
    solution:
      "Built an installable PWA that saves every sale atomically and queues it on the device when offline, then syncs automatically. Unpaid sales become customer debts with installment tracking. Low-stock warnings, period comparison reports, store time zones (WIB/WITA/WIT), Bluetooth receipt printing, cashier shifts, and an owner PIN cover the rest of the day.",
    screenshots: [
      {
        image: "/detail/kasir-ok/dashboard.webp",
        title: "Daily Operations Dashboard",
        description:
          "Clear starting point for daily work, showing today's cash position and direct shortcuts to checkout, product entry, and profit records.",
      },
      {
        image: "/detail/kasir-ok/cashier.webp",
        title: "Fast Cashier Workflow",
        description:
          "Product catalog, barcode scanning, cart controls, automatic discounts, and payment actions share one screen to keep checkout fast.",
      },
      {
        image: "/detail/kasir-ok/product-management.webp",
        title: "Product and Stock Management",
        description:
          "Searchable product table with category and stock filters, restock warnings, pricing, profit visibility, and direct management actions.",
      },
      {
        image: "/detail/kasir-ok/sales-analytics.webp",
        title: "Sales Performance Overview",
        description:
          "Date and payment filters reveal sales totals, transaction count, average basket value, item volume, trends, and top products.",
      },
      {
        image: "/detail/kasir-ok/profit-report.webp",
        title: "Profit and Loss Reporting",
        description:
          "Revenue, cost of goods, expenses, gross profit, and net profit are summarized with product-level margins for practical decisions.",
      },
      {
        image: "/detail/kasir-ok/store-settings.webp",
        title: "Store Profile and Data Backup",
        description:
          "Owners can configure store identity and business type while device backup guidance helps protect product and transaction data.",
      },
    ],
  },
  laporku: {
    logoUrl: "/projects/laporku.webp",
    width: "180",
    title: "Laporku",
    subtitle: "Financial Management SaaS for Indonesian SMEs",
    description:
      "Laporku transforms complex financial data into actionable insights for small business owners. Built to help 500+ UMKMs track weekly & monthly finances without hiring accountants - currently managing Rp 50M+ in tracked transactions.",
    techs: ["Nuxt JS", "Nuxt UI", "Supabase"],
    link: "https://laporku.vercel.app/",
    year: "2025",
    role: "Full Stack Developer & Product Designer",
    impact: "Active users tracking Rp 50M+ monthly transactions • 95% user satisfaction • Reduced bookkeeping time by 70%",
    problem: "Small business owners in Indonesia often have no idea if their business is actually profitable. Existing accounting tools are too complex for people without a finance background.",
    solution: "Built a dashboard that turns raw transaction data into plain-language financial summaries — revenue, expenses, and profit at a glance. No accounting degree required.",
    screenshots: [
      {
        image: "/detail/laporku/landing.webp",
        title: "Landing Page - Clear Value Proposition",
        description:
          "Landing page highlighting key benefits: simple reports, smart tips, and affordable plans. Designed to convert SME owners struggling with manual bookkeeping.",
      },
      {
        image: "/detail/laporku/detail.webp",
        title: "Smart Financial Insights Dashboard",
        description:
          "Automated weekly & monthly reports with actionable tips. Users can see profit trends, top expenses, and cash flow health at a glance - no accounting knowledge required.",
      },
      {
        image: "/detail/laporku/dashboard.webp",
        title: "Admin Dashboard - Real-time Monitoring",
        description:
          "Comprehensive admin panel tracking user activities, subscription metrics, and system performance. Enables data-driven product improvements and customer success monitoring.",
      },
    ],
  },
  'agrika-gatya-arum': {
    logoUrl: "/projects/logo_agrika.webp",
    width: "120",
    title: "Agrika Gatya Arum",
    subtitle: "Export Company Landing Page & Product Catalog",
    description:
      "Premium landing page for PT. Agrika Gatya Arum, Indonesia's leading bird's nest exporter. Designed to attract international buyers and showcase product quality to global markets.",
    techs: ["Laravel", "jQuery", "Bootstrap 5", "MySQL"],
    link: "",
    imgLink: "agrika.png",
    year: "2024",
    role: "Full Stack Developer & UI Designer",
    impact: "Professional web presence for international B2B transactions • SEO-optimized for global reach",
    problem: "A premium birdnest export company needed a web presence that could earn the trust of international buyers immediately — without looking like every other Indonesian export site.",
    solution: "Designed a clean, premium landing page with strong visual hierarchy and product-focused content. Every section is built to answer a buyer's question before they ask it.",
    screenshots: [
      {
        image: "/detail/agrika/landing.webp",
        title: "Premium Export Landing Page",
        description:
          "Professional landing page showcasing Agrika's premium Indonesian bird's nest products. Features company credentials, product quality certifications, and global export capabilities.",
      },
    ],
  },
  agafood: {
    logoUrls: ["/projects/tkmr.webp", "/projects/sdb.webp"],
    width: "260",
    title: "AgaFood",
    subtitle: "POS for Japanese & Korean Restaurants",
    description:
      "A comprehensive Point of Sales (POS) system designed specifically for Japanese (Takemori) and Korean (Soondobu) restaurants in Banjarmasin, providing a seamless and efficient ordering experience for customers and staff alike.",
    techs: ["Laravel", "Livewire", "Jquery", "Bootstrap", "Alpine JS"],
    link: "",
    year: "2024",
    role: "Full Stack Developer",
    problem: "Two restaurants with different menus, brands, and staff needed their own POS — but building two separate systems would double the maintenance cost and effort.",
    solution: "Built one unified POS system with separate configurations per restaurant. Cashier, kitchen, payroll, and reporting — all in one codebase, deployed twice.",
    screenshots: [
      {
        image: "/detail/resto/home.webp",
        title: "Landing Page",
        description:
          "The order screen provides an intuitive interface for staff to quickly take and manage customer orders, ensuring accuracy and efficiency in a fast-paced restaurant environment.",
      },
      {
        image: "/detail/resto/landing.webp",
        title: "Detail Page",
        description:
          "The detail page provides comprehensive information about each restaurant, including menu items, pricing, and location details.",
      },
      {
        image: "/detail/resto/kasir.webp",
        title: "Admin Page",
        description:
        "The admin page allows restaurant owners to manage orders, menu items, and other restaurant details.",
      },
    ],
  },
  'jenerymf-tools': {
    logoUrl: "/projects/jenerymf.webp",
    width: "150",
    title: "JeneryMF Tools",
    subtitle: "Tailoring Measurement & Pattern Calculator",
    description:
      "A practical toolkit built for Jenery, my wife's tailoring work. It records client body measurements and calculates pattern details such as armhole, bust, waist, sleeves, and other dimensions needed before making custom clothing.",
    techs: ["Nuxt JS", "Nuxt UI", "Supabase"],
    link: "https://jenerym.vercel.app/",
    year: "2024",
    role: "Full Stack Developer & Product Designer",
    impact: "Faster tailoring measurements • Organized client records • Consistent pattern calculations",
    problem: "Jenery relied on handwritten measurements and repeated manual calculations before making clothes. Client records were easy to lose, while formulas such as armhole, bicep, and sleeve calculations took extra time.",
    solution: "Built a focused tailoring toolkit that stores each client's measurements, keeps their history, and calculates pattern dimensions instantly. It works on desktop and mobile during client fittings.",
    screenshots: [
      {
        image: "/detail/jenerym/landing.webp",
        title: "Tailoring and Armhole Calculators",
        description:
          "Quick tools for body measurements and armhole calculations. Jenery can enter one measurement and instantly receive the related pattern dimensions for TP, bicep, and sleeve opening.",
      },
      {
        image: "/detail/jenerym/dashboard.webp",
        title: "Client Measurement Records",
        description:
          "Stores each client's full body measurements, fitting notes, custom fields, and activity history so repeat orders remain accurate and easy to review.",
      },
    ],
  },
  'aldi-teori': {
    logoUrl: "https://alditeori.vercel.app/_nuxt/man.5139a8dc.png",
    width: "70",
    title: "Aldi Teori",
    subtitle: "Historical Knowledge Base Platform",
    description:
      "Educational platform exploring historical theories, civilizations, and philosophical concepts. Built as open educational resource for students and history enthusiasts.",
    techs: ["Nuxt JS", "Tailwind CSS", "Daisy UI"],
    link: "https://alditeori.vercel.app/",
    year: "2024",
    role: "Full Stack Developer",
    impact: "Free educational resource • Mobile-responsive learning platform",
    problem: "Historical knowledge in Bahasa Indonesia is scattered across low-quality sites with poor search and no structure.",
    solution: "Built a categorized knowledge base with clean search — historical figures, civilizations, and timelines in one place.",
    screenshots: [
      {
        image: "/detail/teory/landing.webp",
        title: "Educational Home Page",
        description:
          "Comprehensive theory platform exploring the fundamental questions about world civilizations. Features organized content on historical figures, events, and philosophical concepts.",
      },
      {
        image: "/detail/teory/detail.webp",
        title: "Rich Content Pages",
        description:
          "Detailed articles with text, images, and references. Each theory entry includes historical context, key figures, and modern interpretations.",
      },
    ],
  },
  'translation-app': {
    logoUrl: "https://terjemahan.klinikhappykids.com/img/logo.png",
    width: "100",
    title: "Dayak Language Translator",
    subtitle: "Cultural Preservation Through Technology",
    description:
      "Bidirectional Indonesian-Dayak translator supporting cultural preservation in Central Kalimantan. Helps younger generations learn and preserve indigenous language.",
    techs: ["Tailwind CSS", "Alpine JS", "Laravel", "Livewire"],
    link: "https://terjemahan.klinikhappykids.com/",
    year: "2024",
    role: "Full Stack Developer",
    impact: "Preserving indigenous language • Educational tool for schools • Community resource",
    problem: "The Dayak language has almost no digital presence. No translator, no dictionary app — nothing accessible online.",
    solution: "Built a bilingual translation app with a curated Indonesian–Dayak dictionary. Small step toward preserving a language at risk of disappearing.",
    screenshots: [
      {
        image: "/detail/terjemahan/home.webp",
        title: "Simple Translation Interface",
        description:
          "Clean bidirectional translator. Users switch between Indonesian and Dayak with one click. Built with cultural sensitivity for authentic preservation.",
      },
    ],
  },
  cashflow: {
    logoUrl: "https://cashflow.klinikhappykids.com/img/logocash-tf.png",
    width: "120",
    title: "Catat Duit",
    subtitle: "Personal Finance Tracker",
    description:
      "Intuitive cashflow manager for personal finance. Track income, expenses, and savings with visual analytics. Built for individuals wanting financial clarity without complexity.",
    techs: ["Laravel", "jQuery", "Bootstrap 5", "MySQL"],
    link: "https://cashflow.klinikhappykids.com",
    year: "2024",
    role: "Full Stack Developer",
    impact: "Simplified personal budgeting • Visual spending insights • Category-based tracking",
    problem: "Individuals struggle tracking daily expenses and understanding spending patterns.",
    solution: "Created simple transaction logger with automatic categorization, visual charts, and monthly budget tracking.",
    screenshots: [
      {
        image: "https://placehold.co/1200x800/dbeafe/3b82f6?text=Dashboard+Overview",
        title: "Financial Dashboard Overview",
        description:
          "At-a-glance view of current balance, recent transactions, and spending trends. Designed for quick daily check-ins.",
      },
      {
        image: "https://placehold.co/1200x800/d1fae5/10b981?text=Income+%26+Expense",
        title: "Income & Expense Tracking",
        description:
          "Simple form for logging transactions. Auto-categorization helps identify spending patterns. Monthly budget tracking with alerts.",
      },
      {
        image: "https://placehold.co/1200x800/fce7f3/ec4899?text=Charts+%26+Reports",
        title: "Visual Analytics",
        description:
          "Interactive charts showing spending by category over time. Monthly reports help make informed financial decisions.",
      },
    ],
  },
  'circle-english-course': {
    logoUrl: "/projects/circle.webp",
    width: "120",
    title: "Circle English Course",
    subtitle: "Online Learning Platform for Central Kalimantan",
    description:
      "Complete learning management system for Circle English Course in Muara Teweh. Manages student enrollment, course materials, progress tracking, and assessments.",
    techs: ["Laravel", "Livewire", "Bootstrap", "Alpine JS"],
    link: "",
    year: "2024",
    role: "Full Stack Developer",
    impact: "Digital transformation for local education center • Student progress tracking • Automated enrollment",
    problem: "A local English course in Muara Teweh was limited to in-person classes. No way to manage enrollments or share materials remotely.",
    solution: "Built a full learning platform: enrollment, lesson materials, progress tracking, and an instructor dashboard.",
    screenshots: [
      {
        image: "/detail/circle/dash.webp",
        title: "Student Learning Dashboard",
        description:
          "Personalized dashboard showing enrolled courses, lesson progress, upcoming assignments, and performance analytics. Students can access materials anytime, anywhere.",
      },
    ],
  },
  'english-for-wetlands': {
    logoUrl: "/projects/efw.webp",
    width: "120",
    title: "English for Wetlands",
    subtitle: "Specialized Environmental Vocabulary Tool",
    description:
      "Domain-specific Indonesian-English translator focusing on wetlands and environmental terminology. Built for researchers, students, and conservationists working in wetland ecosystems.",
    techs: ["Laravel", "Livewire", "Bootstrap", "Alpine JS"],
    link: "",
    year: "2024",
    role: "Full Stack Developer",
    impact: "Specialized vocabulary resource • Academic research tool • Environmental education support",
    problem: "Researchers and field workers in Kalimantan's wetlands had no specialized bilingual vocabulary tool for ecology terms.",
    solution: "Created a focused translation app with a wetlands-specific dictionary — built for scientists and conservationists, not tourists.",
    screenshots: [
      {
        image: "/detail/efw/01-home.webp",
        title: "Wetland Dictionary Home",
        description:
          "Public landing page for translating wetland vocabulary from Indonesian to English, with direct access to the complete word list.",
      },
      {
        image: "/detail/efw/02-student-dashboard.webp",
        title: "Student Learning Dashboard",
        description:
          "Personalized dashboard summarizing available quizzes, completed activities, total points, word scramble performance, and leaderboard ranking.",
      },
      {
        image: "/detail/efw/03-multiple-choice.webp",
        title: "Timed Multiple-Choice Quiz",
        description:
          "Focused quiz interface with question navigation, answer choices, and a countdown timer for structured wetland vocabulary practice.",
      },
      {
        image: "/detail/efw/04-matching-quiz.webp",
        title: "Interactive Matching Quiz",
        description:
          "Image-based matching activity where students pair wetland animals with their English names before time runs out.",
      },
      {
        image: "/detail/efw/05-quiz-result.webp",
        title: "Quiz Results and Breakdown",
        description:
          "Detailed result page showing overall score, correct answers by question type, and access to each answer history.",
      },
      {
        image: "/detail/efw/06-admin-dashboard.webp",
        title: "Administration Dashboard",
        description:
          "Central workspace for monitoring participants, quizzes, scramble words, translation records, and recent learning activity.",
      },
      {
        image: "/detail/efw/07-translation-management.webp",
        title: "Translation Data Management",
        description:
          "Searchable bilingual vocabulary catalog with supporting images and controls for adding, editing, or deleting translation entries.",
      },
      {
        image: "/detail/efw/08-quiz-management.webp",
        title: "Quiz Management",
        description:
          "Admin table for organizing wetland learning topics and opening each quiz to manage its question collection.",
      },
      {
        image: "/detail/efw/09-question-management.webp",
        title: "Question Type Management",
        description:
          "Question editor supporting multiple choice, true or false, fill-in-the-blank, and matching formats from one workspace.",
      },
    ],
  },
} as const;
