# Changesets

Versions and changelogs are managed with [Changesets](https://changesets.dev).

## Add a changeset

When a pull request changes something for the users of a published package, add a changeset to it:

```shell
pnpm changeset
```

1. Select the packages that changed.
2. Select the version bump: `major` for a breaking change, `minor` for a feature, `patch` for a fix.
3. Write a short summary: it becomes the changelog entry.
4. Commit the file created in `.changeset`.

> [!NOTE]
> Some repositories also require the summary to follow the [commit rules](./commit-rules.md):
> there, `pnpm lint:changesets` checks it.

## Release a new version

The `Release` workflow runs on every push to `main`:

1. When there are changesets, it opens or updates the `chore: release` pull request,
   with the new versions and changelogs.
2. When that pull request is merged, it publishes the new versions to npm,
   then creates the tags and the GitHub releases.

Some repositories stage the new versions instead, and a maintainer approves them on npm:
see [Staged publishing](./release-npm-staged-publishing.md).

## How the workflow is secured

- A GitHub App opens the release pull request and pushes the tags, instead of a personal token.\
  The default `GITHUB_TOKEN` is not enough: CI does not run on the pull requests it opens.\
  [`changesets-action-playground-app`](https://github.com/marcalexiei/changesets-action-playground-app)
  shows how to set it up.
- Packages are published with [Trusted publishing](./release-npm-trusted-publishing.md),
  so there is no npm token to leak.
- Only one release runs at a time.

## References

- [Changesets](https://changesets.dev)
- [Changesets action](https://github.com/changesets/action)
