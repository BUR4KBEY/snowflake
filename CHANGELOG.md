# Changelog

## 2.1.0

### Changed

- Releases publish through npm trusted publishing only; the `NPM_TOKEN` fallback is gone.
- The README no longer has a Support section.

## 2.0.0

### Breaking changes

- `engines.node` is now `>=22`. Node.js 18 and 20 are end-of-life. npm and pnpm only warn on a mismatch by default; Yarn classic and `engine-strict` installs refuse it.
- `Snowflake.deconstruct()` throws for a negative input instead of returning `NaN` fields.

### Fixed

- `Snowflake.deconstruct()` returned the wrong machine id and increment for a Snowflake generated exactly at the epoch (timestamp part `0`).
- Bit amounts above 53 computed field limits one too large, so `setMachineId()` accepted an id that overflowed into the timestamp and the sequence could overflow into the machine id.

### Changed

- `package.json` declares `"type": "commonjs"` and `"sideEffects": false`.
- Development toolchain: pnpm 12 (the only package manager), TypeScript 7, Biome (replaces ESLint and Prettier), Vitest (replaces Jest), commitlint 21; CI tests on Node.js 22, 24 and 26.
- The publish workflow runs `npm publish` with npm trusted publishing (OIDC) and keeps the `NPM_TOKEN` fallback.
