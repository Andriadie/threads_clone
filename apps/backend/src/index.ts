import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { threadRoutes } from "./routes/threads";
import { userRoutes } from "./routes/users";

const app = new Elysia()
  .use(cors({ origin: "http://localhost:5173" }))
  .use(
    swagger({
      documentation: {
        info: {
          title: "Threads Clone API",
          version: "1.0.0",
          description: "REST API for Threads Clone built with ElysiaJS",
        },
      },
    })
  )
  .get("/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))
  .use(threadRoutes)
  .use(userRoutes)
  .listen(3000);

console.log(
  `🧵 Threads Clone API running at http://localhost:${app.server?.port}`
);
console.log(`📖 Swagger docs at http://localhost:${app.server?.port}/swagger`);

export type App = typeof app;
