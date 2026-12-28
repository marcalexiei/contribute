# pnpm and nvm setup

This repository uses:

- `node` via [`nvm`](https://github.com/nvm-sh/nvm)
- `pnpm` as package manager via [`corepack`](https://github.com/nodejs/corepack)

---

1. Install `nvm`, following [its instructions](https://github.com/nvm-sh/nvm#installing-and-updating)

2. Install and use the Node.js version of the project (it is in the `.nvmrc` file)

   ```shell
   nvm install
   ```

3. Install and enable `corepack` (no longer bundled with Node.js from v25)

   ```shell
   npm install -g corepack
   corepack enable
   ```

4. Install the `pnpm` version of the project (it is in the `package.json` file)

   ```shell
   corepack install
   ```

5. Install the dependencies

   ```shell
   pnpm install
   ```
