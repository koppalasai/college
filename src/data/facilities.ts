export interface FacilityItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  imageNote?: string;
  highlights: string[];
  description: string;
}

export const LIBRARY_DETAILS = {
  areaSqM: "531 sq.m. main reading hall (Mandatory Disclosure records 24,404 total volumes & 829 NPTEL videos)",
  seatingCapacity: "150",
  volumes: "24,404 Total Volumes (17,725 Print + 6,679 DELNET)",
  titles: "4,252 Book Titles (plus 4,321 Reference Books)",
  backIssues: "28 International & 56 National Print Journals + 20 Magazines",
  automation: "SOUL 3.0 (Software for University Libraries) with bar-coded ID circulation",
  digitalSystems: "High-speed internet terminals (1 Gbps LAN/Wi-Fi) with DELNET & 829 NPTEL Video Courses",
  eResourcesCount: "6,679 DELNET Volumes & 829 NPTEL Videos",
  eJournalsTotal: 2921,
  workingHours: [
    { days: "Monday to Saturday", open: "08:00 AM – 06:00 PM", circulation: "09:00 AM – 05:00 PM" },
    { days: "Sunday & Holidays", open: "09:00 AM – 01:00 PM", circulation: "Reading Room Only" },
    { days: "Summer Holidays", open: "09:00 AM – 04:00 PM", circulation: "09:00 AM – 04:00 PM" },
  ],
  branchEJournals: [
    { branch: "Computer Science & Engineering", count: 520 },
    { branch: "Master of Business Administration (MBA)", count: 420 },
    { branch: "Electronics & Communication Engineering", count: 390 },
    { branch: "Electrical & Electronics Engineering", count: 370 },
    { branch: "Mechanical Engineering", count: 320 },
    { branch: "CSE – Cyber Security", count: 210 },
    { branch: "CSE – Artificial Intelligence & ML", count: 200 },
    { branch: "M.Tech EEE (Power Electronics)", count: 70 },
    { branch: "M.Tech Mechanical (CAD/CAM)", count: 55 },
  ],
  borrowingRules: [
    "Students: 4 books (3 subject + 1 general), renewable once every 14 days",
    "Faculty: 10 books per semester",
    "Valid institutional ID card mandatory for entry and transactions",
  ],
};

export const CAMPUS_FACILITIES: FacilityItem[] = [
  {
    id: "library",
    name: "Central Library & Digital Repository",
    tagline: "SOUL 3.0 Automated Knowledge Hub",
    image: "/images/facilities/library-2.jpg",
    description:
      "Verified in ARTB Mandatory Disclosure (Pages 19–20): the Central Library holds 24,404 total volumes (17,725 print + 6,679 DELNET), 4,252 titles, 2,921 e-journals, 829 NPTEL video courses, and 150 reading seats.",
    highlights: [
      "24,404 total volumes, 4,252 titles, 2,921 e-journals & 829 NPTEL videos",
      "SOUL 3.0 automation with barcode circulation & SC/ST Book Bank (966 volumes)",
      "Open Mon–Sat 08:00 AM – 06:00 PM (extended reading access)",
    ],
  },
  {
    id: "laboratories",
    name: "Engineering Laboratories & Computing Centers",
    tagline: "Departmental Labs & Skill Centers",
    image: "/images/departments/csc-workshop.jpg",
    description:
      "Dedicated laboratories across CSE, AI/ML, Cyber Security, ECE, EEE, Mechanical, and Basic Sciences equipped with 24-hour internet connectivity, audio-visual classrooms, and project studios.",
    highlights: [
      "Advanced computing & cloud/AI labs with seamless wireless connectivity",
      "ECE Hobby Centre, VLSI Design tools & Embedded Systems benches",
      "Mechanical CAD/CAM, Thermal, and Electrical Machines laboratories",
    ],
  },
  {
    id: "hostels",
    name: "Separate Boys & Girls Hostels",
    tagline: "Secure On-Campus Residential Living",
    image: "/images/facilities/hostel-campus.jpg",
    imageNote: "Representative campus hostel illustration; official ARTA hostel block photography pending upload on arta.ac.in.",
    description:
      "Separate residential blocks for boys and girls in a disciplined, green campus setting with wardens, 24×7 power backup, purified drinking water, study hours, Wi-Fi, and dining halls.",
    highlights: [
      "Exclusive, secured Girls Hostel with computers and internet access",
      "Boys Hostel with individual cots, study tables, wardrobes & 24×7 backup",
      "Housekeeping, common room, reading room, dining hall & gym access",
    ],
  },
  {
    id: "transport",
    name: "Institutional Bus Transport",
    tagline: "12-Bus Fleet Across Three Districts",
    image: "/images/facilities/transport-1.jpg",
    description:
      "ARTA operates its own fleet of 12 maintained buses staffed by experienced drivers, connecting students and faculty punctually from major hubs across three coastal districts.",
    highlights: [
      "12 dedicated institutional buses with scheduled daily routes",
      "Coverage across Visakhapatnam, Vizianagaram & Srikakulam districts",
      "Supervised by the institutional Transport Committee for safety",
    ],
  },
  {
    id: "sports",
    name: "Sports Complex & Outdoor Grounds",
    tagline: "6.5-Acre Athletic Complex & 12-Station Multi-Gym",
    image: "/images/facilities/sports-1.jpg",
    description:
      "Documented in ARTB Mandatory Disclosure (Page 14): physical education facilities span 6.5 acres for cricket, football, volleyball, throwball, basketball, tennis, and a 200m track, plus indoor games and a 12-station multi-gym.",
    highlights: [
      "6.5-acre outdoor grounds: Cricket, Football, Volleyball, Basketball & 200m Track",
      "Indoor facilities: Table Tennis, Carroms, Chess & 12-station Multi-Gym",
      "Open 06:00–08:00 AM & 03:30–07:00 PM with free participant transport",
    ],
  },
  {
    id: "gym",
    name: "Hostel Gymnasium",
    tagline: "Clean & Accessible Student Fitness",
    image: "/images/facilities/gym-1.jpg",
    description:
      "Located conveniently within the hostel campus so residential students can maintain consistent physical fitness and wellness routines without leaving campus.",
    highlights: [
      "Strength & conditioning benches located inside the hostel premises",
      "Maintained under regular cleaning and safety protocols",
      "Open for morning and evening student wellness sessions",
    ],
  },
  {
    id: "canteen",
    name: "Hygienic Campus Canteen",
    tagline: "Fresh & Affordable Meals",
    image: "/images/facilities/canteen-2.jpg",
    description:
      "Centrally situated on campus, the cafeteria serves fresh meals, breakfast, snacks, and refreshments to day scholars, hostellers, faculty, and campus visitors.",
    highlights: [
      "Monitored by the Canteen Committee for food safety and quality",
      "Freshly prepared meals and tiffins at student-friendly prices",
      "Clean indoor seating open throughout working hours",
    ],
  },
  {
    id: "dispensary",
    name: "On-Campus Medical Dispensary",
    tagline: "24×7 Health Support & Emergency Transport",
    image: "/images/events/republic.jpg",
    imageNote: "Official dispensary photograph pending upload on arta.ac.in (existing URL returned 404).",
    description:
      "An on-campus medical dispensary supervised by a qualified doctor provides immediate primary care, free medicines for students and staff, and round-the-clock emergency transport.",
    highlights: [
      "Qualified medical supervision on campus",
      "Free primary medicines for students and faculty",
      "24×7 institutional vehicle availability for hospital emergencies",
    ],
  },
];
