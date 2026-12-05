export interface CommitteeSummary {
  id: string;
  name: string;
  chairperson: string;
  coordinator: string;
  scope: string;
  membersCount: number;
}

export interface DisclosureDoc {
  title: string;
  category: "Statutory" | "Affiliation" | "IQAC & Quality" | "Financial & RTI";
  status: "Verified PDF" | "Official Page" | "Pending Upload";
  url?: string;
  note?: string;
}

export const STATUTORY_COMMITTEES: CommitteeSummary[] = [
  {
    id: "iqac",
    name: "Internal Quality Assurance Cell (IQAC)",
    chairperson: "Principal (Dr. P. Govinda Rao / Dr. A. Balaji Srinivasa Rao)",
    coordinator: "Mr. K. Bhaskara Rao / Dr. K. Chandra Sekhar",
    scope: "Academic audits, NAAC/AQAR benchmarking, faculty quality initiatives & stakeholder feedback.",
    membersCount: 23,
  },
  {
    id: "anti-ragging",
    name: "Anti-Ragging Committee & Squad",
    chairperson: "Principal (Chairman)",
    coordinator: "Shri. Raghava Rao & Mr. K. Bhaskara Rao",
    scope: "Zero-tolerance campus safety monitoring, orientation awareness & rapid squad inspection.",
    membersCount: 13,
  },
  {
    id: "grc",
    name: "Grievance Redressal Committee (GRC)",
    chairperson: "Principal (Chairperson)",
    coordinator: "Mr. K. Bhaskara Rao (Vice Principal)",
    scope: "Timely, transparent resolution of academic, administrative, and student grievances.",
    membersCount: 13,
  },
  {
    id: "icc",
    name: "Internal Complaints & POSH Committee",
    chairperson: "Principal (Chairperson)",
    coordinator: "Mrs. B. Radha & Mr. M. Suri Naidu",
    scope: "Safe, respectful workplace and campus environment compliance under POSH norms.",
    membersCount: 8,
  },
  {
    id: "academic-council",
    name: "Academic Planning & Advisory Council",
    chairperson: "Principal (Chairperson)",
    coordinator: "Mr. K. Bhaskara Rao (Convener) & JNTU-GV Nominee",
    scope: "Curriculum enrichment, academic calendar oversight, and industry advisory inputs.",
    membersCount: 11,
  },
  {
    id: "exam-cell",
    name: "Examination & Evaluation Committee",
    chairperson: "Principal (Chairman)",
    coordinator: "Shri. Raghava Rao & Mr. K. Bhaskara Rao",
    scope: "JNTU-GV end-semester & mid-semester timetables, notifications, and PC/CMM distribution.",
    membersCount: 9,
  },
  {
    id: "sc-st-obc",
    name: "SC / ST / OBC & Minority Welfare Cells",
    chairperson: "Principal (Chairperson)",
    coordinator: "Mr. K. Bhaskara Rao & Mrs. S. Madhu Bindu",
    scope: "Equal opportunity support, scholarship facilitation, and inclusive student mentoring.",
    membersCount: 12,
  },
  {
    id: "counselling",
    name: "Student Counselling & Mentoring Cell",
    chairperson: "Principal (Chairperson)",
    coordinator: "Mrs. S. Madhu Bindu & Mrs. B. Radha",
    scope: "Faculty-student mentoring, academic progression guidance, and personal support.",
    membersCount: 12,
  },
  {
    id: "tp-cell",
    name: "Training & Placement / Career Guidance Cell",
    chairperson: "Mrs. S. Madhu Bindu / Mr. K. Bhaskara Rao",
    coordinator: "Mr. K. Srinivas Sankar & Mr. A. Vasudeva Rao",
    scope: "4-year CRT roadmap, corporate recruiter coordination, and career counseling.",
    membersCount: 9,
  },
  {
    id: "rd-cell",
    name: "R&D Cell & Institution's Innovation Council (IIC)",
    chairperson: "The Principal",
    coordinator: "Directors, HODs & IQAC Coordinator",
    scope: "Patents, funded research proposals, publications, and campus innovation drives.",
    membersCount: 7,
  },
  {
    id: "women-empowerment",
    name: "Women Empowerment Committee",
    chairperson: "Principal (Chairman)",
    coordinator: "Shri. Raghava Rao & Mr. K. Bhaskara Rao",
    scope: "Women's Day initiatives, leadership workshops, and campus safety advocacy.",
    membersCount: 14,
  },
  {
    id: "edc",
    name: "Entrepreneurship Development Cell (EDC)",
    chairperson: "Principal (Convenor)",
    coordinator: "Mrs. G. Ch. Uma Rani & Dr. K. Chandrasekhar",
    scope: "Startup ideation, MSME/entrepreneurship awareness, and business mentoring.",
    membersCount: 9,
  },
];

