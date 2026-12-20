# Link this project to GitHub

This folder is already a Git repo. It already points at GitHub. Sign in with `eduardourzua2088@gmail.com` before you push.

## Current setup

| Item | Value |
|---|---|
| Local folder | `/home/eduardo/code/ai-partner` |
| Branch | `design/consulting-kit` |
| Remote name | `origin` |
| Remote repo | `https://github.com/MrCocaCola2088/ai-partner` |
| GitHub login | `eduardourzua2088@gmail.com` |

Check that anytime:

```bash
cd ~/code/ai-partner
git status
git remote -v
gh auth status
```

## Sign in

```bash
gh auth logout
gh auth login
```

Choose GitHub.com and HTTPS. Log in with `eduardourzua2088@gmail.com`.

## Path 1: publish to `MrCocaCola2088/ai-partner`

Use this if that GitHub account belongs to `MrCocaCola2088/ai-partner`, or if the repo owner adds `eduardourzua2088@gmail.com` as a collaborator with **Write** access.

1. Push the branch:

```bash
cd ~/code/ai-partner
git push -u origin HEAD
```

Use a space: `git push -u origin HEAD`.

2. Confirm the branch is on GitHub:

```bash
git status -sb
```

You should see `design/consulting-kit` at:

https://github.com/MrCocaCola2088/ai-partner/tree/design/consulting-kit

3. Optional: open a pull request into `main`:

```bash
gh pr create --base main --head design/consulting-kit --title "Consulting homepage, industry pages, and language switching" --body "Adds the redesigned homepage, extra industry landings, automatic language selection, and local run instructions."
```

## Path 2: create `ai-partner` on the account for `eduardourzua2088@gmail.com`

Use this if you want a new repo on the GitHub account for that email.

1. Create the repo:

```bash
gh repo create ai-partner --public --source=. --remote=mine
```

If the repo already exists on that account, add the remote instead. Replace `YOUR-GITHUB-USERNAME` with the username shown after you log in:

```bash
git remote add mine https://github.com/YOUR-GITHUB-USERNAME/ai-partner.git
```

2. Push both branches:

```bash
git push -u mine main
git push -u mine design/consulting-kit
```

3. Confirm:

```bash
git remote -v
gh repo view --web
```

## If a push still fails

```bash
gh auth status
gh api repos/MrCocaCola2088/ai-partner --jq .permissions
```

`push: true` means the login for `eduardourzua2088@gmail.com` can publish. `push: false` means that account still needs write access, or you should use Path 2.
