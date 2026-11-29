"use server";

import { put } from "@vercel/blob";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession, requireAdmin } from "@/lib/adminSession.js";
import {
  createProjectRecord,
  deleteProjectRecord,
  reorderProjectRecords,
  updateProjectDetails,
  updateProjectRecord,
} from "@/services/projects.js";
import { clearWorkingDraft } from "@/services/writing.js";

function parseProjectFormData(formData) {
  const technologiesRaw = formData.get("technologies");
  const technologies = technologiesRaw
    ? technologiesRaw
        .toString()
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : null;

  return {
    title: formData.get("title"),
    github_url: formData.get("github_url") || null,
    demo_url: formData.get("demo_url") || null,
    role: formData.get("role") || null,
    year: formData.get("year") || null,
    description: formData.get("description") || null,
    details: formData.get("details") || null,
    project_type: formData.get("project_type") || null,
    technologies,
    image_url: formData.get("image_url") || null,
    video_url: formData.get("video_url") || null,
    is_published: formData.get("is_published") === "true",
    is_featured: formData.get("is_featured") === "true",
    order: parseInt(formData.get("order") || "0", 10),
  };
}

function revalidateProjectPaths() {
  revalidatePath("/");
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}

// Upload helper for project thumbnails to Vercel Blob
export async function uploadImageAction(formData) {
  await requireAdmin();

  const file = formData.get("file");
  if (!file) {
    throw new Error("No file provided");
  }

  const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
  const blob = await put(`projects/${filename}`, file, {
    access: "public",
  });

  return blob.url;
}

export async function createProject(formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await createProjectRecord(parseProjectFormData(formData));
  } catch (error) {
    console.error("Error creating project:", error);
    return { error: error.message };
  }

  revalidateProjectPaths();
  redirect("/admin/projects");
}

export async function updateProject(id, formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await updateProjectRecord(id, parseProjectFormData(formData));
  } catch (error) {
    console.error("Error updating project:", error);
    return { error: error.message };
  }

  revalidateProjectPaths();
  revalidatePath(`/projects/${id}`);
  redirect("/admin/projects");
}

export async function deleteProject(id) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await deleteProjectRecord(id);
  } catch (error) {
    console.error("Error deleting project:", error);
    return { error: error.message };
  }

  revalidateProjectPaths();
  revalidatePath(`/projects/${id}`);
}

export async function reorderProjects(items) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await reorderProjectRecords(items);
  } catch (error) {
    console.error("Error reordering projects:", error);
    return { error: error.message };
  }

  revalidateProjectPaths();
}

export async function saveProjectStory(id, details) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await updateProjectDetails(id, details?.trim() ? details : null);
    await clearWorkingDraft(id);
  } catch (error) {
    console.error("Error saving project story:", error);
    return { error: error.message };
  }

  revalidateProjectPaths();
  revalidatePath(`/projects/${id}`);
  revalidatePath(`/admin/projects/edit/${id}`);
  revalidatePath(`/admin/projects/write/${id}`);
  return { ok: true };
}
