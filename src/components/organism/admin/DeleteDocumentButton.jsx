"use client";

import { deleteDocument } from "@/app/admin/(dashboard)/documents/actions";
import AdminDeleteButton from "@/components/organism/admin/shared/AdminDeleteButton";

export default function DeleteDocumentButton({ id, title }) {
  return (
    <AdminDeleteButton
      onDelete={() => deleteDocument(id)}
      itemLabel={title}
    />
  );
}
