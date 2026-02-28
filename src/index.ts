import "dotenv/config";
import { env } from "./config/env.js";

console.log("Env loaded:");
console.log({
    NODE_ENV: env.NODE_ENV,
    PORT: env.PORT,
    HAS_OPENAI_KEY: Boolean(env.OPENAI_API_KEY),
});