export const FUNCTIONAL_MOUS = [
  { sno: 1, partner: "Syntizen Technologies Private Limited", focus: "Industrial training experts, curriculum delivery, live projects & employability programs" },
  { sno: 2, partner: "SHA Associates", focus: "Industrial training, consultancy, internships & management development" },
  { sno: 3, partner: "Inspiredge IT Solutions", focus: "IT workshops, industrial visits, internships & placement readiness" },
  { sno: 4, partner: "Hobel Bellows Co.", focus: "Core engineering industrial training, internships & project consultancy" },
  { sno: 5, partner: "Datapro Computers Pvt. Ltd.", focus: "Software & technical workshops, curriculum training & internships" },
  { sno: 6, partner: "HMI Engineering Services", focus: "Cognitive Automation, AI/ML, Data Science & Robotics joint research & placements" },
  { sno: 7, partner: "MK Embedded Solutions", focus: "Embedded systems internships, joint research, skill programs & guest lectures" },
  { sno: 8, partner: "BBN – IDS (Bharat Blockchain Network)", focus: "Access to AICTE-supported Bharat Blockchain Network (BBN) permissioned platform" },
  { sno: 9, partner: "New Leaf Learning Solutions", focus: "Campus Recruitment Training in C++, Java, Python, aptitude & technical English" },
  { sno: 10, partner: "Stellaris", focus: "Quantitative aptitude, reasoning, verbal & coding CRT training" },
  { sno: 11, partner: "Study Connect", focus: "Higher-education counseling and global technology trend seminars" },
  { sno: 12, partner: "Council for Skills and Competencies (CSC India)", focus: "C-DAC IoT Software Analyst, NIELIT 3D Printing/CAD & Automation Anywhere RPA" },
];

export const RESEARCH_HIGHLIGHTS = {
  overview:
    "ARTA's R&D Wing and Institution's Innovation Council (IIC) promote faculty and student research across AI/ML, Renewable Energy, Robotics, Embedded Systems, and Sustainable Materials.",
  pillars: [
    {
      title: "R&D Wing & Policy",
      description:
        "Supports faculty, Ph.D. scholars, and student research proposals under an institutional R&D policy governing ethics, funding, and publication standards.",
    },
    {
      title: "Patents & Intellectual Property",
      description:
        "25+ patents reported as filed over five years across AI, engineering design, and environmental technologies (official patent registry table pending PDF upload).",
    },
    {
      title: "Specialized Research Focus",
      description:
        "Research themes span Artificial Intelligence, Renewable Energy Systems, Smart Materials, VLSI, and Industrial Automation.",
    },
    {
      title: "Annual Publications Archive",
      description:
        "Academic publication tracking organized across 2018–19 through 2024–25 in Scopus-indexed, UGC-listed, and international conference venues.",
    },
  ],
};

export const RTI_OFFICERS = [
  {
    sno: 1,
    name: "Dr. P. Govinda Rao",
    designation: "Principal",
    rtiRole: "Appellate Authority",
    email: "principal@arta.ac.in / ceo@arta.ac.in",
    phone: "+91 70931 07229",
  },
  {
    sno: 2,
    name: "Dr. A. Chandrasekhar",
    designation: "Director",
    rtiRole: "Public Information Officer (PIO)",
    email: "director@arta.ac.in",
    phone: "+91 99497 16016",
  },
  {
    sno: 3,
    name: "Mr. G. Ashok",
    designation: "Administrative Officer",
    rtiRole: "Deputy Public Information Officer",
    email: "ao@arta.ac.in",
    phone: "—",
  },
];

export const DISCLOSURES_LIST: DisclosureDoc[] = [
  {
    title: "ARTB / ARTA Mandatory Disclosure",
    category: "Statutory",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/ARTB%20Mandatory%20Disclosure.pdf",
  },
  {
    title: "AICTE EOA Report 2025–2026 & Historical EOAs (2008–2026)",
    category: "Statutory",
    status: "Official Page",
    url: "https://arta.ac.in/aicte",
    note: "Contains 35 AICTE LOA/EOA PDFs from 2008–09 through 2025–26.",
  },
  {
    title: "JNTU-GV Affiliation Order 2024–2025",
    category: "Affiliation",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/JNTU%20GV%20Affiliation%20Order%20%202024-25.pdf",
  },
  {
    title: "JNTU-GV Affiliation Order 2022–2023",
    category: "Affiliation",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/JNTU%20GV%20Affiliation%20Order%202022-23.pdf",
  },
  {
    title: "AISHE C-17988 Certificate (2024–2025)",
    category: "Statutory",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/AISHE-C-17988-CERTIFICATE%202024-2025.pdf",
  },
  {
    title: "NIRF Institutional Report",
    category: "IQAC & Quality",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/NIRF%20REPORT.pdf",
  },
  {
    title: "ISO Certification (ISOACADEMY)",
    category: "IQAC & Quality",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/ISOACADEMY.pdf",
  },
  {
    title: "IQAC Cell Formation Document",
    category: "IQAC & Quality",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/IQAC%20Cell%20Formation.pdf",
  },
  {
    title: "Academic & Administrative Audit (AAA) 2022–2023",
    category: "IQAC & Quality",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/6.5.2%20AAA%202022-2023.pdf",
  },
  {
    title: "AES FY Audit Report 2023–24 (Annual Report Link)",
    category: "Financial & RTI",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/AES%2023-24%20FY%20AUDIT%20REPORT.pdf",
  },
  {
    title: "UGC Fee Refund Policy",
    category: "Financial & RTI",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/UGC%20FEE%20REFUND%20POLICY.pdf",
  },
  {
    title: "Alumni Association Registration Certificate",
    category: "Statutory",
    status: "Verified PDF",
    url: "https://arta.ac.in/assets/pdf/ARTB%20-%20Alumini%20Registration%20Certificate.PDF",
  },
  {
    title: "NAAC Undertaking / UGC 2(f) / AQAR PDFs / HR Policy Manual",
    category: "IQAC & Quality",
    status: "Pending Upload",
    note: "Navigation placeholders on arta.ac.in currently return 404 or '#'; requires official PDF links from the institution.",
  },
];
