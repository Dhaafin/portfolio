import { db } from "@/lib/db/index.js";
import { documents } from "@/lib/db/schema.js";
import { eq } from "drizzle-orm";

export async function getAllDocuments() {
  return db.select().from(documents);
}

export async function createDocumentRecord(data) {
  const id = crypto.randomUUID();
  await db.insert(documents).values({ id, ...data });
  return id;
}

export async function updateDocumentRecord(id, data) {
  await db.update(documents).set(data).where(eq(documents.id, id));
}

export async function deleteDocumentRecord(id) {
  await db.delete(documents).where(eq(documents.id, id));
}
