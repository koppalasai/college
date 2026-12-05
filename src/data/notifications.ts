export type NotificationCategory =
  | "Examination"
  | "Timetable"
  | "PC & CMM"
  | "Academic Calendar"
  | "Circular & Event";

export interface OfficialNotification {
  id: string;
  date: string;
  title: string;
  category: NotificationCategory;
  regulation?: string;
  url: string;
  isExternalPdf: boolean;
  isUrgent?: boolean;
}

export const OFFICIAL_NOTIFICATIONS: OfficialNotification[] = [
  {
    id: "pc-cmm-nov-2026",
    date: "20 Nov 2026",
    title: "PC & CMM Status (B.Tech & MBA Available at College)",
    category: "PC & CMM",
    url: "https://arta.ac.in/assets/pdf/PC-CMM-STATUS-20-11-2026.pdf",
    isExternalPdf: true,
    isUrgent: true,
  },
  {
    id: "3-2-r23-tt-nov-2026",
    date: "31 Oct 2026",
    title: "3-2 B.Tech (R23) Supplementary Time Table — November 2026",
    category: "Timetable",
    regulation: "R23",
    url: "https://arta.ac.in/assets/pdf/oct_31_2026/3-2_R23_SUPPLIMENTARY_TIMETABLE_NOVEMBER_2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "3-2-r20-tt-nov-2026",
    date: "31 Oct 2026",
    title: "3-2 B.Tech (R20) Supplementary Time Table — November 2026",
    category: "Timetable",
    regulation: "R20",
    url: "https://arta.ac.in/assets/pdf/oct_31_2026/3-2_R20_SUPPLIMENTARY_TIMETABLE_NOVEMBER_2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "3-1-r23-tt-nov-2026",
    date: "31 Oct 2026",
    title: "3-1 B.Tech (R23) Supplementary Time Table — November 2026",
    category: "Timetable",
    regulation: "R23",
    url: "https://arta.ac.in/assets/pdf/oct_31_2026/3-1_R23_SUPPLIMENTARY_TIMETABLE_NOVEMBER_2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "2-2-r23-tt-nov-2026",
    date: "31 Oct 2026",
    title: "2-2 B.Tech (R23) Supplementary Time Table — November 2026",
    category: "Timetable",
    regulation: "R23",
    url: "https://arta.ac.in/assets/pdf/oct_31_2026/2-2_R23_SUPPLIMENTARY_TIMETABLE_NOVEMBER_2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "2-1-r23-tt-nov-2026",
    date: "31 Oct 2026",
    title: "2-1 B.Tech (R23) Supplementary Time Table — November 2026",
    category: "Timetable",
    regulation: "R23",
    url: "https://arta.ac.in/assets/pdf/oct_31_2026/2-1_R23_SUPPLIMENTARY_TIMETABLE_NOVEMBER_2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "4-2-supply-nov-2026",
    date: "08 Oct 2026",
    title: "Notification for IV B.Tech II Sem Supplementary Exams — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/4-2-BTECH-NOTIFICATION-IV-BTECH-II-SEM-SUPPLY-EXAMS-NOVEMBER-2026.pdf",
    isExternalPdf: true,
    isUrgent: true,
  },
  {
    id: "4-1-reg-sup-nov-2026",
    date: "08 Oct 2026",
    title: "Notification for IV B.Tech I Sem Regular & Supplementary Exams — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/4-1-BTECH-NOTIFICATION-IV-BTECH-I-SEM-REG-AND-SUPPLY-EXAMS-NOVEMBER-2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "3-2-supply-nov-2026",
    date: "08 Oct 2026",
    title: "3-2 B.Tech Supplementary Exam Notification — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/3-2-B-Tech-Supply-Notification-Nov-2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "3-1-reg-sup-nov-2026",
    date: "08 Oct 2026",
    title: "3-1 B.Tech Regular & Supplementary Exam Notification — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/3-1-B-Tech-Reg_Supply-Notification-Nov-2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "2-2-supply-nov-2026",
    date: "08 Oct 2026",
    title: "2-2 B.Tech Supplementary Exam Notification — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/2-2-B-Tech-Supply-Notification-Nov-2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "2-1-reg-sup-nov-2026",
    date: "08 Oct 2026",
    title: "2-1 B.Tech Regular & Supplementary Exam Notification — November 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/2-1-B-Tech-Reg_Supply-Notification-Nov-2026.pdf",
    isExternalPdf: true,
  },
  {
    id: "1-2-june-2026",
    date: "05 Mar 2026",
    title: "Notification for I B.Tech II Sem Regular & Supplementary Exams — June 2026",
    category: "Examination",
    url: "https://arta.ac.in/assets/pdf/NOTIFICATION%20FOR%20I%20B%20TECH%20II%20SEM%20REG%20%26%20SUPPLY%20EXAMS%20JUNE%202026.pdf",
    isExternalPdf: true,
  },
  {
    id: "sankalp-2k26-circular",
    date: "10 Feb 2026",
    title: "SANKALP 2K26 — Two-Day National Level Technical Fest Circular",
    category: "Circular & Event",
    url: "https://arta.ac.in/techfest/",
    isExternalPdf: false,
  },
  {
    id: "pc-cmm-oct-2026",
    date: "06 Oct 2026",
    title: "PC & CMM Status List — 06 October 2026",
    category: "PC & CMM",
    url: "https://arta.ac.in/assets/images/PC-CMM-STATUS-06-10-2026.pdf",
    isExternalPdf: true,
  },
];

export const ACADEMIC_CALENDARS = [
  {
    year: "2025–2026",
    items: [
      {
        label: "II Year MBA Academic Calendar (2025–26)",
        url: "https://arta.ac.in/assets/pdf/ppdf/II%20year%20MBA%20Academic%20Calendar%20for%20the%20Academic%20Year%202025-26.pdf",
      },
      {
        label: "II Year B.Tech Revised Academic Calendar (2025–26)",
        url: "https://arta.ac.in/assets/pdf/ppdf/II%20Year%20B.Tech%20Revised%20Academic%20calendar%20for%20the%20Academic%20Year%202025-26.pdf",
      },
      {
        label: "II Year B.Tech Academic Calendar (2025–26)",
        url: "https://arta.ac.in/assets/pdf/ppdf/Academic%20Calendar%20for%20II%20year%20B.%20Tech%20AY-2025-26.pdf",
      },
    ],
  },
  {
    year: "2024–2025",
    items: [
      {
        label: "1st B.Tech Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/1st%20B.Tech%20Academi%20Calendar%202024-25.pdf",
      },
      {
        label: "2nd B.Tech Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/2nd%20B.Tech%20Academi%20Calendar%202024-25.pdf",
      },
      {
        label: "3rd B.Tech Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/3rd%20B.Tech%20Academi%20Calendar%202024-25.pdf",
      },
      {
        label: "4th B.Tech Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/4th%20B.Tech%20Academi%20Calendar%202024-25.pdf",
      },
      {
        label: "I MBA Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/I%20MBA%20Academi%20Calendar%202024-25.pdf",
      },
      {
        label: "II MBA Academic Calendar (2024–25)",
        url: "https://arta.ac.in/assets/pdf/ppdf/II%20MBA%20Academi%20Calendar%202024-25.pdf",
      },
    ],
  },
];
