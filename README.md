import pypandoc

content = r"""# CourseHub CLI — Project & npm Publishing Guide

## 1. Project overview

**Package name:** `coursehub-cli`  
**CLI command:** `coursehub`  
**Current intended release:** `1.0.0`  
**Package visibility:** Public  
**Runtime:** Node.js  
**Module system:** ES Modules

CourseHub CLI is a command-line application for managing courses. Its planned commands are:

- `add` — add a course.
- `list` — list saved courses.
- `search` — search for courses.
- `update` — update a course.
- `delete` — delete a course.
- `stats` — show course statistics.

## 2. Project structure

Recommended structure:

```text
coursehub-cli/
├── .github/
│   └── workflows/
│       └── publish.yml
├── src/
│   ├── index.js
│   ├── prompts/
│   │   └── course.prompt.js
│   └── services/
│       └── course.service.js
├── data/
│   └── courses.json
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The `data/courses.json` file is local application data. Do not include private or personal course data in the published package. The npm package currently contains the four files reported by `npm pack --dry-run`: `package.json`, `src/index.js`, `src/prompts/course.prompt.js`, and `src/services/course.service.js`.

## 3. package.json checklist

The package should use ES Modules and expose the CLI executable:

```json
{
  "name": "coursehub-cli",
  "version": "1.0.0",
  "description": "A command-line application for managing courses, tracking progress, and viewing statistics.",
  "type": "module",
  "main": "src/index.js",
  "bin": {
    "coursehub": "src/index.js"
  },
  "files": ["src/"],
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  },
  "keywords": ["cli", "nodejs", "course-management", "commander", "inquirer"],
  "license": "MIT",
  "dependencies": {
    "chalk": "^6.0.1",
    "commander": "^15.1.0",
    "inquirer": "^16.0.2"
  },
  "devDependencies": {
    "@types/node": "^26.6.12",
    "nodemon": "^3.1.14"
  }
}
```

Keep any additional fields already needed by the project, such as `author`. Check the installed package versions and preserve the project's working dependency versions.

The first line of `src/index.js` must be the executable shebang:

```js
#!/usr/bin/env node
```

Make sure `src/index.js` is executable as the CLI entry point and that the `bin` field remains in the package metadata after npm fixes or packs the package.

> Note: npm previously warned that it removed `bin[coursehub]` while correcting `package.json`. Do not assume the command will work just because the package uploads. Verify the packed metadata and test the installed command. If `npm pkg fix` removes the `bin` entry, inspect the resulting `package.json` before publishing.

## 4. Local testing before publishing

Run these commands from the project root:

```bash
npm install
npm start -- --help
npm start -- list
npm pack --dry-run
```

Check the `npm pack --dry-run` output. It should contain the files required at runtime and should not contain secrets, `.env` files, private data, or unnecessary development files.

After confirming the `bin` metadata, you can test the package locally:

```bash
npm pack
npm install -g ./coursehub-cli-1.0.0.tgz
coursehub --help
```

The generated `.tgz` filename may differ if the package version changes.

## 5. npm account security and publishing access

The npm account must be authorized to publish the package.

The package settings page includes:

- **Package access:** `public`
- **Publishing access:** choose the most restrictive option appropriate for your workflow.
- **Trusted Publisher:** optional OIDC connection for publishing from a supported CI/CD provider.

Recommended publishing access for a package using trusted publishing:

**Require two-factor authentication and disallow bypass 2fa tokens**

This is the more restrictive option. It prevents publishing with tokens that bypass two-factor authentication. Trusted Publisher publishing through OIDC is compatible with the publishing access options described by npm.

Do not share one-time passwords, recovery codes, QR codes, security keys, or access tokens with anyone.

## 6. What is an Authenticator and OTP?

An authenticator is an app or configured authentication method that generates or approves a second verification factor. A time-based one-time password (OTP) is usually a short numeric code that changes frequently.

A security key or platform authenticator (for example, a supported Windows Hello setup) is another possible 2FA method. Follow the method actually configured on the npm account. Do not assume that a six-digit code is available if the account was configured with a security key.

If npm asks for an OTP, use the current code from the authenticator linked to the npm account. Never paste the code into chat or commit it to a repository.

## 7. What is Trusted Publisher?

Trusted Publisher uses OpenID Connect (OIDC) to establish trust between an npm package and a CI/CD workflow. With GitHub Actions, the workflow can request a short-lived identity token and publish to npm without storing a long-lived npm publishing token in GitHub Secrets.

Trusted Publisher is optional. You do not need to configure it to publish manually from your computer.

### Before creating the connection

1. Create a GitHub repository, or use the existing repository for this project.
2. Push the CourseHub CLI source code to that repository.
3. Add the publishing workflow file at exactly:

   `.github/workflows/publish.yml`

4. Make sure the workflow exists on GitHub before creating the Trusted Publisher connection in npm.

### npm Trusted Publisher fields

When selecting **GitHub Actions**, use:

| npm field            | Value                                                     |
| -------------------- | --------------------------------------------------------- |
| Publisher            | GitHub Actions                                            |
| Label                | `CourseHub CLI Publishing` (optional)                     |
| Organization or user | Your exact GitHub username or organization                |
| Repository           | Your exact repository name                                |
| Workflow filename    | `publish.yml`                                             |
| Environment name     | Leave blank unless the workflow uses a GitHub environment |

The organization/user and repository values must match the actual GitHub repository exactly. The workflow filename is the filename only, not the full `.github/workflows/` path.

**Important:** npm warns that the Trusted Publisher connection cannot be edited after creation. The provider and required fields are fixed. If they are wrong, the connection must be deleted and recreated. Verify every field before selecting **Set up connection**.

### Allowed actions

The npm page indicates that `npm stage publish` is always allowed and asks whether the publisher can also publish directly or manage dist-tags. Choose only the permissions needed for the intended release workflow. For a normal release workflow, direct publishing may be needed. Do not enable extra permissions without a reason.

## 8. Example GitHub Actions workflow

Create `.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  release:
    types: [published]
  workflow_dispatch:

permissions:
  contents: read
  id-token: write

jobs:
  publish:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          registry-url: https://registry.npmjs.org

      - name: Install dependencies
        run: npm ci

      - name: Verify package
        run: npm pack --dry-run

      - name: Publish package
        run: npm publish --access public
```

This is a starting example. Check npm's current trusted-publishing documentation and the GitHub Actions requirements before using it in production. The workflow must run from the exact repository and filename configured in npm. The `id-token: write` permission is required for OIDC.

Do not add an `NPM_TOKEN` secret when using OIDC trusted publishing. If the workflow fails, inspect the GitHub Actions log and npm's trusted-publishing requirements.

## 9. Publishing manually from the computer

Manual publishing is separate from Trusted Publisher. From the project directory:

```bash
npm whoami
npm pack --dry-run
npm publish --access public
```

If npm requests an OTP, provide the current OTP using the prompt or:

```bash
npm publish --access public --otp=YOUR_CURRENT_OTP
```

Replace the placeholder locally. Never share the actual OTP.

A successful publish should finish without an npm error and should show the published package/version. An `E403` message about two-factor authentication or granular access tokens means npm has not accepted the publishing authorization. An `EOTP` message means the supplied OTP was missing, incorrect, or expired.

## 10. Versioning

npm does not allow overwriting an already published version. Before publishing a new release, update the version:

```bash
npm version patch
```

This changes `1.0.0` to `1.0.1`. Other common commands:

```bash
npm version minor
npm version major
```

- `patch`: bug fixes, for example `1.0.0` → `1.0.1`.
- `minor`: backward-compatible features, for example `1.0.0` → `1.1.0`.
- `major`: breaking changes, for example `1.0.0` → `2.0.0`.

Commit and push the version change if you are using GitHub Actions. If your workflow publishes on GitHub Releases, create a release after pushing the version tag.

## 11. Verify the package after publishing

Check package metadata:

```bash
npm view coursehub-cli
npm view coursehub-cli version
```

Install globally and test:

```bash
npm install -g coursehub-cli
coursehub --help
```

If installation succeeds but `coursehub` is not recognized, check the `bin` field in the published package and confirm that the CLI entry file has the shebang.

## 12. Current status and next steps

Based on the project setup discussed so far:

- Package name: `coursehub-cli`.
- npm package visibility: Public.
- npm account: signed in as `omarehab262`.
- Local project contains `src/index.js`, `src/prompts/course.prompt.js`, and `src/services/course.service.js`.
- The project uses Commander, Inquirer, and Chalk.
- The npm publish attempts previously failed with `E403` because npm required an accepted 2FA method or an appropriately configured granular token.
- A later attempt with `--otp=100100` failed with `EOTP`; that code was not accepted. Do not reuse it.
- npm also warned that it removed the `bin[coursehub]` entry while auto-correcting `package.json`. This must be resolved and verified before relying on the global `coursehub` command.
- The npm package page was later observed showing `0.0.0-stage` as a public staged version. This is not confirmation that the intended `1.0.0` release has been published. Check the current npm package versions before proceeding.

### Recommended order

1. Confirm the intended version in the local `package.json`.
2. Fix and verify the `bin` entry and the shebang in `src/index.js`.
3. Run `npm pack --dry-run` and inspect the package contents.
4. Create or identify the GitHub repository.
5. Add `.github/workflows/publish.yml` and push it to GitHub.
6. Configure the npm Trusted Publisher fields to match the repository and workflow exactly.
7. Review the irreversible Trusted Publisher connection details before saving.
8. Publish through the configured GitHub Actions workflow.
9. Verify the published version with `npm view coursehub-cli`.
10. Install globally and test `coursehub --help`.

## 13. Useful official documentation

- npm documentation: https://docs.npmjs.com/
- npm trusted publishers: https://gh.io/npm-docs-trusted-publishers
- GitHub Actions documentation: https://docs.github.com/en/actions
- npm package page: https://www.npmjs.com/package/coursehub-cli

---

**Security reminder:** Never put npm passwords, OTPs, recovery codes, private keys, or publishing tokens in source code, README files, Git commits, screenshots, or public chat messages.
"""

output_path = "/mnt/data/coursehub-cli-publishing-guide.md"
pypandoc.convert_text(content, "md", format="md", outputfile=output_path, extra_args=["--standalone"])
print(output_path)
