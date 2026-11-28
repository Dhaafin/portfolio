"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminSession.js";
import {
  createDocumentRecord,
  deleteDocumentRecord,
  updateDocumentRecord,
} from "@/services/documents.js";

function parseDocumentFormData(formData) {
  return {
    title: formData.get("title"),
    content: formData.get("content"),
    category: formData.get("category") || "general",
  };
}

export async function createDocument(formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await createDocumentRecord(parseDocumentFormData(formData));
  } catch (error) {
    console.error("Error creating document:", error);
    return { error: error.message };
  }

  revalidatePath("/admin/documents");
  redirect("/admin/documents");
}

export async function updateDocument(id, formData) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await updateDocumentRecord(id, parseDocumentFormData(formData));
  } catch (error) {
    console.error("Error updating document:", error);
    return { error: error.message };
  }

  revalidatePath("/admin/documents");
  redirect("/admin/documents");
}

export async function deleteDocument(id) {
  if (!(await getAdminSession())) {
    return { error: "Unauthorized" };
  }

  try {
    await deleteDocumentRecord(id);
  } catch (error) {
    console.error("Error deleting document:", error);
    return { error: error.message };
  }

  revalidatePath("/admin/documents");
}
