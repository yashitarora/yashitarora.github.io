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
    category: "Forecasting & billing · Team project",
    description: "I built a benchmark using 19.6 million smart meter readings. I compared four methods across three seasonal windows at 3 minutes, 15 minutes, 1 hour and 24 hours ahead.",
    verification: {
      result: "187 tests passed",
      report: "https://github.com/aarushi2006/MeterIQ/actions/runs/49262386310",
      description: "At 24 hours, gradient boosting had 17.8% lower RMSE than the last-reading baseline across 322,203 test intervals. At 3 minutes, the last reading had the lowest MAE.",
      additionalCheck: {
        label: "Forecasting benchmarks",
        href: "https://github.com/aarushi2006/MeterIQ/blob/master/ML_BENCHMARKS.md",
      },
    },
    stack: "Python · scikit-learn · FastAPI · React",
    image: "/projects/meteriq.png",
    imageAlt: "Illustration of smart-meter usage bars",
    link: "https://github.com/aarushi2006/MeterIQ",
    website: "https://meter-iq.vercel.app/",
  },
  {
    title: "MedLens",
    category: "Applied ML · Research collaboration",
    description: "I compared 13 model configurations for predicting acute kidney injury progression within 14 days. To guard against data leakage, I grouped identical profiles and fit preprocessing only on training folds.",
    verification: {
      result: "12 tests passed",
      report: "https://github.com/aarushi2006/MedLens/actions/runs/50744174915",
      description: "On 601 historical test records, refitting logistic regression raised F1 from 0.274 to 0.292. ROC-AUC stayed near 0.616.",
      additionalCheck: {
        label: "Model comparison PR",
        href: "https://github.com/aarushi2006/MedLens/pull/2",
      },
    },
    stack: "Python · scikit-learn · Streamlit",
    image: "/projects/medlens.png",
    imageAlt: "Illustration of three independent research cohorts",
    website: "https://medlens-ka5bhatjfnrgb5akmhhddv.streamlit.app/",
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
    website: "https://compliscan-app.vercel.app/",
    link: "https://github.com/sawaransh/CompliScan",
  },
];
