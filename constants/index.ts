import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const PROFILE = {
  name: "Yashit Arora",
  portfolio: "https://yashitarora.github.io/",
  github: "https://github.com/yashitarora",
  linkedin: "https://www.linkedin.com/in/yashit-arora/",
  email: "mailto:arorayashit22@gmail.com",
  resume: "/Yashit_Arora_Resume.pdf",
  sourceCode: "https://github.com/yashitarora/yashitarora.github.io",
} as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Projects", link: "#projects" },
] as const;

export const SOCIALS = [
  { name: "GitHub", icon: RxGithubLogo, link: PROFILE.github },
  { name: "LinkedIn", icon: RxLinkedinLogo, link: PROFILE.linkedin },
] as const;

export const SKILL_ROWS = [
  [{name:"HTML",image:"html.png"}, {name:"CSS",image:"css.png"}, {name:"JavaScript",image:"js.png"}, {name:"React",image:"react.png"}, {name:"Next.js",image:"next.png"}, {name:"Tailwind CSS",image:"tailwind.png"}],
  [{name:"Python",abbreviation:"Py"}, {name:"Java",abbreviation:"Jv"}, {name:"Spring Boot",abbreviation:"SB"}, {name:"scikit-learn",abbreviation:"ML"}],
  [{name:"Node.js",image:"node.png"}, {name:"Express",image:"express.png"}, {name:"PostgreSQL",image:"postgresql.png"}, {name:"MongoDB",image:"mongodb.png"}, {name:"Docker",image:"docker.png"}],
  [{name:"TypeScript",image:"ts.png"}, {name:"Three.js",abbreviation:"3D"}, {name:"Framer Motion",image:"framer.png"}],
];

export type PortfolioProject = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: string;
  stack: string;
  link?: string;
  verification?: {
    result: string;
    description: string;
    report: string;
    badge?: string;
    additionalCheck?: { label: string; href: string };
  };
  website?: string;
};

export const PROJECTS: readonly PortfolioProject[] = [
  {
    title: "MeterIQ",
    category: "Full-stack analytics · Team project",
    description: "I fixed forecast leakage and built customer billing APIs for our team’s platform. I compared four methods on 363,562 historical intervals across 81 meters. The last reading had the lowest MAE (1.829 Wh). Ridge regression had the lowest RMSE (5.516 Wh).",
    verification: {
      result: "120 tests passed",
      report: "https://github.com/aarushi2006/MeterIQ/actions/runs/49016513945",
      description: "84 ML tests, 24 backend tests and 12 desktop and mobile browser tests.",
      additionalCheck: {
        label: "Historical comparison",
        href: "https://github.com/aarushi2006/MeterIQ/blob/master/FORECAST_PREVIEW.md",
      },
    },
    stack: "React · Express · MongoDB · FastAPI",
    image: "/projects/meteriq.png",
    imageAlt: "Illustration of smart-meter usage bars",
    link: "https://github.com/aarushi2006/MeterIQ",
    website: "https://meter-iq.vercel.app/",
  },
  {
    title: "MedLens",
    category: "Applied ML · Research collaboration",
    description: "Contributed to model training and evaluation for a research prototype studying kidney injury and related outcomes. Our team evaluated seven independent logistic regression models across three separate cohorts.",
    stack: "Python · scikit-learn · Streamlit",
    image: "/projects/medlens.png",
    imageAlt: "Illustration of three independent research cohorts",
    link: "https://github.com/aarushi2006/MedLens",
  },
  {
    title: "CampusFind",
    category: "Full-stack software · Independent project",
    description: "Built a campus lost-and-found app with photo reports, explainable matching, and claim tracking. Added a workflow for staff to review claims and record item handovers.",
    stack: "Java · Spring Boot · PostgreSQL",
    image: "/projects/campusfind.png",
    imageAlt: "Illustration of a report, match, and claim workflow",
    verification: {
      result: "All 93 tests passed",
      report: "https://github.com/yashitarora/campusfind-showcase/actions/runs/47502267224",
      badge: "https://github.com/yashitarora/campusfind-showcase/actions/workflows/ci.yml/badge.svg?branch=main",
      description: "A PostgreSQL 16 integration test confirms that when two staff members approve competing claims for the same item at once, exactly one approval succeeds.",
      additionalCheck: {
        label: "View the passing PostgreSQL check",
        href: "https://github.com/yashitarora/campusfind-showcase/actions/runs/47502267224/job/145618712041",
      },
    },
    website: "https://yashitarora.github.io/campusfind-showcase/",
    link: "https://github.com/yashitarora/campusfind-showcase",
  },
  {
    title: "CompliScan",
    category: "Computer vision · SIH team project",
    description: "Our team built CompliScan for Smart India Hackathon. It reads product labels, extracts the maximum retail price and net quantity, and highlights the original text so inspectors can review flagged fields.",
    stack: "PaddleOCR · Computer vision · Rule-based validation",
    image: "/projects/compliscan.png",
    imageAlt: "Illustration of a scanner reading a package label",
    link: "https://github.com/sawaransh/CompliScan",
  },
];
