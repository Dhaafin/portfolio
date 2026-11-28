import { notFound } from "next/navigation";
import { db } from "@/lib/db/index.js";
import DocumentForm from "@/components/organism/admin/DocumentForm";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";

export const metadata = {
  title: "Edit document — Dhaafin",
  description: "Update an existing RAG knowledgebase document.",
};

export default async function EditDocumentPage({ params }) {
  const { id } = await params;

  const doc = await db.query.documents.findFirst({
    where: (documents, { eq }) => eq(documents.id, id),
  });

  if (!doc) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/documents"
        backLabel="Back to documents"
        title="Edit document"
        description={doc.title}
      />

      <DocumentForm document={doc} />
    </div>
  );
}
