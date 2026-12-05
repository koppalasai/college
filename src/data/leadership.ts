export interface LeadershipProfile {
  id: string;
  role: string;
  name: string;
  designation: string;
  image?: string;
  contact?: string;
  summary: string;
  quote?: string;
}

export interface GoverningBodyMember {
  sno: number;
  nameAndDesignation: string;
  role: string;
}

export const ABOUT_INSTITUTION = {
  intro:
    "Avanthi's Research & Technological Academy (ARTA), Vizianagaram is sponsored by the Avanthi Educational Society (Reg. 392/1991) and established in 2008. Located on an AICTE-recorded 11.24-acre campus in Basavapalem Village, Bhogapuram Mandal, Vizianagaram, ARTA brings engineering, technology, and management education to North Coastal Andhra Pradesh.",
  landAreaNote:
    "Official Mandatory Disclosure (ARTB Mandatory Disclosure.pdf) records campus land area as 11.24 Acres and sports facilities across 6.5 acres. (Note: promotional text on arta.ac.in also mentions '100 acres', which awaits documentary reconciliation.)",
  societyHistory:
    "Founded in 1991, the Avanthi Educational Society operates a group of educational institutions across Engineering & Technology, Science, Commerce, IT, and Management.",
  vision:
    "To be a symbol of excellence in engineering and value-based education by nurturing future ready engineers who drive innovation, foster ethical practices, and contribute to the sustainable socio-economic development of the nation.",
  mission: [
    "Providing technical education in rural areas through modern training and cutting-edge technologies.",
    "To encourage connectivity between technology and employability.",
    "Work to inculcate moral and ethical values amongst the students to make them responsible citizens and good human beings.",
  ],
  qualityPolicy:
    "Avanthi's Research and Technological Academy emphasizes ethical ideals to impart advanced training by creating the best possible infrastructure and engaging, activity-oriented teaching. It uses updated information and communication technology to promote a critical approach among students and aims for an effective, responsive administration in all aspects.",
  salientFeatures: [
    "11.24-acre owned campus at Basavapalem, Bhogapuram (Mandatory Disclosure) with 6.5-acre outdoor sports complex",
    "Approved by AICTE (ID: 1-4814144), recognised by Govt. of AP, and permanently/provisionally affiliated to JNTU-GV",
    "Career Guidance & Entrepreneurship Development Cell (EDC)",
    "Verified department-wise faculty across 6 UG & PG engineering and management departments",
    "Well-equipped department laboratories, workshops (WS1 & WS2), and 24-hour campus internet",
    "Central Library automated with SOUL 3.0, 24,404 total volumes (17,725 print + 6,679 DELNET), 2,921 e-journals & 829 NPTEL videos",
    "Separate secure hostels for boys and girls with reading rooms and 24×7 power backup",
    "12-bus institutional transport fleet across Visakhapatnam, Vizianagaram & Srikakulam (arta.ac.in/transport)",
    "Sports grounds across 6.5 acres (Cricket, Football, Hockey, Volleyball, Kho-Kho, Kabaddi) & 12-station multi-gym",
    "Active NSS wing, technical fests (SANKALP / Tech Visista), seminars & industrial visits",
  ],
};

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: "founder",
    role: "Founder",
    name: "Sri. M. Srinivasa Rao Garu",
    designation:
      "Founder, Avanthi Educational Society | Former Minister of Tourism, Culture & Youth Advancement, Govt. of AP & MLA, Bheemili",
    image: "/images/leadership/founder.jpg",
    contact: "+91 98495 55252",
    summary:
      "Architect of the Avanthi Educational Society (Est. 1991), guiding more than 13 institutions and 16,000+ students across Andhra Pradesh and Telangana.",
    quote:
      "In today's information age, a complete revision of current education policies and principles is required if organizations are to continue to thrive — especially as technology is moving at an ever-increasing pace. The future of any country lies in its ability to use resources to build a strong technological base.",
  },
  {
    id: "president",
    role: "President",
    name: "Smt. M. Gnaneshwari Garu",
    designation: "President & Chairperson, Avanthi Educational Society",
    image: "/images/leadership/president.jpg",
    summary:
      "Champions value-based, wholesome quality education across scientific, professional, industrial, and technical streams.",
    quote:
      "Nurture your mind with great thoughts, for you will never go any higher than you think. Avanthi Group of Institutions provides ample opportunities along with value-based, wholesome quality education to every student.",
  },
  {
    id: "general-secretary",
    role: "General Secretary",
    name: "Dr. M. Priyanka Garu",
    designation: "General Secretary, Avanthi Group of Institutions",
    image: "/images/leadership/secretary.jpg",
    summary:
      "Drives pedagogic innovation, academic governance, and modern infrastructure across the Avanthi Group.",
    quote:
      "Knowledge innovation and information processing are the key elements of the new competitive global structure. Since inception, the institute has focused on excellent academic delivery and infrastructure.",
  },
  {
    id: "managing-director",
    role: "Managing Director",
    name: "Sri. I. Sravan Kumar Garu",
    designation: "Treasurer & Managing Director, Avanthi Group of Institutions",
    image: "/images/leadership/md.jpg",
    summary:
      "Strengthens the bridge between urban technological standards and rural student empowerment.",
    quote:
      "Avanthi's Research & Technological Academy is unique in providing quality education capable of articulating both urban and rural ethos, preparing empowered individuals and entrepreneurs.",
  },
  {
    id: "vice-president",
    role: "Vice President",
    name: "Sri. M.V.S.S. Nandish Garu",
    designation: "Vice President, Avanthi Group of Institutions",
    summary:
      "Focuses on holistic student development, leadership skills, and experiential learning beyond textbooks.",
    quote:
      "Our aim is to teach students to learn, not just study. You are the nation-builders, the movers of technology, and the agents of change.",
  },
];

