export interface ProgramCourse {
  sno: number;
  name: string;
  level: "UG" | "PG";
  degree: string;
  yearIntroduced: number;
  intake: number;
  feeCategoryA: number;
  departmentSlug?: string;
}

export interface FacultyMember {
  sno: number;
  name: string;
  designation: string;
  department: string;
}

export interface AcademicTopper {
  sno: number;
  rollNumber: string;
  name: string;
  cgpa: string;
  branch?: string;
}

export interface DepartmentData {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  level: "UG" | "PG" | "UG & PG" | "Foundation";
  established?: string;
  intakeLabel: string;
  heroImage: string;
  overview: string;
  highlights: string[];
  vision: string;
  mission: string[];
  peos: string[];
  psos: string[];
  academicActivities: string[];
  toppers2023_24?: AcademicTopper[];
  facultyKey: string;
  hodName?: string;
  officialUrl: string;
}

export const PROGRAMS_LIST: ProgramCourse[] = [
  {
    sno: 1,
    name: "B.Tech in Computer Science and Engineering",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2008,
    intake: 180,
    feeCategoryA: 43000,
    departmentSlug: "cse",
  },
  {
    sno: 2,
    name: "B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2020,
    intake: 120,
    feeCategoryA: 43000,
    departmentSlug: "cse-aiml",
  },
  {
    sno: 3,
    name: "B.Tech in Computer Science & Engineering (Cyber Security)",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2020,
    intake: 60,
    feeCategoryA: 43000,
    departmentSlug: "cse-cyber-security",
  },
  {
    sno: 4,
    name: "B.Tech in Computer Science & Engineering (Data Science)",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2020,
    intake: 60,
    feeCategoryA: 43000,
    departmentSlug: "cse",
  },
  {
    sno: 5,
    name: "B.Tech in Electronics & Communication Engineering",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2008,
    intake: 120,
    feeCategoryA: 43000,
    departmentSlug: "ece",
  },
  {
    sno: 6,
    name: "B.Tech in Electrical & Electronics Engineering",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2008,
    intake: 60,
    feeCategoryA: 43000,
    departmentSlug: "eee",
  },
  {
    sno: 7,
    name: "B.Tech in Mechanical Engineering",
    level: "UG",
    degree: "B.Tech",
    yearIntroduced: 2009,
    intake: 60,
    feeCategoryA: 43000,
    departmentSlug: "mech",
  },
  {
    sno: 8,
    name: "Master of Business Administration (MBA)",
    level: "PG",
    degree: "MBA",
    yearIntroduced: 2009,
    intake: 120,
    feeCategoryA: 35000,
    departmentSlug: "mba",
  },
  {
    sno: 9,
    name: "M.Tech in Power Systems / Power Electronics",
    level: "PG",
    degree: "M.Tech",
    yearIntroduced: 2012,
    intake: 18,
    feeCategoryA: 50000,
    departmentSlug: "eee",
  },
  {
    sno: 10,
    name: "M.Tech in CAD/CAM",
    level: "PG",
    degree: "M.Tech",
    yearIntroduced: 2012,
    intake: 18,
    feeCategoryA: 50000,
    departmentSlug: "mech",
  },
];

