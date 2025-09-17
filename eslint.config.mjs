import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,jsx}"],
     plugins: { js }, extends: ["js/recommended"],
      languageOptions: { 
        globals: globals.browser 
      } 
    },
  pluginReact.configs.flat.recommended,
]);

// import { eslint } from 'eslint/config';
// import js from '@eslint/js';

// export default eslint ([
//   js.configs.recommended,
//   {
//     filse: ['**/*.js',],
//     plugins: {
//       js,
//     },
//     rules: {
//       'non-unsued-vars': "warn",
//       'semi': ['error', 'always'],
//     },
//   },
// ]);