import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_HOST: z.string().default("127.0.0.1"),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4100),
  UBM_CONTROL_TOKEN: z.string().min(32, "UBM_CONTROL_TOKEN must contain at least 32 characters"),
  UBM_ENCRYPTION_KEY: z.string().optional(),
  PAIRING_TTL_SECONDS: z.coerce.number().int().min(60).max(900).default(300),
});

export type AppConfig = z.infer<typeof envSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.safeParse(env);
  if (!parsed.success) {
    throw new Error(`Invalid API configuration: ${parsed.error.issues.map(i => i.path.join(".") + " " + i.message).join("; ")}`);
  }
  if (parsed.data.NODE_ENV === "production" && !parsed.data.UBM_ENCRYPTION_KEY) {
    throw new Error("UBM_ENCRYPTION_KEY is required in production");
  }
  return parsed.data;
}