export const DEPARTMENTS: DepartmentData[] = [
  {
    slug: "cse",
    code: "CSE",
    name: "Computer Science & Engineering",
    shortName: "Computer Science & Engg.",
    level: "UG",
    established: "2008",
    intakeLabel: "180 Seats (B.Tech CSE) + 60 Seats (CSE – Data Science)",
    heroImage: "/images/departments/csc-workshop.jpg",
    overview:
      "Established in 2008, the Department of Computer Science & Engineering offers modern computing laboratories, high-speed internet and wireless connectivity, and industry-oriented training aligned with JNTU-GV curricula. Students master core foundations including Data Structures, Algorithms, Operating Systems, Databases, Computer Networks, Cloud Computing, and Full-Stack Development.",
    highlights: [
      "Core CS curriculum from Programming & Algorithms to Cloud Computing and IoT",
      "Hands-on technical workshops in AWS, DevOps, React/Node.js & Full-Stack Development",
      "Active industry-institute collaboration, internships, and Infosys / BSNL industrial visits",
      "Dedicated Career Readiness & Campus Recruitment Training from Year 1",
    ],
    vision:
      "Create top-notch computer engineers who are knowledgeable about the newest tools and technologies.",
    mission: [
      "Enhancing Programming Skills: Deliver qualitative technicality in both theoretical and pragmatic approaches.",
      "Promoting Career Growth: Encourage students to pursue higher education, entrepreneurship, and employability.",
      "Fostering Innovation & Leadership: Augment innovativeness, multidisciplinary skills, leadership attributes, work ethics, and industry preparedness.",
    ],
    peos: [
      "Strong Foundation in Computer Science & Engineering, Mathematics, and Science principles.",
      "Technological Advancements in programming, databases, compiler design, and network security.",
      "Career Readiness for employment, entrepreneurship, or higher education with ethical leadership.",
      "Interpersonal & Social Responsibility through teamwork and effective communication.",
    ],
    psos: [
      "Develop problem-solving skills through programming techniques and methodologies.",
      "Enhance professional, social, ethical, communication, and entrepreneurial skills.",
    ],
    academicActivities: [
      "AWS Cloud Computing Workshop",
      "5-Day Full-Stack Development Workshop",
      "One-Week DevOps Intensive Program",
      "Mobile App Development & Salesforce Workshops",
    ],
    toppers2023_24: [
      { sno: 1, rollNumber: "20HQ1A0525", name: "Palli Usha", cgpa: "7.92", branch: "CSE" },
      { sno: 2, rollNumber: "20HQ1A0536", name: "Vanapalli Haritha", cgpa: "7.84", branch: "CSE" },
    ],
    facultyKey: "CSE",
    hodName: "Mrs. B. Sailaja / Mr. A. Vasudeva Rao (per committee rosters)",
    officialUrl: "https://arta.ac.in/csee",
  },
  {
    slug: "cse-aiml",
    code: "CSM",
    name: "CSE – Artificial Intelligence & Machine Learning",
    shortName: "CSE (AI & ML)",
    level: "UG",
    established: "2020",
    intakeLabel: "120 Seats (B.Tech CSM)",
    heroImage: "/images/departments/csm-hackathon.jpg",
    overview:
      "Introduced in 2020 with an annual intake of 120 students, the B.Tech CSE (AI & ML) program combines strong computer science fundamentals with applied machine learning, deep learning, prompt engineering, and intelligent systems development.",
    highlights: [
      "Foundational & applied AI, Machine Learning, Deep Learning, and Data Science",
      "Final-year student participation in GenAI Hackathons at JNTU-GV",
      "Hands-on workshops on Prompt Engineering, Python, AWS & Full-Stack systems",
      "Industry MoU linkages with HMI Engineering Services & Datapro for AI/ML training",
    ],
    vision:
      "To create top-notch computer engineers who are well-versed with the latest tools and technologies, equipped to excel in the ever-evolving field of computing.",
    mission: [
      "Enhancing Programming Skills: Delivering quality education with a blend of theoretical knowledge and practical applications.",
      "Promoting Career Growth: Encouraging students to pursue higher education, entrepreneurship, and industry employability.",
      "Fostering Innovation & Leadership: Developing creativity, multidisciplinary skills, work ethics, and industry preparedness.",
    ],
    peos: [
      "Strong Foundation in CS, AI principles, and applied Mathematics.",
      "Expertise in emerging AI/ML workflows, data engineering, and intelligent automation.",
      "Career readiness across product engineering, research, and entrepreneurship.",
      "Teamwork, communication, and ethical societal responsibility.",
    ],
    psos: [
      "Utilize foundational AI knowledge to build intelligent systems using computational principles and techniques.",
      "Develop AI-based solutions to address societal issues and challenges.",
    ],
    academicActivities: [
      "GenAI Hackathon Participation (JNTU-GV)",
      "Workshop on Prompt Engineering & Ethical Hacking",
      "Node.js, React.js & Salesforce 1-Week Workshop",
    ],
    toppers2023_24: [
      { sno: 1, rollNumber: "20HQ1A4201", name: "Akkena Tharun Kumar", cgpa: "7.76", branch: "CSM" },
      { sno: 2, rollNumber: "20HQ1A4212", name: "Karakavalasa Abhiram", cgpa: "7.67", branch: "CSM" },
    ],
    facultyKey: "CSE",
    officialUrl: "https://arta.ac.in/csmdept",
  },
  {
    slug: "cse-cyber-security",
    code: "CSC",
    name: "CSE – Cyber Security",
    shortName: "CSE (Cyber Security)",
    level: "UG",
    established: "2020",
    intakeLabel: "60 Seats (B.Tech CSC)",
    heroImage: "/images/departments/cse-lab.jpg",
    overview:
      "Established in 2020 with a sanctioned intake of 60 seats, the CSE (Cyber Security) specialization prepares engineers to safeguard digital infrastructure, analyze network vulnerabilities, and design secure enterprise software and blockchain-ready architectures.",
    highlights: [
      "Dedicated focus on network security, ethical hacking, cryptography & blockchain",
      "Access to Bharat Blockchain Network (BBN) via institutional MoU with IDS",
      "Strong placement track in Infosys, HCL, Tech Mahindra, ACN Healthcare & Track3D.ai",
      "Practical workshops in Ethical Hacking, DevOps & Full-Stack Engineering",
    ],
    vision:
      "Create top-notch computer engineers who are knowledgeable about the newest tools and technologies in computing and cybersecurity.",
    mission: [
      "Deliver qualitative technical instruction combining theory and pragmatic security engineering.",
      "Encourage higher education, entrepreneurship, and strong industry employability.",
      "Cultivate ethical responsibility, multidisciplinary teamwork, and industry readiness.",
    ],
    peos: [
      "Solid base in Computer Science, Mathematics, and network security engineering.",
      "Proficiency in modern security tooling, compilers, databases, and cyber defense.",
      "Career readiness for cybersecurity roles, entrepreneurship, and advanced studies.",
      "Ethical leadership and social responsibility in protecting digital ecosystems.",
    ],
    psos: [
      "Develop security measures to protect data and infrastructure from cyber threats.",
      "Apply technical, communication, and entrepreneurial skills in cyber security engineering design and services.",
    ],
    academicActivities: [
      "Workshop on Prompt Engineering & Ethical Hacking",
      "Node.js, React.js & Salesforce Technical Training",
      "Infosys & BSNL Industrial Visits",
    ],
    toppers2023_24: [
      { sno: 1, rollNumber: "20HQ1A4605", name: "Nakka Sai", cgpa: "7.45", branch: "CSC" },
    ],
    facultyKey: "CSE",
    officialUrl: "https://arta.ac.in/cscdept",
  },
  {
    slug: "ece",
    code: "ECE",
    name: "Electronics & Communication Engineering",
    shortName: "Electronics & Comm. (ECE)",
    level: "UG",
    established: "2008",
    intakeLabel: "120 Seats (B.Tech ECE)",
    heroImage: "/images/departments/ece-vlsi.jpg",
    overview:
      "The Department of Electronics & Communication Engineering (intake 120) offers well-equipped laboratories, audio-visual classrooms, a student Hobby Centre for R&D prototyping, and hands-on workshops in VLSI Design Verification, Embedded Systems, IoT, and Signal Processing.",
    highlights: [
      "Annual intake of 120 students with 26 verified faculty members",
      "Dedicated Hobby Centre to nurture student prototypes and R&D ideas",
      "Hands-on VLSI Design Verification workshop by Abhyasa Semicon Technologies",
      "Strong core & IT placements including Schneider Electric, TechWave, TCS & Infosys",
    ],
    vision:
      "To excel in the emerging areas of engineering by imparting knowledge and relevant practices to transform students' development through sustainable technology growth.",
    mission: [
      "Provide strong fundamentals and technical skills through effective teaching-learning methodologies.",
      "Enable students to solve complex technological problems and promote multidisciplinary activities.",
      "Improve implementation of theoretical concepts in practical scenarios.",
      "Prepare students for global industry and societal needs by inculcating professional ethics.",
    ],
    peos: [
      "Practice professional ethics with social responsibility across multidisciplinary teams.",
      "Exhibit strong communication skills and lifelong learning.",
      "Adapt rapidly to emerging semiconductor, embedded, and communication technologies.",
    ],
    psos: [
      "Apply fundamental electronics concepts to design systems for signal/image processing, communication, networking, and VLSI.",
      "Innovate real-time industrial and domestic automation solutions using Embedded & IoT tools.",
    ],
    academicActivities: [
      "VLSI Design Verification Workshop (Abhyasa Semicon Technologies)",
      "MK Embedded Solutions MoU & Internships",
      "Intra-Departmental & National Symposiums",
    ],
    toppers2023_24: [
      { sno: 1, rollNumber: "20HQ1A0403", name: "Bheemarasety Ramya", cgpa: "7.81", branch: "ECE" },
      { sno: 2, rollNumber: "20HQ1A0420", name: "Nuneela Sai Sampath Manikanta", cgpa: "7.71", branch: "ECE" },
    ],
    facultyKey: "ECE",
    hodName: "Mrs. S. Madhu Bindu",
    officialUrl: "https://arta.ac.in/ecedept",
  },
  {
    slug: "eee",
    code: "EEE",
    name: "Electrical & Electronics Engineering",
    shortName: "Electrical & Electronics (EEE)",
    level: "UG & PG",
    established: "2008",
    intakeLabel: "60 Seats (B.Tech EEE) + 18 Seats (M.Tech Power Systems / Power Electronics)",
    heroImage: "/images/departments/eee-lab.jpg",
    overview:
      "Offering both B.Tech (intake 60, est. 2008) and M.Tech in Power Systems / Power Electronics (intake 18, est. 2012), the EEE department focuses on power apparatus, sustainable energy technologies, industrial testing, and hands-on field visits.",
    highlights: [
      "UG (60 intake) & PG M.Tech (18 intake) with 14 experienced faculty members",
      "Industrial visits to Jindal Urban Waste Management Plant and core power facilities",
      "Workshops on Present and Future Technologies of Electrical Engineering",
      "Consistent placements in Schneider Electric, Blue Star & Wipro",
    ],
    vision:
      "To be a center of excellence for training in the field of electrical engineering and electronics and to promote innovation and sustainable technologies to strengthen rural communities.",
    mission: [
      "Impart quality education addressing the needs of the present and emerging technological world.",
      "Interact with industry and research organizations for well-rounded learning skills.",
      "Enable graduates to take higher responsibilities in Electrical Engineering.",
      "Produce competent, knowledgeable engineers with confidence and ethical commitment.",
    ],
    peos: [
      "Strong competence in power systems, machines, control systems, and power electronics.",
      "Industry readiness through testing, consultancy, and practical lab exposure.",
      "Commitment to sustainable electrical infrastructure and ethical practice.",
    ],
    psos: [
      "Analyze and design electrical drives, power systems, and renewable energy subsystems.",
      "Apply simulation and hardware instrumentation tools for industrial automation.",
    ],
    academicActivities: [
      "Jindal Urban Waste Management Plant Industrial Visit",
      "One-Day Workshop on Present & Future Technologies of Electrical Engineering",
      "Power Electronics & Simulation Labs",
    ],
    toppers2023_24: [
      { sno: 1, rollNumber: "20HQ1A0203", name: "Ch Surendra Reddy", cgpa: "7.84", branch: "EEE" },
      { sno: 2, rollNumber: "21HQ5A0223", name: "S Vinay Kumar", cgpa: "7.63", branch: "EEE" },
    ],
    facultyKey: "EEE",
    hodName: "Mr. M. Venkatesh",
    officialUrl: "https://arta.ac.in/eeedept",
  },
  {
    slug: "mech",
    code: "MECH",
    name: "Mechanical Engineering",
    shortName: "Mechanical Engineering",
    level: "UG & PG",
    established: "2009",
    intakeLabel: "60 Seats (B.Tech MECH) + 18 Seats (M.Tech CAD/CAM)",
    heroImage: "/images/departments/mech-amtz.jpg",
    overview:
      "Established in 2009 (B.Tech intake 60) and expanded with M.Tech in CAD/CAM in 2012 (intake 18), the Mechanical Engineering department equips students with domain expertise across thermal engineering, manufacturing, robotics, and CAD/CAM modeling.",
    highlights: [
      "UG (60 intake) & PG M.Tech CAD/CAM (18 intake) with 17 faculty members",
      "Core manufacturing & design skill courses including 3D Printing & CAD Modeling via NIELIT/CSC MoU",
      "Industrial visits to AMTZ Visakhapatnam and core manufacturing plants",
      "Strong core placements in TVS Brakes India Pvt. Ltd., Blue Star & Wipro",
    ],
    vision:
      "To produce globally competent Mechanical Engineers with strong fundamentals, sound problem-solving skills with practical exposure and professional ethics to serve industry and societal needs.",
    mission: [
      "Impart high-quality education emphasizing fundamental concepts and practical application.",
      "Inculcate strong mathematical and computing fundamentals for modern design development.",
      "Foster continuous learning, ethical responsibility, and team-oriented engineering.",
    ],
    peos: [
      "Apply technical knowledge in core mechanical and allied disciplines to benefit society.",
      "Strengthen technical competence through self-learning and higher education.",
      "Flourish in leadership and ethical innovation with social responsibility.",
    ],
    psos: [
      "Design, analyze, and manufacture mechanical components using modern CAD/CAM/CAE tools.",
      "Solve thermal, fluid, and production engineering problems sustainably.",
    ],
    academicActivities: [
      "AMTZ Industrial Visit",
      "3D Printing & CAD Modeling Skill Modules",
      "Industrial Robotics Symposium",
    ],
    facultyKey: "MECH",
    hodName: "Mr. S. Appala Naidu",
    officialUrl: "https://arta.ac.in/mechdept",
  },
  {
    slug: "science-humanities",
    code: "BS&H",
    name: "Science & Humanities",
    shortName: "Science & Humanities",
    level: "Foundation",
    established: "2008",
    intakeLabel: "First-Year B.Tech Foundation (All Engineering Branches)",
    heroImage: "/images/campus/campus-hall.jpg",
    overview:
      "The Department of Basic Sciences & Humanities (BS&H) builds the academic bedrock for every incoming first-year B.Tech engineer across Mathematics, Physics, Chemistry, English Communication, and Environmental Studies, supported by 28 dedicated faculty members including Ph.D. professors.",
    highlights: [
      "28 faculty members across Mathematics, Physics, Chemistry & English",
      "Induction cum Orientation Program welcoming incoming B.Tech cohorts",
      "Communication Skills labs, Ethics & Constitutional Awareness programs",
      "Bridge courses and first-year industrial exposure visits (BSNL Vizianagaram)",
    ],
    vision:
      "To cultivate well-rounded individuals with a strong foundation in science and humanities, fostering critical thinking, ethical values, and effective communication for solving modern challenges.",
    mission: [
      "Create a Dynamic Academic Environment integrating scientific principles and humanistic perspectives.",
      "Empower students with strong analytical skills for problem-solving.",
      "Promote ethical awareness and lifelong learning.",
    ],
    peos: [
      "Equip first-year engineering students with analytical rigor in Calculus, Physics & Chemistry.",
      "Develop technical communication, ethics, and collaborative study habits.",
    ],
    psos: [
      "Bridge higher-secondary fundamentals with university engineering problem solving.",
    ],
    academicActivities: [
      "Induction & Orientation Program",
      "First-Year Industrial Visit to BSNL Vizianagaram",
      "National Library Week & Constitution Day Observances",
    ],
    facultyKey: "BS & H",
    hodName: "Dr. Sobhan Gandi / Mrs. B. Radha (per committee rosters)",
    officialUrl: "https://arta.ac.in/science",
  },
  {
    slug: "mba",
    code: "MBA",
    name: "Master of Business Administration",
    shortName: "MBA (Management Studies)",
    level: "PG",
    established: "2009",
    intakeLabel: "120 Seats (2-Year Full-Time MBA)",
    heroImage: "/images/events/en2.jpg",
    overview:
      "Established in 2009 with an intake of 120 students, the Department of Management Studies combines analytical rigor with corporate exposure, leadership labs, live projects, and management fests to shape ethical business leaders and entrepreneurs.",
    highlights: [
      "Sanctioned intake of 120 seats under JNTU-GV regulation & AP ICET admissions",
      "16 dedicated management faculty across Finance, HR, Marketing & Analytics",
      "Industry guest lectures, HR team drives, and Entrepreneurship Development Cell",
      "Dedicated Career Guidance & Placement Training for corporate management roles",
    ],
    vision:
      "To be the best management institute, to create socially responsible leaders, managers, and entrepreneurs for shaping a better future with commitment towards innovation and excellence.",
    mission: [
      "Become a Centre of Excellence for nurturing creativity, encouraging entrepreneurship, and enhancing employability, holistic student development, teaching, and quality research.",
    ],
    peos: [
      "Serve as effective managers of excellence across industry sectors.",
      "Pursue entrepreneurial ventures grounded in ethical and social values.",
    ],
    psos: [
      "Transform management students with business and entrepreneurship knowledge embedded with social commitment.",
      "Develop multidisciplinary critical analysis and decision-making capability.",
    ],
    academicActivities: [
      "Corporate Leadership & Coca-Cola Executive Welcome Session",
      "Entrepreneurship Development Cell (EDC) Activities",
      "HR Recruitment & Management Case Workshops",
    ],
    facultyKey: "MBA",
    hodName: "Mrs. G. Ch. Uma Rani / Mrs. G. Tulasi (per committee rosters)",
    officialUrl: "https://arta.ac.in/mbaa",
  },
];

