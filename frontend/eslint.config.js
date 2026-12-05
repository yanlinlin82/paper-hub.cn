import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tseslint from "@typescript-eslint/eslint-plugin";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { ignores: ["dist", "coverage", "vite.config.ts"] },
  js.configs.recommended,
  tseslint.configs["flat/eslint-recommended"],
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  reactHooks.configs["recommended-latest"],
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
      },
    },
    settings: {
      react: { version: "detect" },
    },
    plugins: {
      "@typescript-eslint": tseslint,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      // React 18 automatic JSX runtime — no need to import React
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",
      // Allow React import (harmless, some files still have it)
      "react-refresh/only-export-components": [
        "error",
        { allowConstantExport: true },
      ],
      // Chinese text uses "..." punctuation — not an escaping issue
      "react/no-unescaped-entities": "off",
      // TypeScript handles prop validation
      "react/prop-types": "off",
      // Allow unused vars starting with underscore
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "^_", argsIgnorePattern: "^_" },
      ],
    },
  },
];
