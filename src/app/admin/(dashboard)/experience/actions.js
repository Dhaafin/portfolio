"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminSession.js";
import {
  createExperienceRecord,
  deleteExperienceRecord,
  reorderExperienceRecords,
  updateExperienceRecord,
} from "@/services/experiences.js";

function parseExperienceFormData(formData) {
  const pointsRaw = formData.get("points");
  const skillsRaw = formData.get("skills");

  return {
    year: formData.get("year") || null,
    era: formData.get("era") || null,
    company: formData.get("company"),
    role: formData.get("role"),
    period: formData.get("period") || null,
    points: pointsRaw
      ? pointsRaw
          .toString()
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    color: formData.get("color") || null,
    order: parseInt(formData.get("order") || "0", 10),
    skills: skillsRaw
      ? skillsRaw
          .toString()
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
  };
}

function revalidateExperiencePaths() {
  revalidatePath("/");
  revalidatePath("/admin/experience");
  revalidatePath("/experience");
}

export async function createExperience(formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await createExperienceRecord(parseExperienceFormData(formData));
  } catch (error) {
    console.error("Error creating experience:", error);
    return { error: error.message };
  }

  revalidateExperiencePaths();
  redirect("/admin/experience");
}

export async function updateExperience(id, formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await updateExperienceRecord(id, parseExperienceFormData(formData));
  } catch (error) {
    console.error("Error updating experience:", error);
    return { error: error.message };
  }

  revalidateExperiencePaths();
  redirect("/admin/experience");
}

export async function deleteExperience(id) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await deleteExperienceRecord(id);
  } catch (error) {
    console.error("Error deleting experience:", error);
    return { error: error.message };
  }

  revalidateExperiencePaths();
}

export async function reorderExperiences(items) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await reorderExperienceRecords(items);
  } catch (error) {
    console.error("Error reordering experiences:", error);
    return { error: error.message };
  }

  revalidateExperiencePaths();
}
