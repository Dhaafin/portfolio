import Link from "next/link";
import { db } from "@/lib/db/index.js";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminEmptyState from "@/components/organism/admin/shared/AdminEmptyState";
import DeleteDocumentButton from "@/components/organism/admin/DeleteDocumentButton";

export const metadata = {
  title: "Documents — Dhaafin",
  description: "Manage knowledgebase context for the AI chatbot.",
};

const CATEGORY_LABELS = {
  general: "General context",
  resume: "Resume / CV",
  projects: "Projects narrative",
  about: "About / Bio",
};

function formatCategory(category) {
  if (!category) return "General context";
  return CATEGORY_LABELS[category] || category;
}

export default async function AdminDocumentsPage() {
  const docs = await db.query.documents.findMany({
    orderBy: (documents, { desc }) => [desc(documents.created_at)],
  });

  const total = docs.length;

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Documents"
        description="Curate knowledgebase context for the portfolio AI chatbot."
        meta={`${total} ${total === 1 ? "document" : "documents"}`}
        actions={
          <Button href="/admin/documents/new" variant="solid" tone="light">
            + New document
          </Button>
        }
      />

      {total === 0 ? (
        <AdminEmptyState
          title="No documents yet"
          description="Add your first knowledgebase document to provide context for the AI chatbot."
          actionHref="/admin/documents/new"
          actionLabel="+ New document"
        />
      ) : (
        <ul className="flex flex-col border-t border-light-outline-variant">
          {docs.map((doc) => (
            <li
              key={doc.id}
              className="group border-b border-light-outline-variant py-lg md:px-md md:-mx-md hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover flex flex-col md:flex-row md:items-start justify-between gap-md"
            >
              <div className="flex flex-col gap-xs min-w-0 max-w-prose">
                <Text as="span" variant="body-sm" tone="light-muted">
                  {formatCategory(doc.category)}
                </Text>

                <Link
                  href={`/admin/documents/edit/${doc.id}`}
                  className="self-start focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
                >
                  <Text
                    as="h2"
                    variant="headline-sm"
                    tone="light"
                    className="group-hover:underline decoration-light-outline underline-offset-4"
                  >
                    {doc.title}
                  </Text>
                </Link>

                {doc.content && (
                  <Text
                    as="p"
                    variant="body-md"
                    tone="light-muted"
                    className="line-clamp-3"
                  >
                    {doc.content}
                  </Text>
                )}
              </div>

              <div className="flex items-center gap-xs shrink-0 md:pt-xs">
                <Button
                  href={`/admin/documents/edit/${doc.id}`}
                  variant="outline"
                  tone="light"
                  size="sm"
                >
                  Edit
                </Button>
                <DeleteDocumentButton id={doc.id} title={doc.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
