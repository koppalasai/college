export interface CampusEventItem {
  id: string;
  title: string;
  date: string;
  category: "Technical" | "Industrial Visit" | "Cultural" | "Outreach & Wellness";
  summary: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Campus & Library" | "Tech Fest & Labs" | "Industrial Visits" | "Sports & Facilities" | "Events & Celebrations";
  src: string;
  caption: string;
}

export const CAMPUS_EVENTS: CampusEventItem[] = [
  {
    id: "sankalp-2k26",
    title: "SANKALP 2K26 — National Level Technical Fest",
    date: "2026",
    category: "Technical",
    summary:
      "400+ students participated across Project Expo, Paper Presentation, Poster Presentation, Technical Quiz, and Expert Guest Lectures.",
    image: "/images/events/sankalp-1.jpg",
  },
  {
    id: "tech-visista",
    title: "Tech Visista — Two-Day National Level Tech Fest",
    date: "Feb 2025",
    category: "Technical",
    summary:
      "Student engineering project exhibition showcasing IoT, automation, and software prototypes reviewed by Founder Sri. M. Srinivasa Rao Garu and faculty.",
    image: "/images/events/techfest-1.jpg",
  },
  {
    id: "infosys-visit",
    title: "Industrial Visit to Infosys Campus",
    date: "2025–26",
    category: "Industrial Visit",
    summary:
      "Students toured enterprise software engineering workspaces and interacted with industry professionals to understand corporate delivery standards.",
    image: "/images/events/infosys-visit.jpg",
  },
  {
    id: "bsnl-visit",
    title: "Industrial Visit to BSNL Vizianagaram (CSE & I Year)",
    date: "2026",
    category: "Industrial Visit",
    summary:
      "First-year and CSE cohorts explored telecom switching, optical fiber networking, and broadband infrastructure at BSNL Vizianagaram.",
    image: "/images/events/bsnl-cse-visit.jpg",
  },
  {
    id: "prompt-ethical-hacking",
    title: "Workshop on Prompt Engineering & Ethical Hacking",
    date: "2026",
    category: "Technical",
    summary:
      "Hands-on technical workshop conducted for final-year CSE, CSM & CSC students covering generative AI workflows and cybersecurity fundamentals.",
    image: "/images/departments/cse-lab.jpg",
  },
  {
    id: "womens-day-2026",
    title: "International Women's Day & Republic Day Observances",
    date: "2025–26",
    category: "Cultural",
    summary:
      "Annual institutional celebrations honoring faculty, students, constitutional values, and community service.",
    image: "/images/events/republic.jpg",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-library-students",
    title: "Central Library Collaborative Study",
    category: "Campus & Library",
    src: "/images/campus/campus-hall.jpg",
    caption: "Students collaborating in the ARTA Central Library reading and reference hall.",
  },
  {
    id: "g-library-hall",
    title: "Central Library Main Reading Hall",
    category: "Campus & Library",
    src: "/images/facilities/library-2.jpg",
    caption: "531 sq.m. reading hall housing 24,404 volumes and 150 seating capacity.",
  },
  {
    id: "g-techvisista-expo",
    title: "Tech Visista Student Project Expo",
    category: "Tech Fest & Labs",
    src: "/images/events/techfest-1.jpg",
    caption: "Founder Sri. M. Srinivasa Rao Garu reviewing student engineering prototypes.",
  },
  {
    id: "g-sankalp-presentation",
    title: "SANKALP 2K26 Paper Presentation",
    category: "Tech Fest & Labs",
    src: "/images/events/sankalp-1.jpg",
    caption: "Students presenting technical papers during SANKALP 2K26 National Tech Fest.",
  },
  {
    id: "g-infosys-visit",
    title: "Infosys Industrial Exposure Visit",
    category: "Industrial Visits",
    src: "/images/events/infosys-visit.jpg",
    caption: "ARTA students and faculty mentors during the Infosys campus visit.",
  },
  {
    id: "g-bsnl-visit",
    title: "BSNL Vizianagaram Technical Visit",
    category: "Industrial Visits",
    src: "/images/events/bsnl-cse-visit.jpg",
    caption: "CSE & first-year students visiting BSNL Telecom Training & Exchange Center.",
  },
  {
    id: "g-transport-fleet",
    title: "Institutional 12-Bus Transport Fleet",
    category: "Sports & Facilities",
    src: "/images/facilities/transport-1.jpg",
    caption: "ARTA bus fleet serving Visakhapatnam, Vizianagaram, and Srikakulam routes.",
  },
  {
    id: "g-cricket-ground",
    title: "Campus Cricket Stadium",
    category: "Sports & Facilities",
    src: "/images/facilities/sports-1.jpg",
    caption: "Inter-departmental cricket match on the ARTA campus cricket ground.",
  },
  {
    id: "g-gym",
    title: "Hostel Campus Gymnasium",
    category: "Sports & Facilities",
    src: "/images/facilities/gym-1.jpg",
    caption: "Fitness facility inside the hostel campus at Basavapalem.",
  },
  {
    id: "g-canteen",
    title: "Campus Canteen & Dining",
    category: "Sports & Facilities",
    src: "/images/facilities/canteen-2.jpg",
    caption: "Clean, affordable campus cafeteria serving meals and refreshments.",
  },
  {
    id: "g-republic-day",
    title: "Republic Day Campus Celebration",
    category: "Events & Celebrations",
    src: "/images/events/republic.jpg",
    caption: "Faculty and staff gathered in front of the main academic block for Republic Day.",
  },
  {
    id: "g-womens-day",
    title: "International Women's Day Celebration",
    category: "Events & Celebrations",
    src: "/images/events/womens-day.jpg",
    caption: "Celebrating women faculty and student leaders on International Women's Day.",
  },
];
