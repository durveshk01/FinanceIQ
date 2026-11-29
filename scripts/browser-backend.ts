import { randomBytes } from "node:crypto";

Object.assign(process.env, {
  NODE_ENV: "test",
  JWT_SECRET: randomBytes(32).toString("hex"),
  ALLOW_CORS_ORIGIN: "http://127.0.0.1:3140",
});
import("../render-backend/src/index")
  .then(({ default: app }) => {
    const server = app.listen(4140, "127.0.0.1", () =>
      console.log("Browser-test cloud backend listening on 4140"),
    );
    for (const signal of ["SIGINT", "SIGTERM"] as const)
      process.on(signal, () => server.close(() => process.exit(0)));
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