export const PRINCIPAL_PROFILE = {
  name: "Dr. A. Balaji Srinivasa Rao",
  title: "Principal, Avanthi's Research & Technological Academy",
  image: "/images/leadership/principal.jpg",
  qualifications:
    "B.Tech (Mechanical Engineering, Nagarjuna University), M.E. (Production Engineering, Osmania University), Ph.D. (Robotics, Osmania University)",
  experience: "Over 30 years of academic and administrative experience across engineering colleges and universities.",
  highlights: [
    "Recipient of Best Teacher Award (2010) and Best Researcher Award (2018) from JNTUK, Kakinada",
    "Awarded the N.K. Iyengar Gold Medal (2006) by the Institution of Engineers (India)",
    "Published 13+ international and 8+ national refereed journal papers",
    "Supervised 3 awarded Ph.D. scholars at JNTUK Kakinada with 3 additional scholars in progress",
    "Secured over ₹23 lakhs in AICTE grants for Faculty Development Programs and EDC establishment",
  ],
  message: [
    "It gives me immense pleasure to welcome you to Avanthi's Research & Technological Academy in Basavapalem, Bhogapuram, Vizianagaram, equipped with department laboratories, skill labs, Central Library, and 6.5-acre outdoor sports facilities.",
    "At ARTA, the JNTU-GV curriculum is enriched with value-added and industry-certified programs to build corporate-ready engineers and socially responsible citizens. Our dedicated faculty mentor students across technical skills, communication, group discussions, and research innovation.",
  ],
  note: "ARTB Mandatory Disclosure (Page 1–2) & Governing Body archive list Dr. Potnuru Govinda Rao (M.E., Ph.D.) as Principal, while arta.ac.in/principal profiles Dr. A. Balaji Srinivasa Rao and 2025–26 committee tables reference Dr. D. Mohan Reddy; institutional confirmation is noted for unified archive alignment.",
};

export const GOVERNING_BODY: GoverningBodyMember[] = [
  { sno: 1, nameAndDesignation: "Smt. M. Gnaneshwari — President, Avanthi Educational Society", role: "Chairperson" },
  { sno: 2, nameAndDesignation: "Mr. M.V.S.S. Nandish — Vice President, Avanthi Educational Society", role: "Member" },
  { sno: 3, nameAndDesignation: "Mr. N. Sai Ram — Secretary, Avanthi Educational Society", role: "Member" },
  { sno: 4, nameAndDesignation: "Dr. M. Priyanka — General Secretary, Avanthi Educational Society", role: "Member" },
  { sno: 5, nameAndDesignation: "Mr. I. Sravan Kumar — Treasurer & MD, Avanthi Educational Society", role: "Member" },
  { sno: 6, nameAndDesignation: "Dr. A. Balaji Srinivasa Rao — Principal, ARTA", role: "Member" },
  { sno: 7, nameAndDesignation: "Dr. P. Aruna Kumari — Asst. Professor CSE & HOD, JNTU-GV (University Representative)", role: "Member" },
  { sno: 8, nameAndDesignation: "Mr. K. Bhaskara Rao — Vice-Principal, ARTA", role: "Member" },
  { sno: 9, nameAndDesignation: "Smt. S. Madhu Bindu — Asst. Professor & HOD, ECE", role: "Member" },
  { sno: 10, nameAndDesignation: "Mr. A. Vasudeva Rao — Asst. Professor & HOD, CSE", role: "Member" },
];
