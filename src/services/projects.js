import { db } from "@/lib/db/index.js";
import { projects } from "@/lib/db/schema.js";
import { eq } from "drizzle-orm";

export async function getLandingProjects() {
  return db.query.projects.findMany({
    where: (table, { and, eq }) => and(eq(table.is_featured, true)),
    orderBy: (table, { asc }) => [asc(table.order)],
    limit: 3,
  });
}

export async function getAllProjects() {
  return db.query.projects.findMany({
    orderBy: (table, { asc }) => [asc(table.order)],
  });
}

export async function getProjectById(id) {
  return db.query.projects.findFirst({
    where: (table, { eq: eqOp }) => eqOp(table.id, id),
  });
}

export async function createProjectRecord(data) {
  const id = crypto.randomUUID();
  await db.insert(projects).values({ id, ...data });
  return id;
}

export async function updateProjectRecord(id, data) {
  await db.update(projects).set(data).where(eq(projects.id, id));
}

export async function updateProjectDetails(id, details) {
  await db.update(projects).set({ details }).where(eq(projects.id, id));
}

export async function deleteProjectRecord(id) {
  await db.delete(projects).where(eq(projects.id, id));
}

export async function reorderProjectRecords(items) {
  await Promise.all(
    items.map(({ id, order }) =>
      db.update(projects).set({ order }).where(eq(projects.id, id))
    )
  );
}
