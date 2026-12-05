export interface RecruiterDriveSummary {
  company: string;
  packageRange: string;
  sector: string;
  offersCount: number;
  sourceDoc: "Consolidated PDF (28-05-2025)" | "Official Portal Notice (2024–25)";
  academicYear: "2024-25";
}

export interface BranchPlacementSummary {
  branch: string;
  branchName: string;
  offersReported: number;
}

export const PLACEMENT_HIGHLIGHTS = {
  academicYearLabel: "Academic Year 2024–25",
  privacyAndAccuracyNote:
    "In accordance with student privacy best practices and transparent reporting, this public portal publishes aggregate recruiter offer counts, package bands, and department-wise totals from official ARTA records without exposing individual student names or roll numbers online. Note that multiple offers received by an individual student are counted in total offers; official deduplicated unique-student counts and placement percentages await institutional confirmation.",
  consolidatedPdfOffersSummary: 155,
  consolidatedPdfTotalRows: 172,
  highestVerifiedPackage: "5.0–7.0 LPA (Track 3D.ai / TCS)",
  verifiedRecruitersCount: "21+ Verified Recruiters",
  overallPdf2024_25:
    "https://arta.ac.in/assets/pdf/Over%20All%20Placement%20Students%20List%2028-05-2025.pdf",
  archivePdf2021_22:
    "https://arta.ac.in/assets/pdf/ARTB%202022%20PLACEMENT.pdf",
};

/**
 * Verified from ARTB Consolidated Placements PDF (28-05-2025, Page 4 Summary Table)
 */
export const BRANCH_SUMMARY_2024_25: BranchPlacementSummary[] = [
  { branch: "CSM", branchName: "CSE (Artificial Intelligence & ML)", offersReported: 56 },
  { branch: "CSE", branchName: "Computer Science & Engineering", offersReported: 39 },
  { branch: "CSC", branchName: "CSE (Cyber Security)", offersReported: 20 },
  { branch: "ECE", branchName: "Electronics & Communication Engg.", offersReported: 16 },
  { branch: "EEE", branchName: "Electrical & Electronics Engg.", offersReported: 14 },
  { branch: "MECH", branchName: "Mechanical Engineering", offersReported: 10 },
];

export const RECRUITERS_2024_25: RecruiterDriveSummary[] = [
  // Verified from Over All Placement Students List 28-05-2025.pdf
  { company: "Tech Mahindra", packageRange: "3.0 LPA", sector: "IT & Digital Services", offersCount: 60, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Wipro Infra", packageRange: "3.0 LPA", sector: "Core & Infrastructure", offersCount: 36, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Ola Krutrim", packageRange: "3.75 LPA", sector: "AI & Cloud Platforms", offersCount: 17, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Savantis", packageRange: "3.5 LPA", sector: "Enterprise Consulting", offersCount: 13, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Nexvo.ai", packageRange: "3.0 LPA", sector: "AI & Software", offersCount: 8, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "ACN Infotech", packageRange: "3.0 LPA", sector: "IT & Operations", offersCount: 6, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Tata Strive", packageRange: "3.0 LPA", sector: "Technical & Skill Track", offersCount: 6, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Track 3D.ai", packageRange: "5.0–7.0 LPA", sector: "AI / Construction Tech", offersCount: 5, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Bill Gosling", packageRange: "3.0 LPA", sector: "Business Services", offersCount: 5, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Cape Electronics", packageRange: "3.0–5.0 LPA", sector: "Electrical Systems", offersCount: 5, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Zithara.ai", packageRange: "5.0 LPA", sector: "AI & Fintech", offersCount: 3, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "Gritty Tech", packageRange: "4.5 LPA", sector: "Technology Services", offersCount: 3, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "[24]7.ai", packageRange: "3.0 LPA", sector: "AI & Customer Experience", offersCount: 3, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  { company: "E Space", packageRange: "3.0 LPA", sector: "Engineering & Tech", offersCount: 2, sourceDoc: "Consolidated PDF (28-05-2025)", academicYear: "2024-25" },
  // Additional 2024-25 / 2025-26 campus drives listed on arta.ac.in homepage
  { company: "Schneider Electric India Pvt. Ltd.", packageRange: "3.2 LPA", sector: "Core Electrical & Automation", offersCount: 53, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "TechWave", packageRange: "3.6 LPA", sector: "IT Services", offersCount: 13, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "HCLTech", packageRange: "3.6 LPA", sector: "IT & Engineering", offersCount: 7, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "TVS (Brakes India Pvt. Ltd.)", packageRange: "3.6 LPA", sector: "Core Automotive", offersCount: 7, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "Infosys", packageRange: "4.45 LPA", sector: "IT Services", offersCount: 5, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "T-Tech", packageRange: "4.0 LPA", sector: "Technology Solutions", offersCount: 4, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "TCS", packageRange: "7.0 LPA", sector: "IT & Consulting", offersCount: 1, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
  { company: "Apmosys", packageRange: "6.0 LPA", sector: "Software Engineering", offersCount: 1, sourceDoc: "Official Portal Notice (2024–25)", academicYear: "2024-25" },
];

export const CRT_TIMELINE = [
  {
    year: "1st Year",
    focus: "Programming Foundations & Logic",
    modules: [
      "Problem Solving using C Programming",
      "Aptitude & Technical Skills (Basic C & Basic Data Structures)",
    ],
  },
  {
    year: "2nd Year",
    focus: "Core CS, Python & SQL",
    modules: [
      "Data Structures & Algorithms",
      "Python Programming & SQL Databases",
      "Aptitude & Technical Skills (Advanced C & Data Structures)",
    ],
  },
  {
    year: "3rd Year",
    focus: "Industry Track Specialization",
    modules: [
      "Applied Data Science & Cyber Security",
      "JavaScript Full Stack & Java Full Stack",
      "DevOps, AWS Cloud, Testing, Salesforce, Mobile App Dev & Pega",
    ],
  },
  {
    year: "4th Year",
    focus: "Capstone & Placement Drives",
    modules: [
      "Industry Internships & Major Projects",
      "Mock Interviews, Group Discussions & Company-Specific Assessments",
    ],
  },
];

export const PLACEMENT_YEARS_GALLERY = [
  {
    year: "2024-25",
    label: "2024–25 Verified Consolidated Record",
    description:
      "155 summary selections (172 offer rows across 14 companies in the 28-05-2025 PDF) plus additional campus drives including TCS, Infosys, HCLTech, Schneider Electric & TechWave.",
    image: "/images/events/infosys-visit.jpg",
    pdfUrl: "https://arta.ac.in/assets/pdf/Over%20All%20Placement%20Students%20List%2028-05-2025.pdf",
  },
  {
    year: "2025-26",
    label: "2025–26 Ongoing Campus Drives",
    description:
      "Campus recruitment drives for the 2025–26 graduating batch are underway; consolidated audited student placement PDF is pending official publication on arta.ac.in.",
    image: "/images/placements/place-1.jpg",
    note: "Official consolidated PDF for 2025–26 awaits institutional upload.",
  },
  {
    year: "2022-23",
    label: "2022–23 Archive",
    description: "Historical placement record archived on arta.ac.in/placement22_23.",
    image: "/images/placements/place-2.jpg",
    note: "Individual year-wise breakdown table awaits official PDF upload.",
  },
  {
    year: "2021-22",
    label: "2021–22 Archive",
    description: "Official placement report PDF published for the 2021–22 graduating cohort.",
    image: "/images/placements/place-1.jpg",
    pdfUrl: "https://arta.ac.in/assets/pdf/ARTB%202022%20PLACEMENT.pdf",
  },
];
