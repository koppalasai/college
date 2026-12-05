export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  title: string;
  items: NavLinkItem[];
}

export interface MainNavItem {
  label: string;
  href: string;
  groups?: NavGroup[];
  featured?: {
    title: string;
    description: string;
    href: string;
    ctaLabel: string;
  };
}

export const SITE_INFO = {
  shortName: "ARTA",
  fullName: "Avanthi's Research & Technological Academy",
  societyName: "Avanthi Educational Society",
  establishedYear: 2008,
  societyEstablishedYear: 1991,
  campusAreaVerified: "11.24 Acres (Mandatory Disclosure)",
  affiliation: "Approved by AICTE, Recognised by Govt. of AP & Affiliated to JNTU-GV, Vizianagaram",
  aisheCode: "C-17988",
  aictePermanentId: "1-4814144",
  address: "Basavapalem Village, Bhogapuram Mandal, Vizianagaram, Andhra Pradesh 531162",
  officeHours: "Monday – Saturday, 09:00 AM – 06:00 PM (Closed Sundays & Official Holidays)",
  phones: {
    admissions: "+91 63046 94075",
    alternate: "+91 73824 16389",
    chairman: "+91 98495 55252",
  },
  officialPortal: "https://arta.ac.in/",
  feePaymentUrl: "https://easypay.axis.bank.in/easyPay/makePayment?mid=NDY4ODY%3D",
  social: {
    facebook: "https://www.facebook.com/AvanthisRTA",
    instagram: "https://www.instagram.com/avanthis.bhogapuram/?igsh=ZXI3NHY3bWZ1dHQ5",
  },
  alumniRegistrationFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSch51OInRiYqBjqat-AU-ehkBPCOe22MfTg-VA1kp4i9IzS7g/viewform",
  jntugvResultsUrl: "https://exams.jntugv.edu.in/results",
} as const;

export const UTILITY_LINKS: NavLinkItem[] = [
  { label: "Fee Payment", href: SITE_INFO.feePaymentUrl, external: true },
  { label: "Notifications", href: "/notifications" },
  { label: "Exam Updates", href: "/exams" },
  { label: "Grievance Cell", href: "/committees#grc" },
  { label: "Mandatory Disclosures", href: "/disclosures" },
];

