export interface NavItem {
  label: string;
  href: string;
}

export interface ContentCard {
  id: string;
  title: string;
  description: string;
  meta?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  bio: string;
  imageSrc: string;
}

export const siteContent = {
  brand: {
    name: "PG Law Office",
    tagline: "Trusted Legal Expertise with a Legacy of Excellence",
    footerDescription: "Delivering outcomes that matter—with integrity and foresight. Trusted legal expertise with over 10 years of experience.",
    domain: "www.pglawoffice.co.in",
    logoSrc: "/images/pg-logo.png",
    logoAlt: "PG Law Office Official Logo",
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com/pglawoffice/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/pg-law-office/" },
    ],
  },

  bciDisclaimer: {
    heading: "Disclaimer",
    paragraphs: [
      "The Bar Council of India strictly prohibits advocates from soliciting or advertising in any manner. By accessing this website, www.pglawoffice.co.in, you acknowledge and confirm that you are seeking information about PG Law Office of your own accord. PG Law Office and its members have not, directly or indirectly, solicited, advertised, or induced you to visit this website.",
      "The information provided on this website is for general informational purposes only and should not be construed as legal advice. PG Law Office shall not be responsible for any consequences arising from reliance on the material or information published herein.",
      "All content on this website is the intellectual property of PG Law Office.",
      "Accessing this website or communicating with PG Law Office through it does not create a lawyer–client relationship. Any information provided shall not be treated as privileged or confidential until a formal engagement is established.",
      'By clicking "Proceed to Website", you acknowledge that you have read and understood the above.',
    ],
    checkboxLabel: "I accept the above.",
    proceedButtonLabel: "Proceed to Website",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Team", href: "/attorneys" },
    { label: "Services", href: "/services" },
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],

  hero: {
    eyebrow: "PG Law Office",
    headline: "Trusted Legal Expertise with a Legacy of Excellence",
    subheadline: "Integrity. Precision. Outcomes that matter.",
    primaryCta: { label: "Explore Our Practice", href: "/services" },
    secondaryCta: { label: "Contact the Firm", href: "/contact" },
    imageSrc: "/images/hero-original.jpg",
    imageAlt: "ICONIC Tower and the Noida cityscape at dusk",
  },

  about: {
    eyebrow: "About PG Law Office",
    heading: "About PG Law Offices",
    paragraphs: [
      "Founded by Adv. Pranav Gupta, PG Law Offices stands as a beacon of legal excellence, combining deep expertise with unwavering integrity. We deliver strategic legal solutions across complex commercial disputes, insolvency matters, and real estate litigation, backed by over a decade of experience in India's highest courts.",
    ],
  },

  philosophy: {
    eyebrow: "Our Philosophy",
    heading: "Our Philosophy",
    statement: "At PG Law Offices, we believe that exceptional legal service goes beyond mere representation. We are committed to understanding our clients' unique challenges and delivering strategic solutions that not only resolve immediate legal issues but also position them for long-term success. Our approach combines rigorous legal analysis with practical business insight, ensuring that every decision serves our clients' broader objectives.",
  },

  practiceAreas: {
    eyebrow: "Practice Areas",
    heading: "Our Practice Areas",
    intro: "Comprehensive legal services tailored to your needs",
    items: [
      {
        id: "practice-1",
        title: "Insolvency & Bankruptcy",
        description: "CIRPs, restructuring, NCLT/NCLAT matters",
      },
      {
        id: "practice-2",
        title: "Real Estate Litigation",
        description: "RERA disputes, developer–buyer conflicts",
      },
      {
        id: "practice-3",
        title: "Commercial Litigation",
        description: "High-stakes disputes, contract matters",
      },
      { id: "practice-4", title: "Advisory Services", description: "Compliance, risk management, strategic consulting" },
    ] as ContentCard[],
  },

  whyChoose: {
    eyebrow: "Why Choose PG Law Office",
    heading: "Our Collective Strengths",
    points: [
      {
        id: "why-1",
        title: "Diverse Expertise",
        description: "Our team covers all major practice areas with specialized knowledge and complementary skills.",
      },
      {
        id: "why-2",
        title: "Proven Track Record",
        description: "Successful representation in high-profile cases across various courts and tribunals.",
      },
      {
        id: "why-3",
        title: "Continuous Learning",
        description: "We stay current with evolving legal landscapes and emerging practice areas.",
      },
    ] as ContentCard[],
  },

  team: {
    eyebrow: "Our Team",
    heading: "Legal Team",
    members: [
      {
        id: "member-1", name: "Pranav Gupta", designation: "Partner and Founder", imageSrc: "/images/pranav.jpeg",
        bio: "With over 10 years of experience, Pranav Gupta has established himself as a trusted advisor in complex legal matters. His expertise spans insolvency, real estate litigation, and commercial disputes, with a particular focus on cases before NCLT, NCLAT, and the Supreme Court.",
      },
      { id: "member-2", name: "Unnati Chauhan", designation: " Senior Associate", imageSrc: "/images/unnati.jpeg", bio: "Unnati brings specialized expertise in arbitration and litigation matters. Her meticulous approach to legal research and case preparation has contributed significantly to the firm's success in complex commercial disputes." },
      { id: "member-3", name: "Sanchita Jain", designation: " Senior Associate", imageSrc: "/images/sanchita.jpeg", bio: "As a promising associate, Sanchita demonstrates exceptional dedication to corporate litigation and legal research. Her fresh perspective and attention to detail make her an invaluable member of our team." },
      {
        id: "member-4",
        name: "Ansh Kulshreshtha",
        designation: "Associate",
        imageSrc: "/images/ansh.png",
        bio: "Ansh contributes to corporate and commercial litigation matters, with a focus on legal research, case preparation, and strategic dispute resolution. His analytical approach and dedication support the firm's commitment to effective legal solutions.",
      },

    ] as TeamMember[],
  },

  experience: {
    eyebrow: "Experience & Professional Excellence",
    heading: "Excellence Through Collaboration",
    description: "Our team combines diverse expertise and shared commitment to delivering exceptional legal services. Each member brings unique skills and perspectives, ensuring comprehensive coverage of our clients' legal needs across all practice areas.",
  },

  insights: {
    eyebrow: "Insights & Publications",
    heading: "Legal Resources",
    items: [
      {
        id: "insight-1",
        meta: "January 15, 2025",
        title: "Recent Amendments to the Insolvency and Bankruptcy Code: What Businesses Need to Know",
        description: "An in-depth analysis of the latest amendments to the IBC and their implications for corporate debtors, creditors, and resolution professionals.",
      },
      { id: "insight-2", meta: "January 10, 2025", title: "RERA Compliance: A Complete Guide for Real Estate Developers", description: "Essential requirements under RERA for real estate developers, including registration processes, disclosure obligations, and penalty structures." },
      { id: "insight-3", meta: "January 5, 2025", title: "Supreme Court Ruling on Commercial Arbitration: Key Takeaways", description: "Analysis of recent Supreme Court judgments on commercial arbitration and their impact on dispute resolution practices." },
      { id: "insight-4", meta: "December 28, 2024", title: "Corporate Insolvency Resolution Process: A Step-by-Step Guide", description: "Comprehensive overview of the CIRP under the Insolvency and Bankruptcy Code, from initiation to resolution." },
      { id: "insight-5", meta: "December 20, 2024", title: "Emerging Trends in Real Estate Litigation", description: "Current trends and challenges in real estate litigation, including digital documentation and virtual hearings." },
      { id: "insight-6", meta: "December 15, 2024", title: "Legal Technology: Transforming Law Practice in India", description: "How technology is reshaping legal practice in India, from e-filing to AI-assisted legal research." },
    ] as ContentCard[],
  },

  contact: {
    eyebrow: "Contact PG Law Office",
    heading: "Contact Us",
    description: "We're here to help you navigate your legal challenges. Contact us today for a confidential consultation with our experienced legal team.",
    address: "608, ICONIC Tower By Corenthum, Sector 62, NOIDA, U.P.-201301",
    phone: "+91 9958123005",
    email: "pranav@pglawoffice.co.in",
    officeHours: "Monday - Friday: 9:00 AM - 6:00 PM; Saturday: 10:00 AM - 2:00 PM",
  },
};
