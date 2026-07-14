import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import reactPlugin from "eslint-plugin-react";
import unusedImportsPlugin from "eslint-plugin-unused-imports";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";


const eslintConfig = [
    {
        ignores: ["node_modules/**", ".next/**", "dist/**"],
    },
    ...nextCoreWebVitals,
    {
        files: ["**/*.{ts,tsx,js,jsx}"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                ecmaVersion: "latest",
                sourceType: "module",
                ecmaFeatures: {jsx: true},
                project: "./tsconfig.json",
            },
        },
        plugins: {
            react: reactPlugin,
            "@typescript-eslint": tsPlugin,
            "unused-imports": unusedImportsPlugin,
        },
        rules: {
            semi: ["error", "always"],
            quotes: ["error", "double"],
            "prefer-arrow-callback": ["error"],
            "prefer-template": ["error"],
            indent: "off",
            "no-mixed-spaces-and-tabs": ["error", "smart-tabs"],
            "no-console": "error",
            "no-debugger": "warn",
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {argsIgnorePattern: "^_", varsIgnorePattern: "^_"},
            ],
            "unused-imports/no-unused-imports": "error",
            "unused-imports/no-unused-vars": [
                "error",
                {vars: "all", varsIgnorePattern: "^_", args: "after-used", argsIgnorePattern: "^_"},
            ],
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
        },
        settings: {
            react: {version: "detect"},
        },
    },
];

export default eslintConfig;
