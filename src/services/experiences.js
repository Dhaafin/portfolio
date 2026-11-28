import { db } from "@/lib/db/index.js";
import { experiences } from "@/lib/db/schema.js";
import { eq } from "drizzle-orm";

export async function getLandingExperiences() {
  return db.query.experiences.findMany({
    orderBy: (table, { asc }) => [asc(table.order)],
    limit: 3,
  });
}

export async function getAllExperiences() {
  return db.query.experiences.findMany({
    orderBy: (table, { asc }) => [asc(table.order)],
  });
}

export async function createExperienceRecord(data) {
  const id = crypto.randomUUID();
  await db.insert(experiences).values({ id, ...data });
  return id;
}

export async function updateExperienceRecord(id, data) {
  await db.update(experiences).set(data).where(eq(experiences.id, id));
}

export async function deleteExperienceRecord(id) {
  await db.delete(experiences).where(eq(experiences.id, id));
}

export async function reorderExperienceRecords(items) {
  await Promise.all(
    items.map(({ id, order }) =>
      db.update(experiences).set({ order }).where(eq(experiences.id, id))
    )
  );
}
