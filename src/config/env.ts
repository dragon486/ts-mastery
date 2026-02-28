import { z } from "zod";

const envSchema = z.object({

    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

    PORT: z.coerce.number().int().min(1).max(65535).default(3000),

    OPENAI_API_KEY: z.string().min(1).optional(),

})

export type Env = z.infer<typeof envSchema>;

export function loadEnv(raw: NodeJS.ProcessEnv = process.env): Env {
    const parsed = envSchema.safeParse(raw);

    if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => `${issue.path.join(".")} : ${issue.message}`).join("\n");
        throw new Error(`Invalid environment variables:\n${issues}`);
    }

    return parsed.data;
}

export const env = loadEnv();