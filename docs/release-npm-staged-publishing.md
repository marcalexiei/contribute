# Staged publishing

With [staged publishing](https://docs.npmjs.com/staged-publishing), CI uploads a new version to npm,
but nobody can install it until a maintainer approves it with 2FA.

It builds on [Changesets](./release-changesets.md) and [Trusted publishing](./release-npm-trusted-publishing.md).

## Release a new version

### 1. Merge the release pull request

Merge the `chore: release` pull request.\
The `Release` workflow builds the packages and stages the new versions on npm.

### 2. Approve the versions on npm

::: code-group

```shell [npm]
npm stage list
npm stage approve <stage-id>
```

```shell [pnpm]
# without an id, pick the versions from a list
pnpm stage approve
```

:::

You can also use the **Staged Packages** tab in your npm account settings.

> [!IMPORTANT]
> In a monorepo, approve a package before the ones that depend on it,
> or approve them all together.

To check a version before approving it:

```shell
npm stage view <stage-id>
npm stage download <stage-id>
```

### 3. Run the `Release Tags` workflow

Run it by hand from the **Actions** tab, or with the GitHub CLI:

```shell
gh workflow run release-tags.yml
```

It creates the tags and the GitHub releases, then comments on the released pull requests and issues.\
While a version is still waiting for approval, it creates nothing:
approve it, then run the workflow again.

> [!TIP]
> Tags go on the commit each package was built from,
> so you can merge other pull requests before running it.

## Set up a repository

### Requirements

| Tool              | Minimum version                   |
| ----------------- | --------------------------------- |
| `@changesets/cli` | `3.1.0`                           |
| `pnpm`            | `11.3.0`                          |
| `npm`             | `11.15.0`, with Node.js `22.14.0` |

The npm account that approves the versions needs 2FA enabled.

### Changesets

Enable staging in `.changeset/config.json`:

```json
{
  "stagedPublishing": true
}
```

To skip staging once, run `changeset publish --no-stage`.

### Trusted publisher

Each package needs a trusted publisher that can stage, but not publish:

```shell
npm trust github <package> \
  --repo <owner>/<repo> \
  --file release.yml \
  --env release-npm \
  --allow-stage-publish
```

On the npm website, it is in the package settings, under **Trusted publishing**:
leave direct publishing with `npm publish` disabled.

> [!WARNING]
> The package must already exist on npm.\
> Publish its first version from your machine, with `changeset publish --no-stage`.

### GitHub environment

Create a `release-npm` environment with the credentials of the GitHub App
that opens the release pull request and creates the tags:

- `RELEASE_HELPER_APP_ID`, as a variable
- `RELEASE_HELPER_PRIVATE_KEY`, as a secret

### Workflows

Copy both workflows from `stylelint-doc-generator`:

- [`release.yml`](https://github.com/marcalexiei/stylelint-doc-generator/blob/main/.github/workflows/release.yml)
  runs on every push to `main`
- [`release-tags.yml`](https://github.com/marcalexiei/stylelint-doc-generator/blob/main/.github/workflows/release-tags.yml)
  runs by hand, after the approval

`release.yml` starts with the `prepare` job, which decides what the push needs:

- `prepare` always runs. It builds and packs the packages, without any credentials.
- `version` runs when there are changesets.
  It opens or updates the release pull request, with the GitHub App token.
- `stage` runs when a version is not on npm yet.
  It uploads the packed tarballs, with the npm OIDC token.

The build never runs next to a credential.

`release-tags.yml` uses
[`changeset-tag-approved-releases`](https://github.com/marcalexiei/github-actions/tree/main/changeset-tag-approved-releases)
to create the tags and the releases.
Run it with `dry-run` to list what it would create.

## References

- [Staged publishing for npm packages](https://docs.npmjs.com/staged-publishing)
- [`npm stage`](https://docs.npmjs.com/cli/commands/npm-stage)
- [`pnpm stage`](https://pnpm.io/cli/stage)
- [`npm trust`](https://docs.npmjs.com/cli/commands/npm-trust)
- [Automating Changesets](https://changesets.dev/guide/automating)
