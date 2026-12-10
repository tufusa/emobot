import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index" with { type: "cf-worker" };

const getEnv = (name: string): string => {
  const env = process.env[name];
  if (env == null) throw new Error(`Environment variable '${name}' is not set`);
  return env;
};

export default defineConfig(({ mode }) => {
  if (mode === "development") {
    process.loadEnvFile(".env.development");
  } else if (mode === "typegen") {
    process.loadEnvFile(".env.development.sample");
  }

  return {
    worker: {
      name: "emobot",
      compatibilityDate: "2026-08-04",
      entrypoint,
      observability: {
        enabled: true,
      },
      placement: { mode: "smart" },
      env: {
        BOT_TOKEN: bindings.secret(),
        BOT_PUBLIC_KEY: bindings.secret(),
        BOT_APPLICATION_ID: bindings.secret(),
        BOT_EMOJI_URL: bindings.text(getEnv("BOT_EMOJI_URL")),
      },
    },
  };
});
