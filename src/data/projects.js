import { translations } from "../lib/translations";

export const projectMeta = {
  1: {
    category: "web",
    tags: ["Next.js", "React 19", "Tailwind CSS v4"],
    stars: 148,
    contributors: 3,
    status: "active",
    github: "https://github.com/untrustnova",
    live: "https://github.com/untrustnova",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop",
  },
  2: {
    category: "networking",
    tags: ["Terraform", "AWS", "Nginx", "IT Security"],
    stars: 34,
    contributors: 2,
    status: "active",
    github: "https://github.com/untrustnova",
    live: "",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
  },
  3: {
    category: "design",
    tags: ["Figma", "UI/UX", "Design Tokens"],
    stars: 87,
    contributors: 2,
    status: "completed",
    github: "https://github.com/untrustnova",
    live: "",
    image:
      "https://images.unsplash.com/photo-1561070791-26c113006238?w=800&h=400&fit=crop",
  },
  4: {
    category: "3d",
    tags: ["Three.js", "WebGl", "Blender", "Assets"],
    stars: 56,
    contributors: 3,
    status: "active",
    github: "https://github.com/untrustnova",
    live: "https://github.com/untrustnova",
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop",
  },
  5: {
    category: "apps",
    tags: ["React Native", "SQLite", "Zustand"],
    stars: 112,
    contributors: 3,
    status: "completed",
    github: "https://github.com/untrustnova",
    live: "",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
  },
};

const projectOrder = [1, 2, 3, 4, 5];

function buildProject(id, lang) {
  const meta = projectMeta[id];
  const text = translations[lang].projects.list.find((p) => p.id === id);
  return {
    id,
    title: text?.title ?? meta.title,
    description: text?.desc ?? meta.desc,
    ...meta,
  };
}

export function getAllProjects(lang = "en") {
  return projectOrder.map((id) => buildProject(id, lang));
}

export function getLatestProjects(lang = "en") {
  return projectOrder.slice(0, 3).map((id) => buildProject(id, lang));
}
