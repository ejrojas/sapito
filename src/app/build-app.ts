import Fastify from "fastify";
import { env } from "../config/env";
import { registerGlobalErrorHandler } from "../middleware/error-handler";
import { registerPlugins } from "../plugins";
import { registerRoutes } from "./routes";

export const buildApp = async () => {
  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
      transport:
        env.NODE_ENV === "development"
          ? {
              target: "pino-pretty",
              options: {
                colorize: true,
                translateTime: "SYS:standard"
              }
            }
          : undefined
    }
  });

  registerGlobalErrorHandler(app);
  await registerPlugins(app);
  await registerRoutes(app);

  return app;
};
