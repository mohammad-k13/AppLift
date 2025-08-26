// eslint.config.js

// @ts-check
import globals from "globals";
import tseslint from "typescript-eslint";
import js from "@eslint/js";

export default tseslint.config(
      // Globally ignore files from being linted.
      {
            ignores: ["dist/**", "node_modules/**"],
      },
      // Apply ESLint's recommended rules to all files.
      js.configs.recommended,

      // Configuration for TypeScript files
      {
            files: ["**/*.ts"],
            extends: [...tseslint.configs.recommendedTypeChecked, ...tseslint.configs.stylisticTypeChecked],
            languageOptions: {
                  parserOptions: {
                        project: "./tsconfig.json",
                        // This is necessary if you're not using "type": "module" in your package.json
                        // But it's good practice to be explicit.
                        sourceType: "module",
                  },
            },
            rules: {
                  // Add or override any specific rules here
                  "no-unused-vars": "off", // Covered by @typescript-eslint/no-unused-vars
                  "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
            },
      },

      // Configuration for JavaScript files (e.g., your nodemon.json)
      {
            files: ["**/*.js"],
            languageOptions: {
                  globals: {
                        ...globals.node,
                  },
            },
      }
);
