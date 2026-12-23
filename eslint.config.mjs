import {createRequire} from 'node:module';
import eslintPluginAstro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const require = createRequire(import.meta.url);
const gts = require('gts');
const ignores = require('./eslint.ignores.cjs');

export default [
  {ignores},
  ...gts,
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        // `gts` enables `project`, which conflicts with `projectService`.
        project: false,
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['**/*.js', '**/*.cjs', '**/*.mjs'],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    // ESM Node scripts (`nodeBuiltin` provides `process`, `Buffer`, `fetch`, etc.
    // without CommonJS-only globals like `require` or `__dirname`)
    files: ['scripts/**/*.mjs', '*.mjs'],
    languageOptions: {
      globals: globals.nodeBuiltin,
    },
  },
  {
    // CommonJS Node files
    files: ['**/*.cjs'],
    languageOptions: {
      globals: globals.node,
    },
  },
  ...eslintPluginAstro.configs.recommended,
  {
    files: ['**/*.astro'],
    ...tseslint.configs.disableTypeChecked,
  },
];
