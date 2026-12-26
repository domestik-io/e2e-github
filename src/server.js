import { buildApp } from "./app.js";

const app = buildApp({ logger: true });

try {
  await app.listen({ host: "0.0.0.0", port: Number(process.env.PORT ?? 8080) });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
