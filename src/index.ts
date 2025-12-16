import { Hono } from "hono";
import {
  addPerson,
  deletePerson,
  fulfillIrlMeeting,
  listPeople,
} from "./db/queries";

const app = new Hono();

app.get("/", (c) => c.text("Cool People i wanna meet irl"));
app.get("/api/favpeeps", (c) => {
  const people = listPeople();
  return c.json(people);
});

console.log(listPeople());

app.post("/api/favpeeps", async (c) => {
  const body = await c.req.json().catch(() => null);
  const person = (body?.person ?? "").toString().trim();

  if (!person) {
    return c.json({ error: "person is required" }, 400);
  }

  return c.json(addPerson(person), 201);
});

app.patch("/api/favpeeps/:id/fulfill", (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = fulfillIrlMeeting(id);
  if (res.changes === 0) return c.json({ error: "not found" }, 404);

  return c.json({ ok: true });
});

app.delete("/api/favpeeps/:id", (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = deletePerson(id);
  if (res.changes === 0) return c.json({ error: "not found" }, 404);

  return c.json({ ok: true });
});

const port = Number(process.env.PORT) || 3000;

export default {
  port,
  fetch: app.fetch,
};
