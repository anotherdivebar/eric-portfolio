import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import ts from "typescript-eslint";

export default defineConfig([
  { ignores: ["dist/**", ".astro/**", "tmp/**"] },
  { files: ["**/*.ts"], extends: [ts.configs.recommended] },
  ...astro.configs.recommended,
  { files: ["**/*.astro"], languageOptions: { parserOptions: { parser: ts.parser } } },
  { files: ["**/*.mjs"], rules: { "no-unreachable": "error", "no-redeclare": "error", "no-dupe-keys": "error" } },
]);
