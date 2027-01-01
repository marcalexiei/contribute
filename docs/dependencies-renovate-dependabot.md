# Renovate and Dependabot

[Renovate](https://docs.renovatebot.com) opens the pull requests that update dependencies.\
[Dependabot](https://docs.github.com/en/code-security/dependabot) only reports the vulnerable ones.

| Task                           | Tool              | Where it is configured              |
| ------------------------------ | ----------------- | ----------------------------------- |
| Update dependencies            | Renovate          | `.github/renovate.json5`            |
| Report vulnerable dependencies | Dependabot alerts | GitHub settings                     |
| Fix vulnerable dependencies    | Renovate          | nothing to add, it reads the alerts |

Dependabot security updates are off, otherwise both tools would open a pull request for the same fix.

## Shared preset

Repositories extend
[`renovate-preset.json5`](https://github.com/marcalexiei/configs/blob/main/renovate-preset.json5),
from the `configs` repository:

```json5
// .github/renovate.json5
{
  $schema: 'https://docs.renovatebot.com/renovate-schema.json',

  extends: ['github>marcalexiei/configs:renovate-preset.json5'],
}
```

With the preset:

- updates arrive on the 1st of the month
- a version must be at least 7 days old, except for my own packages
- related packages share a pull request, such as `eslint` and its plugins
- GitHub Actions are pinned to a commit SHA
- `@types/node` stays on its current major, to match the Node.js version in `.nvmrc`
- pull requests are rebased only when they have conflicts
- there is no Dependency Dashboard issue

Security fixes skip both the schedule and the 7 days.

The pull request titles follow the [commit rules](./commit-rules.md):

| Update                   | Title prefix      |
| ------------------------ | ----------------- |
| Dependencies             | `build(deps)`     |
| Development dependencies | `build(deps-dev)` |
| GitHub Actions           | `ci(deps)`        |

### Change the rules of a repository

Add `packageRules` after `extends`. When two rules set the same option, the last one wins,
so the rules of the repository override the preset:

```json5
{
  extends: ['github>marcalexiei/configs:renovate-preset.json5'],

  packageRules: [{ matchPackageNames: ['react', '@types/react'], groupName: 'react' }],
}
```

> [!NOTE]
> A few repositories, such as `parla` and `github-stats-forge`, have a full configuration
> instead of the preset, with npm updates twice a week and automerge.

## Where Renovate runs

| Repositories                      | Renovate runs from                           |
| --------------------------------- | -------------------------------------------- |
| `marcalexiei/*`                   | the [Renovate GitHub App][app]               |
| `parlajs/*`, except `parla`       | one [workflow][parlajs] in `parlajs/.github` |
| `parla`                           | its own `renovate.yml` workflow              |
| `stats-forge/*`, except `.github` | a `renovate.yml` workflow in each repository |

[app]: https://github.com/apps/renovate
[parlajs]: https://github.com/parlajs/.github/blob/main/.github/workflows/renovate.yml

`parla` and `stats-forge` need their own workflows because Renovate also writes a changeset there,
when an update reaches a published package.
This uses `postUpgradeTasks`, which the GitHub App blocks by default.

The workflows run every day, so security fixes do not wait for the next scheduled update.

## Set up a repository

1. Add `.github/renovate.json5` with the shared preset, and delete `.github/dependabot.yml`

2. Let Renovate reach the repository:
   - `marcalexiei/*`: give the Renovate GitHub App access to it
   - `parlajs/*`: add it to `repositories` and `RENOVATE_REPOSITORIES`
     in the `parlajs/.github` workflow

3. In the repository settings, under **Advanced Security**, turn Dependabot alerts on
   and Dependabot security updates off.\
   In `parlajs` and `stats-forge` the organization already does it.

## Vulnerabilities in indirect dependencies

Renovate opens security pull requests only for the packages listed in `package.json`.\
When an alert is about an indirect dependency, update the lockfile by hand:

```shell
pnpm update <package>
```

If the parent package does not allow the fixed version, add an override in `pnpm-workspace.yaml`.

`parla` also refreshes its whole lockfile twice a week, with `lockFileMaintenance`.

## References

- [Renovate configuration options](https://docs.renovatebot.com/configuration-options/)
- [Renovate shared presets](https://docs.renovatebot.com/config-presets/)
- [Dependabot alerts](https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts)
