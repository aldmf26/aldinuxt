export const projectsData = {
  'carwash-muara-teweh': {
    logoUrl: "/projects/carwash-muara-teweh.webp",
    width: "120",
    title: "Carwash Muara Teweh",
    subtitle: "Cashier and wage calculation for a motorbike wash, car wash, and cafe.",
    techs: ["Nuxt 4", "TypeScript", "Drizzle ORM", "PostgreSQL (Supabase)", "Tailwind CSS v4", "Vitest"],
    year: "2026",
    role: "Full-stack (design & code)",
    status: "In daily use",
    problem:
      "Washes, cafe sales, and wages were kept in a notebook. Each night, the 35% wage per wash was split per worker by hand.",
    solution: [
      "Cashier screen for tablet and phone: plate, service, workers, cafe items, save.",
      "Server calculates wages and drawer cash from every transaction.",
      "Daily closing: wages per worker, drawer difference, then the date locks.",
      "Staff cafe purchases can come out of that day's wages.",
      "58mm receipts via Bluetooth thermal printer (Web Bluetooth + ESC/POS).",
      "Owner reports: summary, wages, profit and loss, customers, Excel export.",
    ],
    decisions: [
      "All money math is one tested module of pure functions; wages stored as unrounded 2-decimal numerics.",
      "Transactions are idempotent (browser-generated ID), nothing is deleted, closed days cannot change.",
      "Traced Vercel 504s to Supabase's transaction-mode pooler stalling under stacked queries; moved to session pooler.",
    ],
    // Real app screenshots only (not the Stitch mockups); figures with an empty image are not rendered.
    screenshots: [
      { image: "/detail/carwash-muara-teweh/kasir.webp", title: "Cashier", description: "" },
      { image: "/detail/carwash-muara-teweh/hari-ini.webp", title: "Today's transactions", description: "" },
      { image: "/detail/carwash-muara-teweh/closing.webp", title: "Closing", description: "" },
      { image: "/detail/carwash-muara-teweh/laporan-owner.webp", title: "Owner report", description: "" },
      { image: "/detail/carwash-muara-teweh/laba-rugi.webp", title: "Profit and loss", description: "" },
      { image: "/detail/carwash-muara-teweh/pengaturan-hp.webp", title: "Settings on phone", description: "", phone: true },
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
  'kandang-ayam': {
    title: "Kandang Layer Farm",
    subtitle: "Daily house entry for a layer farm: egg income, chicken sales and deaths, feed plan, and stock.",
    techs: ["Laravel 10", "MySQL", "Alpine.js", "Tailwind CSS", "Excel export"],
    year: "2023",
    role: "Full-stack developer, now maintaining the codebase",
    impact: "Daily feed, medicine, and egg entries update population, feed stock, and egg stock on the same screen",
    problem:
      "Each house kept its own notes for feed, medicine, and eggs. Warehouse stock was counted at the end of the month, so the numbers were always late.",
    solution: [
      "Daily entry per house: population, feed in kg per house, medicine, vaccine, and egg output.",
      "Population adjusts for deaths, culls, and sales up to the entry date.",
      "Feed and egg stock move automatically from each entry, with a stock check before saving.",
      "Egg sales by grade, with stock left after each sale.",
      "Today's egg income per house, with eggs sold at the day's price.",
      "Chicken sales and deaths recorded per house, so population and income stay in step.",
      "Feed plan per house: grams per bird, morning and evening split, and stock left after the plan.",
      "Printable feed weighing sheet per house for the crew.",
      "Warehouse opname, stock transfers, and a history of corrections.",
    ],
    decisions: [
      "Corrections check a snapshot first: if stock changed after the form opened, the save is rejected.",
      "Feed stock cannot go negative on the entry date or any later date.",
      "A daily entry, its stock movement, and its journal line save in one transaction; a failure rolls everything back.",
    ],
    screenshots: [
      {
        image: "/detail/kandang-ayam/dashboard.png",
        title: "Farm overview",
        description: "Population, daily egg output, feed left, and feed use per house. Dummy data for illustration.",
      },
      {
        image: "/detail/kandang-ayam/stok-telur.png",
        title: "Egg stock and sales",
        description: "Egg stock movements, sales by grade, and the stock left after each sale. Dummy data for illustration.",
      },
      {
        image: "/detail/kandang-ayam/pendapatan-harian.png",
        title: "Egg income per house today",
        description: "Egg income per house with chicken sales and deaths, so each house closes the day with its own numbers. Dummy data for illustration.",
      },
      {
        image: "/detail/kandang-ayam/perencanaan-pakan.png",
        title: "Feed plan",
        description: "Grams per bird and the morning and evening split per house, plus stock left after the plan and a warning when a feed runs low. Dummy data for illustration.",
      },
    ],
  },
  'pembukuan-agrilaras': {
    title: "Pembukuan Agrilaras",
    subtitle: "Bookkeeping for a layer farm company: layer performance, month-end cost of production, and the journal behind them.",
    techs: ["Laravel 10", "MySQL", "Alpine.js", "Tailwind CSS", "Excel export"],
    year: "2023",
    role: "Full-stack developer, now maintaining the codebase",
    impact: "Layer performance per house (HD, FCR, mortality, profit) and month-end HPP, read from the same journal as the books",
    problem:
      "Layer performance and cost of production lived in separate sheets. Profit per house was calculated by hand, and the accounts rarely agreed with the farm records.",
    solution: [
      "Layer report per house: population at start and end, culling percentage, egg output, HD %, and FCR.",
      "HD and FCR per week, so a drop in production shows up in the week it happens.",
      "Profit-B per house, with profit per kg of eggs after feed, medicine, vaccine, labor, overhead, and depreciation.",
      "Month-end cost of production split into components, with HPP per egg and per kg.",
      "Journal entries for each cost and sale, so the books and the farm report use the same figures.",
    ],
    decisions: [
      "Profit-B is calculated from journal accounts, so the report and the books cannot disagree.",
      "Cost shares are split per house by feed use and population, not by hand.",
      "Closed months do not change; a correction posts to the open month.",
    ],
    screenshots: [
      {
        image: "/detail/pembukuan-agrilaras/dashboard.png",
        title: "Dashboard",
        description: "Farm summary for the period: population, feed use per house, and cost of production at a glance. Dummy data for illustration.",
      },
      {
        image: "/detail/pembukuan-agrilaras/laporan-layer.png",
        title: "Layer performance",
        description: "HD, FCR, mortality, and Profit-B per house, with HD and FCR per week. Dummy data for illustration.",
      },
      {
        image: "/detail/pembukuan-agrilaras/laporan-bulanan.png",
        title: "Month-end HPP",
        description: "Cost of production per component, HPP per egg and per kg, and feed stock from opening to closing. Dummy data for illustration.",
      },
    ],
  },
  'poma-jurnal': {
    title: "POMA Accounting",
    subtitle: "One accounting system for several companies, with a journal flow similar to Accurate.",
    techs: ["Laravel 13", "PHP 8.3", "MySQL", "Tailwind CSS v4", "Vite", "DOMPDF", "OpenSpout"],
    year: "2026",
    role: "Full-stack developer, product and accounting flow",
    impact: "One login for several companies, with journal entries created from purchases, petty cash, and sales",
    problem:
      "Each company kept its books in separate files. Payables, petty cash, and bank transfers were copied into the journal by hand, so month-end reconciliation was slow.",
    solution: [
      "Multi-company: switch the active company from the sidebar. Each company has its own suppliers, items, and chart of accounts.",
      "Petty cash, A/P notes, payments, and bank transfers each post a journal entry automatically.",
      "Every journal entry balances debit and credit before it saves.",
      "A/P aging, profit and loss, and the general ledger read from the same journal, so the reports match.",
      "Excel import for master data, with templates.",
    ],
    decisions: [
      "The journal is the single source for reports, so no report is built from a separate copy of the numbers.",
      "Shared suppliers and items are removed only from the active company, never from the others.",
      "Access per role is set per menu in Role & Access.",
    ],
    screenshots: [
      {
        image: "/detail/poma-jurnal/jurnal.png",
        title: "General journal",
        description: "Every entry balances debit and credit. Entries from A/P notes and petty cash appear here automatically. Dummy data for illustration.",
      },
      {
        image: "/detail/poma-jurnal/perusahaan.png",
        title: "One login, several companies",
        description: "Profit and loss for the active company, with a summary of every company under the same login. Dummy data for illustration.",
      },
      {
        image: "/detail/poma-jurnal/ap-aging.png",
        title: "A/P aging",
        description: "Payables per vendor, grouped by how long they are overdue. Dummy data for illustration.",
      },
    ],
  },
} as const;