export const FACULTY_ROSTER: Record<string, FacultyMember[]> = {
  CSE: [
    { sno: 1, name: "Mr. Sagar Pavan Kumar Nelaturu", designation: "Assistant Professor", department: "CSE" },
    { sno: 2, name: "Mr. Murali Krishna Vasantha", designation: "Associate Professor", department: "CSE" },
    { sno: 3, name: "Mr. Addala Vasudeva Rao", designation: "Assistant Professor", department: "CSE" },
    { sno: 4, name: "Mr. Rajendra Gadam", designation: "Assistant Professor", department: "CSE" },
    { sno: 5, name: "Mr. Trinadh Landa", designation: "Assistant Professor", department: "CSE" },
    { sno: 6, name: "Mr. Srinivasu Penumatsa Varma", designation: "Assistant Professor", department: "CSE" },
    { sno: 7, name: "Mrs. Sree Vasantha Madhavi Kantamani", designation: "Assistant Professor", department: "CSE" },
    { sno: 8, name: "Mr. Bhanuji Paluri", designation: "Assistant Professor", department: "CSE" },
    { sno: 9, name: "Mrs. Alekhya Kalla", designation: "Assistant Professor", department: "CSE" },
    { sno: 10, name: "Mr. Praveen Kumar Sabbavarapu", designation: "Assistant Professor", department: "CSE" },
    { sno: 11, name: "Miss Jagadamba Alekhya Pilla", designation: "Assistant Professor", department: "CSE" },
    { sno: 12, name: "Mrs. Lavanya Yedla", designation: "Assistant Professor", department: "CSE" },
    { sno: 13, name: "Mr. Suribabu Addepalli", designation: "Assistant Professor", department: "CSE" },
    { sno: 14, name: "Mr. Guntreddi Sandeep", designation: "Assistant Professor", department: "CSE" },
    { sno: 15, name: "Mr. Munganda Venkata Kesava Kumar", designation: "Assistant Professor", department: "CSE" },
    { sno: 16, name: "Mr. Konduru Sandeep", designation: "Assistant Professor", department: "CSE" },
    { sno: 17, name: "Ms. Mukki Rani", designation: "Assistant Professor", department: "CSE" },
    { sno: 18, name: "Mr. Badugu Kataiah", designation: "Assistant Professor", department: "CSE" },
    { sno: 19, name: "Mrs. Pedesetti Santhoshi", designation: "Assistant Professor", department: "CSE" },
    { sno: 20, name: "Mrs. Lalam Alekhya", designation: "Assistant Professor", department: "CSE" },
    { sno: 21, name: "Mr. K S R Subramanyam Sharma", designation: "Assistant Professor", department: "CSE" },
    { sno: 22, name: "Mrs. Sailaja Boddu", designation: "Assistant Professor", department: "CSE" },
    { sno: 23, name: "Miss Sontyana Anjali", designation: "Assistant Professor", department: "CSE" },
    { sno: 24, name: "Miss Pasupuleti Unnathi Aditya", designation: "Assistant Professor", department: "CSE" },
    { sno: 25, name: "Mr. Allada Dhanunjaya Prasad", designation: "Assistant Professor", department: "CSE" },
    { sno: 26, name: "Mr. Ayyala Somayajula Naga Venkata Sai Manikanth", designation: "Assistant Professor", department: "CSE" },
    { sno: 27, name: "Mrs. Nedunuri V S Krishna Chaitanya", designation: "Assistant Professor", department: "CSE" },
    { sno: 28, name: "Mr. Bhaskara Rao Kasireddi", designation: "Assistant Professor", department: "CSE" },
  ],
  ECE: [
    { sno: 1, name: "Mr. Srinivasa Sankar Kolla", designation: "Assistant Professor", department: "ECE" },
    { sno: 2, name: "Mrs. Madhubindu Pilla", designation: "Assistant Professor", department: "ECE" },
    { sno: 3, name: "Mr. Karuna Ajay Kumar Ganta", designation: "Assistant Professor", department: "ECE" },
    { sno: 4, name: "Mr. Nagaraju Mylapalli", designation: "Assistant Professor", department: "ECE" },
    { sno: 5, name: "Mr. Ramesh Chandra Chokkapu", designation: "Assistant Professor", department: "ECE" },
    { sno: 6, name: "Mr. Dilip Venkata Siva D V S S Jakkuva", designation: "Assistant Professor", department: "ECE" },
    { sno: 7, name: "Mr. Meer Valli Khan Shaik", designation: "Assistant Professor", department: "ECE" },
    { sno: 8, name: "Miss Suneetha Veerelli", designation: "Assistant Professor", department: "ECE" },
    { sno: 9, name: "Mrs. Sindhu Bhargavi Vurukuti", designation: "Assistant Professor", department: "ECE" },
    { sno: 10, name: "Miss Chaitanya Priya Jala", designation: "Assistant Professor", department: "ECE" },
    { sno: 11, name: "Mr. Ravi Sekhar Yanamandra", designation: "Assistant Professor", department: "ECE" },
    { sno: 12, name: "Mr. Mahesh Rayala", designation: "Assistant Professor", department: "ECE" },
    { sno: 13, name: "Mr. Bocha Siva Kumar", designation: "Assistant Professor", department: "ECE" },
    { sno: 14, name: "Mrs. Santhi Rajasri Dandu", designation: "Assistant Professor", department: "ECE" },
    { sno: 15, name: "Miss Bhanu Naseema", designation: "Assistant Professor", department: "ECE" },
    { sno: 16, name: "Mr. Manikantaswamiji Ganesh", designation: "Associate Professor", department: "ECE" },
    { sno: 17, name: "Miss Angelina Livinston Yandi", designation: "Assistant Professor", department: "ECE" },
    { sno: 18, name: "Mr. Appala Suresh Tedlapu", designation: "Assistant Professor", department: "ECE" },
    { sno: 19, name: "Mr. Suresh Kumar Pulla", designation: "Assistant Professor", department: "ECE" },
    { sno: 20, name: "Mr. Jamadagni Thandrangi", designation: "Assistant Professor", department: "ECE" },
    { sno: 21, name: "Mr. Kuracha Naga Venkata Kiran", designation: "Assistant Professor", department: "ECE" },
    { sno: 22, name: "Mrs. Mutyala Sowjanya", designation: "Assistant Professor", department: "ECE" },
    { sno: 23, name: "Mr. Sreekanth Guvvapotula", designation: "Assistant Professor", department: "ECE" },
    { sno: 24, name: "Mr. Boddu Manikanta", designation: "Assistant Professor", department: "ECE" },
    { sno: 25, name: "Mr. Rongala Siva Sankar", designation: "Assistant Professor", department: "ECE" },
    { sno: 26, name: "Mr. Vijaya Bhaskara Rao Ankam", designation: "Assistant Professor", department: "ECE" },
  ],
  EEE: [
    { sno: 1, name: "Mr. Santosh Kumar Laveti", designation: "Assistant Professor", department: "EEE" },
    { sno: 2, name: "Mr. Ravi Chokkapu", designation: "Assistant Professor", department: "EEE" },
    { sno: 3, name: "Mr. Mammula Venkatesh", designation: "Assistant Professor", department: "EEE" },
    { sno: 4, name: "Mrs. Manga Cherakapu", designation: "Assistant Professor", department: "EEE" },
    { sno: 5, name: "Mrs. Ashajyothi Katta", designation: "Assistant Professor", department: "EEE" },
    { sno: 6, name: "Mr. Suri Naidu Meesala", designation: "Assistant Professor", department: "EEE" },
    { sno: 7, name: "Mrs. Jansilakshmi Akhila Kuncham", designation: "Assistant Professor", department: "EEE" },
    { sno: 8, name: "Mr. Venkata Sai Kumar Korada", designation: "Assistant Professor", department: "EEE" },
    { sno: 9, name: "Mr. Guna Mahesh", designation: "Assistant Professor", department: "EEE" },
    { sno: 10, name: "Mr. Sabbavarapu Sivakumar", designation: "Assistant Professor", department: "EEE" },
    { sno: 11, name: "Dr. D Mohan Reddy", designation: "Principal / Director (EEE)", department: "EEE" },
    { sno: 12, name: "Mr. Kinguva Bhaskara Rao", designation: "Assistant Professor", department: "EEE" },
    { sno: 13, name: "Dr. Mallesamdora Hanumantu", designation: "Professor", department: "EEE" },
    { sno: 14, name: "Mr. Manam Surya Rao", designation: "Assistant Professor", department: "EEE" },
  ],
  MECH: [
    { sno: 1, name: "Mrs. Bhavani Ommi", designation: "Assistant Professor", department: "MECH" },
    { sno: 2, name: "Mr. Ramana Gurugubelli", designation: "Assistant Professor", department: "MECH" },
    { sno: 3, name: "Mrs. Kusuma Kumari Dasari", designation: "Assistant Professor", department: "MECH" },
    { sno: 4, name: "Mr. Harish Kumar Rokkam", designation: "Assistant Professor", department: "MECH" },
    { sno: 5, name: "Mr. Dushyanth Vaddi", designation: "Assistant Professor", department: "MECH" },
    { sno: 6, name: "Mr. Prudviraju Guntuboyina", designation: "Assistant Professor", department: "MECH" },
    { sno: 7, name: "Mr. Jagadish Gandi", designation: "Assistant Professor", department: "MECH" },
    { sno: 8, name: "Mr. Veera Harsha Ram Kuppili", designation: "Assistant Professor", department: "MECH" },
    { sno: 9, name: "Mrs. Sridevi Muddamsetty", designation: "Assistant Professor", department: "MECH" },
    { sno: 10, name: "Ms. Pushpa Vindula", designation: "Assistant Professor", department: "MECH" },
    { sno: 11, name: "Mr. Venkatesh Budda", designation: "Assistant Professor", department: "MECH" },
    { sno: 12, name: "Mr. Appala Naidu Sabbana", designation: "Assistant Professor", department: "MECH" },
    { sno: 13, name: "Mr. Manoj Kumar Devatala", designation: "Assistant Professor", department: "MECH" },
    { sno: 14, name: "Mrs. Durga Pavani Mavuduru", designation: "Assistant Professor", department: "MECH" },
    { sno: 15, name: "Mr. Kommoju Srinivasa Rao", designation: "Assistant Professor", department: "MECH" },
    { sno: 16, name: "Mr. Arasada Laxminath", designation: "Assistant Professor", department: "MECH" },
    { sno: 17, name: "Mr. Kataiah Badugu", designation: "Assistant Professor", department: "MECH" },
  ],
  MBA: [
    { sno: 1, name: "Mrs. Chandra Umarani Ganisetti", designation: "Assistant Professor", department: "MBA" },
    { sno: 2, name: "Mr. Yerrayya Endreddi", designation: "Assistant Professor", department: "MBA" },
    { sno: 3, name: "Mr. Narayana Sastry Mandapaka", designation: "Assistant Professor", department: "MBA" },
    { sno: 4, name: "Mr. Naidu Chukka", designation: "Assistant Professor", department: "MBA" },
    { sno: 5, name: "Miss Sai Bhavani Tumpala", designation: "Assistant Professor", department: "MBA" },
    { sno: 6, name: "Mr. Jayanthi Kuna", designation: "Assistant Professor", department: "MBA" },
    { sno: 7, name: "Mr. Sattibabu Botsa", designation: "Assistant Professor", department: "MBA" },
    { sno: 8, name: "Mr. Kalli Uma Mahesh", designation: "Assistant Professor", department: "MBA" },
    { sno: 9, name: "Mr. Bora Ramana Reddy", designation: "Assistant Professor", department: "MBA" },
    { sno: 10, name: "Miss Bhavani Sahu", designation: "Assistant Professor", department: "MBA" },
    { sno: 11, name: "Mrs. Sivakoti Kanaka Prathyusha", designation: "Assistant Professor", department: "MBA" },
    { sno: 12, name: "Mrs. Yeluru Tulasi", designation: "Assistant Professor", department: "MBA" },
    { sno: 13, name: "Miss Pothala Suneetha", designation: "Assistant Professor", department: "MBA" },
    { sno: 14, name: "Mr. Busa Yaswanth", designation: "Assistant Professor", department: "MBA" },
    { sno: 15, name: "Miss Angajala Lavanya", designation: "Assistant Professor", department: "MBA" },
    { sno: 16, name: "Mrs. Sivalakshmi Gollu", designation: "Assistant Professor", department: "MBA" },
  ],
  "BS & H": [
    { sno: 1, name: "Mr. Appanna Batchu", designation: "Assistant Professor", department: "BS & H" },
    { sno: 2, name: "Mr. Sakranadhudu Sesetti", designation: "Assistant Professor", department: "BS & H" },
    { sno: 3, name: "Mr. Jagadeesh Gandi", designation: "Assistant Professor", department: "BS & H" },
    { sno: 4, name: "Mr. Sanyasirao Marisa", designation: "Assistant Professor", department: "BS & H" },
    { sno: 5, name: "Mr. Sreenu Vandana", designation: "Assistant Professor", department: "BS & H" },
    { sno: 6, name: "Mrs. Radha Barla", designation: "Assistant Professor", department: "BS & H" },
    { sno: 7, name: "Mrs. Kumari Bonthu", designation: "Assistant Professor", department: "BS & H" },
    { sno: 8, name: "Dr. Sobhan Gandi", designation: "Associate Professor", department: "BS & H" },
    { sno: 9, name: "Miss Amala Ommi", designation: "Assistant Professor", department: "BS & H" },
    { sno: 10, name: "Mrs. Komali Vegi", designation: "Assistant Professor", department: "BS & H" },
    { sno: 11, name: "Mrs. Gotta Bhavani", designation: "Assistant Professor", department: "BS & H" },
    { sno: 12, name: "Mr. Sivaram Dalai", designation: "Assistant Professor", department: "BS & H" },
    { sno: 13, name: "Dr. Raju Pappala", designation: "Professor", department: "BS & H" },
    { sno: 14, name: "Mrs. Allu Harshitha", designation: "Assistant Professor", department: "BS & H" },
    { sno: 15, name: "Miss Krishna Kumari Cherukuri", designation: "Assistant Professor", department: "BS & H" },
    { sno: 16, name: "Ms. Geetanjali Vadapalli", designation: "Assistant Professor", department: "BS & H" },
    { sno: 17, name: "Ms. Saisiva Kumari Jeernayana", designation: "Assistant Professor", department: "BS & H" },
    { sno: 18, name: "Miss Kuramana Sandhya Rani", designation: "Assistant Professor", department: "BS & H" },
    { sno: 19, name: "Mrs. Karamchand Prameela", designation: "Assistant Professor", department: "BS & H" },
    { sno: 20, name: "Dr. Malla Suri Apparao", designation: "Professor", department: "BS & H" },
    { sno: 21, name: "Dr. Palacharla Ramesh", designation: "Professor", department: "BS & H" },
    { sno: 22, name: "Mrs. Lalitha Kumari Chadalavada", designation: "Assistant Professor", department: "BS & H" },
    { sno: 23, name: "Miss Rachana Macchetti", designation: "Assistant Professor", department: "BS & H" },
    { sno: 24, name: "Mr. Meesala Satyanarayana", designation: "Assistant Professor", department: "BS & H" },
    { sno: 25, name: "Mrs. Digumurthy Saraswathi", designation: "Assistant Professor", department: "BS & H" },
    { sno: 26, name: "Mr. Dinesh Kumar Naidu Saripalli", designation: "Assistant Professor", department: "BS & H" },
    { sno: 27, name: "Mr. Bodasingi Aravindu", designation: "Assistant Professor", department: "BS & H" },
    { sno: 28, name: "Mrs. Potipireddi Sandhya", designation: "Assistant Professor", department: "BS & H" },
  ],
};
