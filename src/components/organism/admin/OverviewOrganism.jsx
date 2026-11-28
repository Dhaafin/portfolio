import { ADMIN_NAV_ITEMS } from "@/config/navigation.config";
import Button from "@/components/atoms/Button";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AdminStatTile from "@/components/organism/admin/shared/AdminStatTile";
import AdminIndexRow from "@/components/organism/admin/shared/AdminIndexRow";

function formatEntryCount(count, singular = "entry", plural = "entries") {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function OverviewOrganism({ counts }) {
  const {
    projectsTotal = 0,
    publishedProjects = 0,
    draftProjects = 0,
    experiencesCount = 0,
    certificationsCount = 0,
    documentsCount = 0,
  } = counts;

  const totalRecords =
    projectsTotal + experiencesCount + certificationsCount + documentsCount;

  const stats = [
    {
      label: "Projects",
      value: projectsTotal,
      detail: `${publishedProjects} published · ${draftProjects} draft`,
      href: "/admin/projects",
      actionLabel: "+ New",
      actionHref: "/admin/projects/new",
    },
    {
      label: "Experience",
      value: experiencesCount,
      detail: "Career timeline entries",
      href: "/admin/experience",
      actionLabel: "+ New",
      actionHref: "/admin/experience/new",
    },
    {
      label: "Certifications",
      value: certificationsCount,
      detail: "Professional credentials",
      href: "/admin/certifications",
      actionLabel: "+ New",
      actionHref: "/admin/certifications/new",
    },
    {
      label: "Documents",
      value: documentsCount,
      detail: "Chatbot knowledgebase",
      href: "/admin/documents",
      actionLabel: "+ New",
      actionHref: "/admin/documents/new",
    },
  ];

  const metaByHref = {
    "/admin/projects": `${publishedProjects} published · ${draftProjects} draft`,
    "/admin/experience": formatEntryCount(experiencesCount),
    "/admin/certifications": formatEntryCount(certificationsCount),
    "/admin/documents": formatEntryCount(documentsCount),
  };

  const directoryItems = ADMIN_NAV_ITEMS.filter((item) => !item.exact);

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Overview"
        description="Portfolio content management and desk summary."
        meta={`${formatEntryCount(totalRecords, "record", "records")} across 4 collections`}
        actions={
          <>
            <Button href="/admin/projects/new" variant="solid" tone="light">
              + New project
            </Button>
            <Button href="/admin/experience/new" variant="outline" tone="light">
              + New experience
            </Button>
          </>
        }
      />

      <AdminSection id="collections" title="Collections">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-light-outline-variant">
          {stats.map((stat) => (
            <AdminStatTile
              key={stat.label}
              label={stat.label}
              value={stat.value}
              detail={stat.detail}
              href={stat.href}
              actionLabel={stat.actionLabel}
              actionHref={stat.actionHref}
            />
          ))}
        </div>
      </AdminSection>

      <AdminSection id="directory" title="Desk directory">
        <ul className="flex flex-col border-t border-light-outline-variant">
          {directoryItems.map((item) => (
            <AdminIndexRow
              key={item.href}
              title={item.label}
              description={item.description}
              meta={metaByHref[item.href]}
              href={item.href}
            />
          ))}
        </ul>
      </AdminSection>
    </div>
  );
}
