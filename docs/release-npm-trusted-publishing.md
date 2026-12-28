# Trusted publishing

Packages are published with [Trusted Publishing](https://docs.npmjs.com/trusted-publishers),
so the repository needs no `NPM_TOKEN`.

It requires:

- `npm` `>= 11.5.1` and Node.js `>= 22.14.0`
- a GitHub-hosted runner
- the `id-token: write` permission on the job that publishes

> [!CAUTION]
> Before publishing, [enable it for the package](./release-npm-staged-publishing.md#trusted-publisher).
>
> Yes, I forget to do that 😅.
