"use client";

import { deleteExperience } from "@/app/admin/(dashboard)/experience/actions";
import AdminDeleteButton from "@/components/organism/admin/shared/AdminDeleteButton";

export default function DeleteExperienceButton({ id, company }) {
  return (
    <AdminDeleteButton
      onDelete={() => deleteExperience(id)}
      itemLabel={company}
    />
  );
}
