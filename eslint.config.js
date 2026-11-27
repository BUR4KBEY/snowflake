const { FlatCompat } = require('@eslint/eslintrc');
const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

// airbnb-base and eslint-plugin-import ship only legacy (eslintrc) configs.
const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = tseslint.config(
  { ignores: ['dist/', 'coverage/', '**/*.js'] },
  ...compat.config({
    env: { browser: true, es2021: true },
    extends: [
      'airbnb-base',
      'plugin:import/errors',
      'plugin:import/warnings',
      'plugin:import/typescript'
    ]
  }),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettierRecommended,
  {
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
      'import/extensions': 0,
      'no-bitwise': 0,
      'no-param-reassign': 0
    }
  }
);
