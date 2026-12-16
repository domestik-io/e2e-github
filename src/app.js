import Fastify from "fastify";

export function buildApp(options = {}) {
  const app = Fastify(options);

  // Liveness probe used by the platform: GET /healthz must answer 200.
  app.get("/healthz", async () => ({ status: "ok" }));

  return app;
}
