type Detail = { title: string; description: string };

export type Industry = {
  slug: string;
  title: string;
  /** Main heading on the industry's own page. */
  headline: string;
  shortDescription: string;
  description: string;
  image: { src: string; alt: string };
  /** Short labels shown under the photo and on the overview card. */
  tags: string[];
  challenges: Detail[];
  capabilities: Detail[];
  /** Kinds of tools the software can connect to. */
  integrations: string[];
  faqs: { question: string; answer: string }[];
  icon: string;
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare & Clinics",
    headline: "Healthcare software that gives staff more time for patients.",
    shortDescription:
      "Patient portals, online appointments, video consultations, and health records.",
    description:
      "We build software for clinics, hospitals, and health tech companies. It is simple for patients, quick for staff, and designed to keep medical data private.",
    image: {
      src: "/images/industries/healthcare.jpg",
      alt: "Doctor showing scan results to a patient on a tablet",
    },
    tags: ["Patient Portals", "Telehealth", "EHR"],
    challenges: [
      {
        title: "Too much time on the phone",
        description:
          "Online booking, reminders, and digital forms reduce calls and missed appointments, so reception can focus on people at the desk.",
      },
      {
        title: "Patient records in different places",
        description:
          "We connect your systems so doctors and staff see one up-to-date record instead of searching through files and apps.",
      },
      {
        title: "Sensitive data to protect",
        description:
          "Encryption, role-based access, and activity logs are planned from the first day, not added at the end.",
      },
    ],
    capabilities: [
      {
        title: "Patient portals & apps",
        description:
          "Patients book visits, fill in forms, view reports, and message your team from any device.",
      },
      {
        title: "Appointment scheduling",
        description:
          "Live calendars for each doctor and location, with automatic SMS and email reminders.",
      },
      {
        title: "Video consultations",
        description:
          "Secure video visits with a waiting room, notes, and online payment in one place.",
      },
      {
        title: "Clinical workflow tools",
        description:
          "Digital check-in, task lists, and dashboards that match how your clinic already works.",
      },
      {
        title: "Health records integration",
        description:
          "Share data between your EHR, lab, and pharmacy systems using HL7 and FHIR standards.",
      },
      {
        title: "Reports & analytics",
        description:
          "See appointments, waiting times, and revenue in clear dashboards for every location.",
      },
    ],
    integrations: ["EHR / EMR systems", "HL7 & FHIR", "Lab systems", "Payment gateways", "SMS & WhatsApp"],
    faqs: [
      {
        question: "Can you connect to the system our clinic already uses?",
        answer:
          "In most cases, yes. If your system offers an API or supports HL7 or FHIR, we can connect to it. We check this before you commit to a build.",
      },
      {
        question: "How do you handle patient privacy rules such as HIPAA?",
        answer:
          "We design with encryption, access control, and audit logs that support these rules. Compliance also depends on your own policies and hosting, so we recommend involving your compliance adviser early.",
      },
      {
        question: "Can we start with one feature?",
        answer:
          "Yes. Many clinics begin with online booking or a patient portal, then add more once staff and patients are comfortable.",
      },
    ],
    icon: "HeartPulse",
  },
  {
    slug: "fintech",
    title: "FinTech",
    headline: "Financial software people trust with their money.",
    shortDescription:
      "Payment platforms, digital wallets, dashboards, and secure banking integrations.",
    description:
      "We build payment platforms and financial tools with security, accuracy, and reliability at the centre, and with screens that customers find easy to understand.",
    image: {
      src: "/images/industries/fintech.jpg",
      alt: "Customer paying by phone at a contactless card terminal",
    },
    tags: ["Payments", "Dashboards", "Security"],
    challenges: [
      {
        title: "Customers need to feel safe",
        description:
          "Clear screens, strong login, and instant alerts help people trust your product from the first payment.",
      },
      {
        title: "Every transaction must be right",
        description:
          "We build in checks, matching, and full transaction histories so errors are found quickly and nothing goes missing.",
      },
      {
        title: "Rules that keep changing",
        description:
          "A flexible design with audit trails makes it easier to adapt when regulations or reporting needs change.",
      },
    ],
    capabilities: [
      {
        title: "Payment platforms",
        description:
          "Accept cards, UPI, and bank transfers, with refunds and settlements handled in one system.",
      },
      {
        title: "Digital wallets & apps",
        description:
          "Mobile apps for balances, transfers, and spending history, with fingerprint or face login.",
      },
      {
        title: "Financial dashboards",
        description:
          "Live views of cash flow, transactions, and performance for customers and internal teams.",
      },
      {
        title: "Customer onboarding & KYC",
        description:
          "Guided sign-up with document upload and identity checks through your chosen provider.",
      },
      {
        title: "Banking & payment APIs",
        description:
          "Reliable connections to banks, gateways, and accounting tools, with monitoring for failures.",
      },
      {
        title: "Fraud alerts & audit logs",
        description:
          "Rules that flag unusual activity and a complete record of who did what, and when.",
      },
    ],
    integrations: ["Payment gateways", "Banking APIs", "KYC providers", "Accounting software", "SMS & email alerts"],
    faqs: [
      {
        question: "How do you keep financial data secure?",
        answer:
          "We use encryption, strong authentication, limited access, and activity logs. Where possible, card details stay with your payment provider so they never touch your servers.",
      },
      {
        question: "Can you improve a product that is already live?",
        answer:
          "Yes. We start with a review of the code and infrastructure, then make changes in small, tested steps to avoid disrupting your customers.",
      },
      {
        question: "Do you provide financial licences or legal advice?",
        answer:
          "No. We build the technology and work alongside your legal and compliance advisers to include the controls they ask for.",
      },
    ],
    icon: "Landmark",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce & Retail",
    headline: "Online stores that are easy to shop and easy to run.",
    shortDescription:
      "Online stores, marketplaces, stock management, and secure payments.",
    description:
      "We build online stores and retail systems that help customers buy with confidence and help your team manage products, orders, and stock without extra work.",
    image: {
      src: "/images/industries/ecommerce.jpg",
      alt: "Online store owner checking orders on a phone beside packed boxes",
    },
    tags: ["Online Stores", "Payments", "Inventory"],
    challenges: [
      {
        title: "Visitors leave without buying",
        description:
          "Fast pages, clear product information, and a short checkout remove the common reasons people give up.",
      },
      {
        title: "Stock numbers that do not match",
        description:
          "We sync your website, shop, and warehouse so you do not sell items you no longer have.",
      },
      {
        title: "Too many manual order steps",
        description:
          "Automatic invoices, shipping labels, and customer updates save your team hours of copying and pasting.",
      },
    ],
    capabilities: [
      {
        title: "Online storefronts",
        description:
          "Fast, mobile-friendly stores on Shopify, WooCommerce, or a fully custom platform.",
      },
      {
        title: "Multi-vendor marketplaces",
        description:
          "Separate seller accounts, commissions, and payouts, all managed from one admin panel.",
      },
      {
        title: "Inventory management",
        description:
          "Live stock levels across your website, shops, and warehouses, with low-stock alerts.",
      },
      {
        title: "Checkout & payments",
        description:
          "Secure card, UPI, wallet, and cash-on-delivery options with a simple checkout.",
      },
      {
        title: "Orders & delivery",
        description:
          "Track each order from payment to doorstep, with courier integration and easy returns.",
      },
      {
        title: "Customer loyalty & insights",
        description:
          "Offers, reviews, and reports that show what sells and bring customers back.",
      },
    ],
    integrations: ["Shopify & WooCommerce", "Payment gateways", "Courier services", "ERP & accounting", "WhatsApp & email"],
    faqs: [
      {
        question: "Should we use Shopify or a custom store?",
        answer:
          "Shopify is often quicker and cheaper for a standard store. A custom build makes sense when you have unusual pricing, many sellers, or complex stock. We will tell you honestly which one fits.",
      },
      {
        question: "Can you move our existing store without losing data?",
        answer:
          "Yes. We move products, customers, and orders, test everything first, and set up redirects to help protect your Google rankings.",
      },
      {
        question: "Can the store connect to our shop or billing software?",
        answer:
          "Usually, yes. If your software has an API or can export data, we can keep stock and orders in sync.",
      },
    ],
    icon: "ShoppingCart",
  },
  {
    slug: "saas",
    title: "SaaS & Startups",
    headline: "From first idea to a product customers pay for.",
    shortDescription:
      "Web and mobile apps with user accounts, subscriptions, and cloud hosting.",
    description:
      "We help founders and software companies launch a focused first version, learn from real users, and grow on a foundation that does not need rebuilding.",
    image: {
      src: "/images/industries/saas.jpg",
      alt: "Startup team working at shared desks in an open brick-walled office",
    },
    tags: ["MVPs", "Subscriptions", "Cloud"],
    challenges: [
      {
        title: "Limited time and budget",
        description:
          "We help you choose the few features that matter most, so you can launch sooner and spend carefully.",
      },
      {
        title: "Growing pains after launch",
        description:
          "A sound structure and cloud setup from the start means new customers do not slow the product down.",
      },
      {
        title: "No technical team yet",
        description:
          "Work directly with our engineers, who explain decisions in plain language and document everything for future hires.",
      },
    ],
    capabilities: [
      {
        title: "MVP development",
        description:
          "A focused first version with the core features you need to test your idea with real users.",
      },
      {
        title: "Multi-tenant platforms",
        description:
          "One system that serves many customers while keeping each company's data separate.",
      },
      {
        title: "Subscription billing",
        description:
          "Plans, free trials, upgrades, invoices, and failed-payment reminders, all automated.",
      },
      {
        title: "Admin dashboards",
        description:
          "Manage users, plans, and support requests, and see how people use your product.",
      },
      {
        title: "APIs & integrations",
        description:
          "Well-documented APIs so your customers and partners can connect their own tools.",
      },
      {
        title: "Cloud hosting & releases",
        description:
          "Automated testing and deployment on AWS, Google Cloud, or Azure for safe, regular updates.",
      },
    ],
    integrations: ["Stripe & Razorpay", "AWS, GCP & Azure", "Google & Microsoft login", "CRM tools", "Product analytics"],
    faqs: [
      {
        question: "How long does a first version take?",
        answer:
          "It depends on the features. After a first call we break the work into small stages and give you a timeline for each one, so you can decide what to launch first.",
      },
      {
        question: "Who owns the code?",
        answer:
          "Ownership is set out in your project agreement before work starts. Ask us about it on the first call so it is clear from day one.",
      },
      {
        question: "Can you take over from another developer?",
        answer:
          "Yes. We review the existing code, tell you what is solid and what needs attention, and agree a plan before changing anything.",
      },
    ],
    icon: "CloudCog",
  },
  {
    slug: "logistics",
    title: "Logistics",
    headline: "Know where every order, vehicle, and item is.",
    shortDescription:
      "Fleet tracking, route planning, warehouse systems, and delivery updates.",
    description:
      "We build logistics software that gives your team one clear view of vehicles, warehouses, and deliveries, so problems are spotted early and customers stay informed.",
    image: {
      src: "/images/industries/logistics.jpg",
      alt: "Warehouse worker checking stock between rows of shelves",
    },
    tags: ["Fleet Tracking", "Warehouse", "Delivery"],
    challenges: [
      {
        title: "No live view of deliveries",
        description:
          "Live tracking shows where each vehicle and order is, without calling drivers for updates.",
      },
      {
        title: "Wasted time and fuel",
        description:
          "Route planning groups nearby stops and avoids unnecessary trips, making better use of every vehicle.",
      },
      {
        title: "Paperwork and picking mistakes",
        description:
          "Barcode scanning and digital proof of delivery replace handwritten notes and repeated data entry.",
      },
    ],
    capabilities: [
      {
        title: "Fleet management",
        description:
          "Vehicle locations, driver assignments, service reminders, and trip history in one place.",
      },
      {
        title: "Route planning",
        description:
          "Plan stops by distance, time slot, and vehicle capacity, then send routes to drivers.",
      },
      {
        title: "Warehouse systems",
        description:
          "Receive, store, pick, and dispatch stock with barcode or QR scanning at every step.",
      },
      {
        title: "Driver mobile apps",
        description:
          "Job lists, navigation, photos, and signatures that keep working with a weak connection.",
      },
      {
        title: "Customer tracking pages",
        description:
          "Share a live link and automatic updates so customers know when to expect a delivery.",
      },
      {
        title: "Operations reports",
        description:
          "Follow delivery times, vehicle use, and costs to see where improvements will help most.",
      },
    ],
    integrations: ["GPS devices", "Google Maps", "ERP systems", "Barcode scanners", "Courier APIs"],
    faqs: [
      {
        question: "Can you use the GPS devices we already have?",
        answer:
          "Often, yes. It depends on whether the device provider lets other software read its data. We check your devices before recommending new ones.",
      },
      {
        question: "Will the driver app work without internet?",
        answer:
          "We can build it to save jobs, photos, and signatures on the phone, then upload them when the connection returns.",
      },
      {
        question: "Can it connect to our ERP?",
        answer:
          "If your ERP offers an API or file exports, we can sync orders, stock, and invoices so your team enters them only once.",
      },
    ],
    icon: "Truck",
  },
  {
    slug: "education",
    title: "Education & Training",
    headline: "Learning platforms students enjoy and teachers can manage.",
    shortDescription:
      "Learning platforms with live classes, online tests, and certificates.",
    description:
      "We build learning platforms for schools, coaching centres, EdTech companies, and workplace training, with simple tools for teachers and clear progress for learners.",
    image: {
      src: "/images/industries/education.jpg",
      alt: "Student taking an online course on a laptop",
    },
    tags: ["LMS", "Live Classes", "Assessments"],
    challenges: [
      {
        title: "Students lose interest",
        description:
          "Short lessons, quizzes, and visible progress keep learners involved and coming back.",
      },
      {
        title: "Teachers buried in admin",
        description:
          "Automatic marking, attendance, and reminders give teachers more time for teaching.",
      },
      {
        title: "Hard to see who needs help",
        description:
          "Clear reports show progress by student and class, so you can step in early.",
      },
    ],
    capabilities: [
      {
        title: "Learning management systems",
        description:
          "Organise courses, lessons, batches, and enrolments, all with your own branding.",
      },
      {
        title: "Live & recorded classes",
        description:
          "Video classes with chat, attendance, and recordings that students can watch again.",
      },
      {
        title: "Online tests & grading",
        description:
          "Question banks, timed exams, and automatic marking with instant results.",
      },
      {
        title: "Student & parent portals",
        description:
          "One place for timetables, assignments, results, fees, and messages.",
      },
      {
        title: "Certificates & progress",
        description:
          "Issue certificates automatically and let learners track what they have completed.",
      },
      {
        title: "Mobile learning apps",
        description:
          "Android and iOS apps with downloads for studying without an internet connection.",
      },
    ],
    integrations: ["Zoom & Google Meet", "SCORM & xAPI", "Payment gateways", "Google Workspace", "SMS & WhatsApp"],
    faqs: [
      {
        question: "Can we use the courses we already have?",
        answer:
          "Yes. We can import videos, documents, and quizzes, along with SCORM or xAPI packages from many other learning systems.",
      },
      {
        question: "Do we need a custom LMS?",
        answer:
          "Not always. A ready-made system may be enough for simple courses. Custom makes sense when you need your own branding, workflows, or pricing. We can help you compare.",
      },
      {
        question: "Can students pay fees online?",
        answer:
          "Yes. We can add one-time payments, instalments, or subscriptions, with automatic receipts.",
      },
    ],
    icon: "GraduationCap",
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    headline: "Less admin for your team, better service for your clients.",
    shortDescription:
      "Client portals, document workflows, AI search, and billing tools.",
    description:
      "We build software for consulting, legal, accounting, and other service firms that brings clients, documents, projects, and billing together in one organised system.",
    image: {
      src: "/images/industries/professional-services.jpg",
      alt: "Consultant talking with a client across a meeting table",
    },
    tags: ["Client Portals", "Documents", "AI Search"],
    challenges: [
      {
        title: "Files lost in email threads",
        description:
          "A secure client portal keeps documents, messages, and approvals together and easy to find.",
      },
      {
        title: "Hours spent on routine work",
        description:
          "Automated templates, reminders, and approvals free your experts for work that clients value.",
      },
      {
        title: "Unbilled time",
        description:
          "Time tracking linked to invoicing helps you record the work you do and bill it promptly.",
      },
    ],
    capabilities: [
      {
        title: "Client portals",
        description:
          "Clients share files, check progress, approve work, and pay invoices in one secure place.",
      },
      {
        title: "Document workflows",
        description:
          "Create documents from templates, route them for approval, and collect e-signatures.",
      },
      {
        title: "AI document search",
        description:
          "Ask a question and get an answer from your own files, with a link to the source.",
      },
      {
        title: "Project management",
        description:
          "Track tasks, deadlines, and team workload across every client and matter.",
      },
      {
        title: "Time tracking & billing",
        description:
          "Record hours, create invoices, and send payment reminders from the same system.",
      },
      {
        title: "Booking & client intake",
        description:
          "Let new clients book a meeting and send their details before the first conversation.",
      },
    ],
    integrations: ["Microsoft 365", "Google Workspace", "Accounting software", "E-signature tools", "CRM tools"],
    faqs: [
      {
        question: "Will our client documents stay private?",
        answer:
          "Access is limited by role and client, files are encrypted, and activity is logged. For AI search, we can use private models so your documents are not used to train public ones.",
      },
      {
        question: "Can it work with the software we already use?",
        answer:
          "Usually, yes. We can connect to common email, calendar, storage, and accounting tools, so you do not have to replace everything at once.",
      },
      {
        question: "Will our team need a lot of training?",
        answer:
          "We design around how your team already works and provide a walkthrough and simple guides at launch.",
      },
    ],
    icon: "Briefcase",
  },
  {
    slug: "pet-veterinary",
    title: "Pet & Veterinary Technology",
    headline: "Simple software for busy vets and caring pet owners.",
    shortDescription:
      "Online booking, pet health records, and reminders for vets and pet businesses.",
    description:
      "We build software for veterinary clinics, groomers, and pet care businesses that keeps bookings, health records, and owner communication in one place.",
    image: {
      src: "/images/industries/pet-veterinary.jpg",
      alt: "Veterinarian holding a corgi during a clinic visit",
    },
    tags: ["Booking", "Pet Records", "Reminders"],
    challenges: [
      {
        title: "Missed visits and vaccinations",
        description:
          "Automatic reminders tell owners when a check-up, vaccine, or grooming visit is due.",
      },
      {
        title: "Paper records and repeat questions",
        description:
          "A digital history for every pet means your team has the full picture before the visit starts.",
      },
      {
        title: "Phones that never stop ringing",
        description:
          "Online booking and messaging let owners get simple things done without calling.",
      },
    ],
    capabilities: [
      {
        title: "Appointment scheduling",
        description:
          "Online booking by vet, service, and location, with confirmations and easy rescheduling.",
      },
      {
        title: "Pet health records",
        description:
          "Visits, vaccinations, prescriptions, and test results saved in one profile per pet.",
      },
      {
        title: "Owner apps & portals",
        description:
          "Owners view records, book visits, and request repeat prescriptions from their phone.",
      },
      {
        title: "Reminders & messaging",
        description:
          "Automatic SMS, WhatsApp, or email messages for vaccines, check-ups, and follow-ups.",
      },
      {
        title: "Practice management",
        description:
          "Manage staff schedules, stock, and daily appointments from one dashboard.",
      },
      {
        title: "Billing & online payments",
        description:
          "Create invoices, take deposits, and accept payments online or at the front desk.",
      },
    ],
    integrations: ["Payment gateways", "SMS & WhatsApp", "Google Calendar", "Lab systems", "Accounting software"],
    faqs: [
      {
        question: "Can you move our existing pet records?",
        answer:
          "Yes, if your current system can export them. We clean and test the data first, then check it with your team before going live.",
      },
      {
        question: "Does it work for groomers and boarding too?",
        answer:
          "Yes. Bookings, pet profiles, reminders, and payments can be set up for grooming, boarding, training, or day care.",
      },
      {
        question: "Can we use it across several clinics?",
        answer:
          "Yes. We can give each location its own calendar and staff while keeping pet records shared between them.",
      },
    ],
    icon: "PawPrint",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}

/** The next few industries in the list, wrapping round at the end. */
export function getRelatedIndustries(slug: string, count = 3): Industry[] {
  const index = industries.findIndex((i) => i.slug === slug);
  return Array.from(
    { length: count },
    (_, offset) => industries[(index + offset + 1) % industries.length]
  );
}
