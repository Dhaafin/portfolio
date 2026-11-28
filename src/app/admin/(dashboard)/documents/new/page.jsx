import DocumentForm from "@/components/organism/admin/DocumentForm";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";

export const metadata = {
  title: "New document — Dhaafin",
  description: "Add a new RAG knowledgebase document.",
};

export default function NewDocumentPage() {
  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        backHref="/admin/documents"
        backLabel="Back to documents"
        title="New document"
        description="Add context to the portfolio AI chatbot knowledgebase."
      />

      <DocumentForm />
    </div>
  );
}