export const MAIN_NAVIGATION: MainNavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About ARTA",
    href: "/about",
    groups: [
      {
        title: "Institution",
        items: [
          { label: "About the College", href: "/about", description: "History, Avanthi Educational Society & 11.24-acre Bhogapuram campus" },
          { label: "Vision & Mission", href: "/vision-mission", description: "Institutional vision, mission statements & quality policy" },
          { label: "Governing Body & Org Chart", href: "/about#governing-body", description: "Academic & administrative governance structure" },
        ],
      },
      {
        title: "Leadership & Administration",
        items: [
          { label: "Leadership Messages", href: "/leadership", description: "Founder, President, General Secretary, MD & Vice President" },
          { label: "Principal's Desk", href: "/leadership#principal", description: "Dr. A. Balaji Srinivasa Rao, Principal" },
          { label: "Statutory Committees", href: "/committees", description: "Anti-Ragging, GRC, ICC/POSH, Academic Council & Cells" },
        ],
      },
    ],
    featured: {
      title: "Rooted in Excellence Since 2008",
      description: "Sponsored by Avanthi Educational Society (Reg. 392/1991) at Basavapalem, Bhogapuram, Vizianagaram (AICTE ID: 1-4814144).",
      href: "/about",
      ctaLabel: "Explore Heritage",
    },
  },
  {
    label: "Academics",
    href: "/academics",
    groups: [
      {
        title: "Programs & Resources",
        items: [
          { label: "Academic Programs", href: "/academics", description: "B.Tech (660 intake), M.Tech & MBA (156 intake)" },
          { label: "Faculty Directory", href: "/faculty", description: "Verified department-wise faculty roster" },
          { label: "Academic Calendars", href: "/exams#calendars", description: "JNTU-GV B.Tech & MBA academic schedules (2024–27)" },
          { label: "Examinations & Study Corner", href: "/exams", description: "Timetables, PC/CMM status, R20 & R23 syllabi" },
        ],
      },
      {
        title: "Departments",
        items: [
          { label: "Computer Science & Engineering (CSE)", href: "/departments/cse" },
          { label: "CSE – Artificial Intelligence & ML", href: "/departments/cse-aiml" },
          { label: "CSE – Cyber Security", href: "/departments/cse-cyber-security" },
          { label: "Electronics & Communication (ECE)", href: "/departments/ece" },
          { label: "Electrical & Electronics (EEE)", href: "/departments/eee" },
          { label: "Mechanical Engineering (MECH)", href: "/departments/mech" },
          { label: "Science & Humanities (BS&H)", href: "/departments/science-humanities" },
          { label: "Master of Business Administration (MBA)", href: "/departments/mba" },
        ],
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    groups: [
      {
        title: "Join ARTA",
        items: [
          { label: "Courses & Sanctioned Intake", href: "/admissions#intake", description: "UG (B.Tech) & PG (M.Tech, MBA) seat matrix" },
          { label: "Eligibility & Process", href: "/admissions#eligibility", description: "AP EAPCET, GATE, AP PGCET & AP ICET pathways" },
          { label: "Fee Structure", href: "/admissions#fees", description: "Category-A (Convenor Quota) & fee refund policy" },
          { label: "Admission Enquiry", href: "/admissions#enquiry", description: "Submit an online admission inquiry" },
        ],
      },
    ],
    featured: {
      title: "Admissions Enquiry 2026–27",
      description: "Connect with our Admissions Cell for Category-A Convenor Quota, Category-B Management Quota, and Lateral Entry guidance.",
      href: "/admissions#enquiry",
      ctaLabel: "Enquire Now",
    },
  },
  {
    label: "Campus Life",
    href: "/facilities",
    groups: [
      {
        title: "Infrastructure & Facilities",
        items: [
          { label: "Campus Infrastructure Overview", href: "/facilities", description: "Classrooms, laboratories, digital networks & amenities" },
          { label: "Central Library", href: "/facilities#library", description: "24,404 volumes, SOUL 3.0 automation & DELNET" },
          { label: "Hostels & Dining", href: "/facilities#hostels", description: "Separate Boys & Girls hostels and hygienic canteen" },
          { label: "Transport Fleet", href: "/facilities#transport", description: "12 buses serving Vizianagaram, Visakhapatnam & Srikakulam" },
          { label: "Sports, Gym & Dispensary", href: "/facilities#sports", description: "Cricket stadium, indoor arena, gym & 24×7 medical care" },
        ],
      },
      {
        title: "Student Life",
        items: [
          { label: "Activities & Events", href: "/campus-life", description: "SANKALP 2K26, Tech Visista, workshops & NSS" },
          { label: "Campus Gallery", href: "/gallery", description: "Filterable photography with lightbox preview" },
          { label: "Alumni Association", href: "/alumni", description: "Alumni network & official registration" },
        ],
      },
    ],
  },
  {
    label: "Placements",
    href: "/placements",
    groups: [
      {
        title: "Training & Careers",
        items: [
          { label: "Training & Placement Cell", href: "/placements", description: "Overview, cell leadership & placement reports" },
          { label: "Year-wise Placements", href: "/placements#records", description: "Verified 2024–25 selections & historical archives" },
          { label: "Recruiters & Drives", href: "/placements#recruiters", description: "TCS, Infosys, HCL, TechWave, Schneider Electric & more" },
          { label: "Campus Recruitment Training", href: "/placements#crt", description: "4-year structured coding, aptitude & soft-skills track" },
        ],
      },
    ],
  },
  {
    label: "Research",
    href: "/research",
  },
  {
    label: "IQAC",
    href: "/iqac",
  },
  {
    label: "Resources",
    href: "/disclosures",
    groups: [
      {
        title: "Updates & Policies",
        items: [
          { label: "All Notifications", href: "/notifications", description: "Official exam notices, timetables & circulars" },
          { label: "Examination Cell", href: "/exams", description: "Timetables, PC/CMM status, Study Corner & Results" },
          { label: "Mandatory Disclosures & Approvals", href: "/disclosures", description: "AICTE, JNTU-GV, AISHE, NIRF, ISO, RTI & Audit Reports" },
          { label: "Committees & Welfare Cells", href: "/committees", description: "Anti-Ragging, GRC, ICC/POSH, SC/ST/OBC & EDC" },
        ],
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
