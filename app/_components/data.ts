export const CAREER_INTERESTS = [
  "Software",
  "UX / Design",
  "Product",
  "Data",
  "Finance",
  "Economics",
  "Hardware",
  "Startup",
];

export const HELP_TOPICS = [
  "Resume review",
  "Internship search",
  "Interview prep",
  "Networking",
  "Career path",
  "Grad school",
  "Negotiation",
  "Portfolio",
];

export const CONTACT_PREF = ["Email", "LinkedIn", "Zoom call"];
export const YEARS = ["Freshman", "Sophomore", "Junior", "Senior", "Grad"];

export type Alum = {
  id: number;
  name: string;
  color: number;
  role: string;
  grad: string;
  field: string;
  topics: string[];
  fit: number;
  blurb: string;
  quote: string;
  availability: string;
  location: string;
};

export const ALUMNI: Alum[] = [
  {
    id: 1,
    name: "Yusuf Rahman",
    color: 1,
    role: "Senior SWE · Stripe",
    grad: "MTC '19",
    field: "Software",
    topics: ["Internship search", "Interview prep", "Negotiation"],
    fit: 94,
    blurb:
      "Helped 12 MTC students land FAANG internships. Mock interview specialist, big on systems design.",
    quote:
      "The interview loop rewards practice more than talent — let me show you the pattern.",
    availability: "2 hrs / month",
    location: "San Francisco",
  },
  {
    id: 2,
    name: "Amina Khalil",
    color: 2,
    role: "Product Designer · Linear",
    grad: "MTC '21",
    field: "UX / Design",
    topics: ["Portfolio", "Resume review", "Internship search"],
    fit: 91,
    blurb:
      "Built her portfolio from MTC projects — happy to walk through what landed her interviews at Figma & Linear.",
    quote: "Your portfolio is a narrative, not a gallery.",
    availability: "1 hr / week",
    location: "Brooklyn",
  },
  {
    id: 3,
    name: "Hamza Idris",
    color: 3,
    role: "PM · Notion",
    grad: "MTC '18",
    field: "Product",
    topics: ["Career path", "Networking", "Interview prep"],
    fit: 88,
    blurb:
      "Switched from SWE to PM in year three. Available for case prep and PM interview drills.",
    quote: "Product is the art of saying no to good ideas.",
    availability: "Monthly office hours",
    location: "Remote",
  },
  {
    id: 4,
    name: "Layla Osman",
    color: 4,
    role: "Quant · Jane Street",
    grad: "MTC '20",
    field: "Finance",
    topics: ["Interview prep", "Career path"],
    fit: 82,
    blurb:
      "Mental math drills, brain teasers, and the unwritten rules of the finance recruiting calendar.",
    quote: "Optionality is a strategy, not an accident.",
    availability: "By request",
    location: "New York",
  },
  {
    id: 5,
    name: "Karim Daher",
    color: 5,
    role: "Founder · seed-stage AI",
    grad: "MTC '17",
    field: "Startup",
    topics: ["Career path", "Networking"],
    fit: 78,
    blurb:
      "Two startups, one acquired. Real talk about what a year at a seed-stage company costs and gives you.",
    quote: "Most career advice optimizes for the wrong decade.",
    availability: "Quarterly",
    location: "Austin",
  },
  {
    id: 6,
    name: "Salma Younis",
    color: 6,
    role: "Data Scientist · Spotify",
    grad: "MTC '22",
    field: "Data",
    topics: ["Internship search", "Resume review"],
    fit: 75,
    blurb:
      "Just two years out — remembers the recruiting grind vividly and how to translate coursework to resume bullets.",
    quote: "Hiring managers read for 30 seconds. Write for those 30.",
    availability: "2 hrs / month",
    location: "Stockholm",
  },
];

export const PALETTES = {
  forest: {
    bg: "#f4f0e6",
    bg2: "#ece7d8",
    ink: "#131311",
    paper: "#fbf8f0",
    line: "#d8d2c0",
    line2: "#c2bba4",
    accent: "#1d3d2a",
    pop: "#c54a1f",
    inkSoft: "#4a4942",
    inkMute: "#8a877c",
  },
  midnight: {
    bg: "#0d0d14",
    bg2: "#16162a",
    ink: "#f4f0e6",
    paper: "#050507",
    line: "#1f1f33",
    line2: "#33334d",
    accent: "#8b6cff",
    pop: "#ff6b4a",
    inkSoft: "#b8b3c6",
    inkMute: "#7a7790",
  },
} as const;

export type PaletteName = keyof typeof PALETTES;

export function applyPalette(name: PaletteName) {
  if (typeof document === "undefined") return;
  const p = PALETTES[name] || PALETTES.forest;
  const r = document.documentElement.style;
  r.setProperty("--bg", p.bg);
  r.setProperty("--bg-2", p.bg2);
  r.setProperty("--ink", p.ink);
  r.setProperty("--paper", p.paper);
  r.setProperty("--line", p.line);
  r.setProperty("--line-2", p.line2);
  r.setProperty("--accent", p.accent);
  r.setProperty("--pop", p.pop);
  r.setProperty("--ink-2", p.inkSoft);
  r.setProperty("--ink-3", p.inkMute);
  r.setProperty("--accent-ink", p.paper);
}
