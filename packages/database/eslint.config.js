import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config as baseConfig } from "@repo/eslint-config/base";

const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, "..");

export default [
  ...baseConfig,
  {
    files: ["src/**/*.{ts,tsx}", "prisma/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: resolve(__dirname, "tsconfig.json"),
      },
    },
    rules: {
      "turbo/no-undeclared-env-vars": [
        "warn",
        {
          allowList: ["NODE_ENV"],
        },
      ],
    },
  },
];

