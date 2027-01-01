# Renovate and Dependabot

[Renovate](https://docs.renovatebot.com) opens the pull requests that update dependencies,
security fixes included.\
[Dependabot](https://docs.github.com/en/code-security/dependabot) only reports the vulnerable ones.

## Shared preset

Repositories extend the
[preset in `configs`](https://github.com/marcalexiei/configs/blob/main/renovate-preset.json5)
from `.github/renovate.json5`, and add their own `packageRules` when they need to:

```json5
{
  $schema: 'https://docs.renovatebot.com/renovate-schema.json',

  extends: ['github>marcalexiei/configs:renovate-preset.json5'],
}
```

Updates arrive on the 1st of the month, once a version is 7 days old.\
Security fixes skip both limits.

> [!NOTE]
> A few repositories, such as `parla`, have a full configuration instead of the preset.

## Set up a repository

1. Add `.github/renovate.json5`, and delete `.github/dependabot.yml`

2. Let Renovate reach the repository:
   - `marcalexiei/*`: give the [Renovate GitHub App](https://github.com/apps/renovate) access to it
   - `parlajs/*`: add it to both lists in the
     [shared workflow](https://github.com/parlajs/.github/blob/main/.github/workflows/renovate.yml)
   - `stats-forge/*`: add a `renovate.yml` workflow, which also writes the changesets

3. In the **Advanced Security** settings, turn Dependabot alerts on and security updates off
   (the organizations already do it)

## Indirect dependencies

Renovate does not open security pull requests for them. Update the lockfile by hand,
or add an override in `pnpm-workspace.yaml` if the parent package does not allow the fixed version:

```shell
pnpm update <package>
```
