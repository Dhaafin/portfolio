export const SITE_BRAND = {
  name: "Dhaafin",
  href: "/",
  colophon: "Written in Bandung.",
};

export const PRIMARY_NAV_ITEMS = [
  {
    label: "Projects",
    href: "/projects",
    matchPrefix: "/projects",
  },
  {
    label: "Experience",
    href: "/experience",
    matchPrefix: "/experience",
  },
  {
    label: "CV",
    href: "/cv",
    external: true,
    download: "dhaafin-cv.pdf",
  },
];

export const ADMIN_NAV_ITEMS = [
  {
    label: "Overview",
    href: "/admin",
    exact: true,
    description: "Portfolio content summary and desk directory.",
  },
  {
    label: "Projects",
    href: "/admin/projects",
    matchPrefix: "/admin/projects",
    description: "Reorder, edit, and publish portfolio works.",
  },
  {
    label: "Experience",
    href: "/admin/experience",
    matchPrefix: "/admin/experience",
    description: "Manage career timeline, companies, and roles.",
  },
  {
    label: "Certifications",
    href: "/admin/certifications",
    matchPrefix: "/admin/certifications",
    description: "Maintain verified licenses and credentials.",
  },
  {
    label: "Documents",
    href: "/admin/documents",
    matchPrefix: "/admin/documents",
    description: "Curate knowledgebase context for the AI chatbot.",
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    matchPrefix: "/admin/analytics",
    description: "Review verified chatbot visitors and query activity.",
  },
  {
    label: "Chat logs",
    href: "/admin/chat-logs",
    matchPrefix: "/admin/chat-logs",
    description: "Inspect conversation history and visitor inquiries.",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    matchPrefix: "/admin/settings",
    description: "Configure AI providers and update curriculum vitae.",
  },
];
