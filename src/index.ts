import { Hono } from "hono";
import { auth } from "./auth";

const app = new Hono();

app.get("/custom-error", (c) => {
  return c.text("This is custom error page");
});

app.on(["GET", "POST"], "/api/*", (c) => {
  return auth.handler(c.req.raw);
});

export default app;
