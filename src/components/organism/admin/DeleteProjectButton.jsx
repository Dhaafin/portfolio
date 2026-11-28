"use client";

import { deleteProject } from "@/app/admin/(dashboard)/projects/actions";
import AdminDeleteButton from "@/components/organism/admin/shared/AdminDeleteButton";

export default function DeleteProjectButton({ id, title }) {
  return (
    <AdminDeleteButton
      onDelete={() => deleteProject(id)}
      itemLabel={title}
    />
  );
}
