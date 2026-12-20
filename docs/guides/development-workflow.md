# Development workflow

[Documentation index](../index.md) · [Architecture and repository layout](../architecture/architecture.md)

This guide describes how work moves from a GitHub Issue to a reviewed change. The commands assume the team has initialized the branches. Local services, test commands, and CI checks are available only after their configuration is added; follow the current README rather than assuming they already run.

## Branches and ownership

| Branch | Purpose |
| --- | --- |
| `main` | Stable, approved changes. |
| `staging` | Integration and release checks before promoting to `main`. |
| `develop` | Integration branch for day-to-day feature PRs. |
| `feature/<short-name>` | One change developed from the latest `develop`. |

**Day-to-day route:** `feature/*` → PR into `develop`. One teammate reviews the PR, and required checks must pass before merge. The project lead handles promotion from `develop` to `staging`, then `staging` to `main`. After the initial repository setup, use PRs rather than pushing directly to the shared branches. Documentation changes follow the same branch flow as code.

### PR branch policy

The [PR branch policy check](../../.github/workflows/pr-branch-policy.yml) reports a failed check when a pull request targets a shared branch from an invalid source.

| Target (base) | Allowed source (head) |
| --- | --- |
| `develop` | Any branch, including a fork branch. |
| `staging` | `develop` in this repository. |
| `main` | `staging` or `hotfix/<short-name>` in this repository. |

A fork branch named `develop`, `staging`, or `hotfix/...` does not qualify for a promotion. The workflow runs on pull request events, has no token permissions, and does not check out PR code. This check is advisory: review any PR that changes the workflow itself. It reports a failing check, but it does not prevent opening a PR. To enforce merging only on a passing result, roll out the workflow to the default branch and configure and verify the required check on `main` and `staging`. Direct pushes are controlled separately by branch protection.

## 1. Pick up an Issue

- Confirm the expected behavior and acceptance criteria in the Issue before editing.
- Being assigned an Issue does not mean it has started. When you pick it up, leave a short acknowledgment and move it to **In progress** if the team is using a project board.
- Example: **Save latest taught chapter.** An instructor selects Chapter 3, saves, then refreshes. Chapter 3 is still selected.

## 2. Start from the latest develop

Clone once if you do not already have a local checkout:

```sh
git clone https://github.com/diilanofficial2002/AI-Learning-Ecosystem.git
cd AI-Learning-Ecosystem
```

For each new Issue, check for unfinished changes, switch to the integration branch, update it, then create a feature branch:

```sh
git status
git switch develop
git pull --ff-only
git switch -c feature/taught-chapter
```

If `develop` does not exist yet, wait for initial setup. If the pull refuses to fast-forward or you have unrelated uncommitted changes, stop and coordinate; do not discard work or force-push to a shared branch.

## 3. Implement and test

- Follow the [architecture and folder map](../architecture/architecture.md#repository-layout). Ask before broadening the Issue, changing a shared API or schema, or adding a new dependency.
- If `AGENTS.md` exists, read it and ask the coding agent to follow it. Give the agent the Issue and its acceptance criteria. You still own the changes: read the diff and verify the result.
- Once local Compose configuration exists, start it from the repository root using the README. Use the documented environment template if provided. Never commit local secrets, personal editor settings, or real student data.
- Add or update **unit tests** for changed behavior and meaningful edge cases. Then try the acceptance criteria through the running system when applicable. A documentation-only change does not need new unit tests; verify the Markdown links and rendering instead.
- Run the relevant tests listed in the README. Record the actual commands and outcomes. If a check did not run, say why; do not report it as passed.

### Code comments

Prefer clear names and readable code. If a comment is necessary, keep it to one short line that explains why the code does something non-obvious. Do not add multi-line comment blocks or several consecutive comments to narrate obvious code. Put longer rationale in the linked documentation or the PR.

## 4. Open a pull request into develop

### Local commits and push approval

- Agents may create local commits for the assigned work on the agreed local branch without asking separately. Review the staged diff and leave unrelated changes out of the commit.
- Agents must ask the user and receive explicit approval before any push. State which remote branch and commits would be pushed. Permission to commit locally is not permission to push. The shared-branch rules above still apply.

### Commit messages

Use `type: short description` in English. Start the description with a verb, describe what changed, and keep one logical change per commit.

- `feat: save taught chapter` for a feature.
- `fix: prevent duplicate grades` for a bug fix.
- `docs: explain grading workflow` for a documentation change.

```sh
git status
git add -- path/to/changed-file
git commit -m "feat: save taught chapter"
git push -u origin feature/taught-chapter
```

Replace the example path and branch name with your own. In GitHub, set **base: develop** and **compare: your feature branch**. Link the Issue, summarize what changed, and list what you tested. Ask one teammate to review; move the Issue to **In review** if using a board.

When GitHub Actions is configured, it runs the configured checks, including unit tests, on PR updates. If a check fails, read its log, fix the issue on the same feature branch, and push again. Merge only after review and the required checks pass. The project lead coordinates the later promotion steps.

## Maintainer folders advisory check

The [Maintainer paths check](../../.github/workflows/deploy-folder-check.yml) runs when a pull request targets develop. It reports a failed check if a PR opened by anyone other than diilanofficial2002 changes deploy/ or .github/, including files renamed into or out of either directory. It uses the PR opener's GitHub account, not individual commit authors. It does not deploy, require approval, or block merges by itself. Leave it optional in branch settings. Review changes to the check itself directly: a PR can change the pull_request workflow that evaluates it. The workflow reads changed-file metadata only and does not run code from the PR. If PRs come from a private fork, allow read-only fork PR workflows in the repository's Actions settings.

## Shared PR CI

[Project CI](../../.github/workflows/ci.yml) runs when a pull request targets develop, including when new commits are pushed to that PR. It checks the proposed merge for whitespace errors and runs web unit tests once the web app exists. The initial web PR must include package.json, package-lock.json, actual unit tests, and a non-watch npm test script in apps/web. CI uses Node.js 22, npm ci, then npm test. Contributors do not need to edit the workflow for each new test. Until the web app exists, the run summary explicitly says that no web tests ran.

API and AI Service test jobs will be added when those components have working test commands. This CI does not deploy or change branch protection settings.
