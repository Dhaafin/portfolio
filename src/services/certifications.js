import { db } from "@/lib/db/index.js";
import { certifications } from "@/lib/db/schema.js";
import { eq } from "drizzle-orm";

export async function getLandingCertifications() {
  return db.query.certifications.findMany({
    orderBy: (table, { asc }) => [asc(table.order)],
    limit: 3,
  });
}

export async function getAllCertifications() {
  return db.query.certifications.findMany({
    orderBy: (table, { asc }) => [asc(table.order)],
  });
}

export async function createCertificationRecord(data) {
  const id = crypto.randomUUID();
  await db.insert(certifications).values({ id, ...data });
  return id;
}

export async function updateCertificationRecord(id, data) {
  await db.update(certifications).set(data).where(eq(certifications.id, id));
}

export async function deleteCertificationRecord(id) {
  await db.delete(certifications).where(eq(certifications.id, id));
}

export async function reorderCertificationRecords(items) {
  await Promise.all(
    items.map(({ id, order }) =>
      db.update(certifications).set({ order }).where(eq(certifications.id, id))
    )
  );
}
