# Testing Yarn enableScripts + dependenciesMeta.built

This repository demonstrates how the following settings work together:

- `enableScripts: false` in `.yarnrc.yml`
- `dependenciesMeta` with `"sharp": { "built": true }`

## Structure

- `package.json` — project root, dependencies:
  - `"pkg-disabled": "file:./fixtures/pkg-disabled"`
  - `"sharp": "file:./fixtures/sharp"`
- `fixtures/pkg-disabled` — package with postinstall that **should not** run when `enableScripts: false`.
- `fixtures/sharp` — package with postinstall that **should** run because `"built": true` is set in `dependenciesMeta`.
- `.yarnrc.yml` — sets `nodeLinker: node-modules` and `enableScripts: false`.
- `postinstall.log` — file where both packages write when their postinstall runs.

## Prerequisites

**Yarn Berry** (v2/v3/v4) is required, not Yarn Classic (v1). Yarn Classic does not support `enableScripts` and `dependenciesMeta.built`.

### Activating Yarn Berry

1. Enable corepack (built into Node.js 16.10+):

   ```bash
   corepack enable
   ```

2. Switch the project to Yarn Berry:

   ```bash
   yarn set version berry
   ```

   This command downloads the latest Yarn Berry version and adds `packageManager` to `package.json`.

3. Verify that Berry is being used:

   ```bash
   yarn --version
   ```

   Should display version 2.x, 3.x, or 4.x (e.g., `4.12.0`).

## How to Reproduce the Experiment

1. Install dependencies:

   ```bash
   yarn install
   ```

2. After installation, check the contents of `postinstall.log`:

   ```bash
   cat postinstall.log
   ```

   Expected result with `enableScripts: false`:

   ```text
   sharp postinstall executed
   ```

   The line `pkg-disabled postinstall executed` should NOT be present.

3. For comparison, you can temporarily enable scripts for all packages:

   * Open `.yarnrc.yml` and change:

     ```yaml
     enableScripts: true
     ```

   * Remove log and node_modules:

     ```bash
     rm -rf node_modules postinstall.log
     ```

   * Run again:

     ```bash
     yarn install
     cat postinstall.log
     ```

   Now the expected output is:

   ```text
   pkg-disabled postinstall executed
   sharp postinstall executed
   ```

   This means with `enableScripts: true` both postinstall scripts run, while with `enableScripts: false` only `sharp` runs because it has `"built": true` explicitly set in `dependenciesMeta`.
