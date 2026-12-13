import { EducationItem, ExperienceItem } from "@/types/content";

export const experience: ExperienceItem[] = [
  {
    id: "pasc",
    title: "Student Member",
    organization: "PICT ACM Student Chapter",
    dateRange: "Sep 2025 – Present",
    description:
      "Active member, regularly taking part in SIG sessions, workshops and technical initiatives with the college's developer community.",
  },
  {
    id: "tedxpict",
    title: "Student Member",
    organization: "TEDxPICT",
    dateRange: "Jul 2026 – Present",
    description:
      "Selected after interview. Working with the Operations, Curation and Content teams to support planning and execution of TEDxPICT events.",
  },
];

export const education: EducationItem = {
  institution: "Pune Institute of Computer Technology",
  degree: "B.Tech, Computer Engineering",
  dateRange: "2025–2029",
  score: "CGPA 9.85/10",
};
