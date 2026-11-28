"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminSession.js";
import {
  createCertificationRecord,
  deleteCertificationRecord,
  reorderCertificationRecords,
  updateCertificationRecord,
} from "@/services/certifications.js";

function parseCertificationFormData(formData) {
  const skillsRaw = formData.get("skills") || "";
  const skills = skillsRaw
    .toString()
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    title: formData.get("title"),
    issuer: formData.get("issuer"),
    issuer_short: formData.get("issuer_short") || null,
    issue_date: formData.get("issue_date") || null,
    credential_url: formData.get("credential_url") || null,
    color: formData.get("color") || "#60A5FA",
    skills,
    order: parseInt(formData.get("order") || "0", 10),
  };
}

function revalidateCertificationPaths() {
  revalidatePath("/");
  revalidatePath("/admin/certifications");
  revalidatePath("/certifications");
}

export async function createCertification(formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await createCertificationRecord(parseCertificationFormData(formData));
  } catch (error) {
    console.error("Error creating certification:", error);
    return { error: error.message };
  }

  revalidateCertificationPaths();
  redirect("/admin/certifications");
}

export async function updateCertification(id, formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await updateCertificationRecord(id, parseCertificationFormData(formData));
  } catch (error) {
    console.error("Error updating certification:", error);
    return { error: error.message };
  }

  revalidateCertificationPaths();
  redirect("/admin/certifications");
}

export async function deleteCertification(id) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await deleteCertificationRecord(id);
  } catch (error) {
    console.error("Error deleting certification:", error);
    return { error: error.message };
  }

  revalidateCertificationPaths();
}

export async function reorderCertifications(items) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await reorderCertificationRecords(items);
  } catch (error) {
    console.error("Error reordering certifications:", error);
    return { error: error.message };
  }

  revalidateCertificationPaths();
}
