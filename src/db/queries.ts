import { db } from "./index";
import { favpeeps } from "./schema";
import { eq, desc } from "drizzle-orm";

export function listPeople() {
  return db.select().from(favpeeps).orderBy(desc(favpeeps.id)).all();
}

export function addPerson(person: string) {
  const createdAt = Math.floor(Date.now() / 1000);

  const res = db
    .insert(favpeeps)
    .values({
      person,
      seenIrl: 0,
      createdAt,
    })
    .run();

  return { id: Number(res.lastInsertRowid) };
}

export function fulfillIrlMeeting(id: number) {
  const res = db
    .update(favpeeps)
    .set({ seenIrl: 1 })
    .where(eq(favpeeps.id, id))
    .run();

  return { changes: res.changes };
}

export function deletePerson(id: number) {
  const res = db.delete(favpeeps).where(eq(favpeeps.id, id)).run();
  return { changes: res.changes };
}
