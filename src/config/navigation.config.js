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
  },
  {
    label: "Projects",
    href: "/admin/projects",
    matchPrefix: "/admin/projects",
  },
  {
    label: "Experience",
    href: "/admin/experience",
    matchPrefix: "/admin/experience",
  },
  {
    label: "Certifications",
    href: "/admin/certifications",
    matchPrefix: "/admin/certifications",
  },
  {
    label: "Documents",
    href: "/admin/documents",
    matchPrefix: "/admin/documents",
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    matchPrefix: "/admin/analytics",
  },
  {
    label: "Chat logs",
    href: "/admin/chat-logs",
    matchPrefix: "/admin/chat-logs",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    matchPrefix: "/admin/settings",
  },
];
