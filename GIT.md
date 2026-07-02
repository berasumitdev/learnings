# Git & GitHub — Interview & Daily-Use Notes

A practical reference of Git/GitHub commands and concepts a software engineer uses daily, plus the conceptual questions that come up in interviews.

---

## 1. Core Concepts

- **Working directory** → files you're editing.
- **Staging area (index)** → files marked to go into the next commit (`git add`).
- **Repository (.git)** → committed history, stored as a DAG (directed acyclic graph) of commit objects.
- **HEAD** → pointer to the current branch's latest commit (or a specific commit if "detached").
- **Branch** → a movable pointer to a commit. Cheap because it's just a 41-byte ref file.
- **Commit** → snapshot of the whole tree + metadata (author, message, parent commit(s), hash). Not a diff, though Git computes diffs on the fly for display.
- **Remote** → a named reference to another copy of the repo (e.g., `origin`).

Git objects (good interview topic):
| Object | Purpose |
|---|---|
| `blob` | file contents |
| `tree` | directory listing (maps names → blobs/trees) |
| `commit` | snapshot pointer + parent(s) + metadata |
| `tag` | named pointer to a commit (annotated tags are objects too) |

---

## 2. Setup & Config

```bash
git init                              # create a new repo
git clone <url>                       # copy a remote repo locally
git clone --depth 1 <url>             # shallow clone (faster, no full history)

git config --global user.name "Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --list                     # show effective config
git config --global core.editor "vim" # set default editor
```

---

## 3. Daily Workflow

```bash
git status                 # what's changed / staged / untracked
git diff                   # unstaged changes vs last commit
git diff --staged          # staged changes vs last commit
git diff HEAD~1 HEAD       # diff between two commits
git diff branch1..branch2  # diff between branches

git add <file>              # stage a file
git add -p                  # interactively stage hunks (great for clean commits)
git add -A                  # stage everything (new/modified/deleted)

git commit -m "message"
git commit -am "message"    # add + commit tracked files (skips new/untracked)
git commit --amend          # edit the last commit (message and/or contents)
git commit --amend --no-edit  # add staged changes to last commit, keep message

git log                     # full history
git log --oneline --graph --all   # compact visual history (very useful)
git log -p <file>           # history of a file with diffs
git log -S"searchTerm"      # find commits that added/removed a string (pickaxe)
git show <commit>           # show a commit's diff
git blame <file>            # who changed each line, and when
```

---

## 4. Branching & Merging

```bash
git branch                     # list local branches
git branch -a                  # list all (local + remote)
git branch <name>              # create branch
git checkout <name>            # switch branch
git checkout -b <name>         # create + switch
git switch <name>              # modern equivalent of checkout for branches
git switch -c <name>           # modern equivalent of checkout -b

git branch -d <name>           # delete branch (safe, only if merged)
git branch -D <name>           # force delete branch

git merge <branch>             # merge branch into current branch
git merge --no-ff <branch>     # force a merge commit (preserves branch history)
git merge --abort              # bail out of a conflicted merge

git rebase <branch>            # replay current branch's commits on top of <branch>
git rebase -i HEAD~5           # interactive rebase: squash/reword/reorder/drop last 5 commits
git rebase --continue          # after resolving a conflict during rebase
git rebase --abort             # cancel the rebase, restore original state
```

**Merge vs Rebase (classic interview question):**
- `merge` preserves true history and creates a merge commit; non-destructive but can clutter history.
- `rebase` rewrites commit history to create a linear log; cleaner but **never rebase commits that have been pushed/shared** since it changes hashes.
- Rule of thumb: rebase local/feature branches before pushing; merge when integrating shared/public branches.

---

## 5. Undoing Things

```bash
git restore <file>              # discard unstaged changes to a file (safe)
git restore --staged <file>     # unstage a file (keep working dir changes)
git checkout -- <file>          # old syntax for discarding unstaged changes

git reset --soft HEAD~1         # undo last commit, keep changes staged
git reset --mixed HEAD~1        # undo last commit, keep changes unstaged (default)
git reset --hard HEAD~1         # undo last commit AND discard changes (destructive!)

git revert <commit>             # create a new commit that undoes <commit> (safe for shared history)
git revert -n <commit>          # revert without auto-committing (stage changes only)

git clean -fd                   # remove untracked files/dirs (careful — irreversible)
git clean -nfd                  # dry run first, always do this before -fd

git reflog                      # history of HEAD movements — lifesaver for "I lost a commit"
git reset --hard <sha-from-reflog>  # recover a "lost" commit
```

**`reset` vs `revert` (classic interview question):**
- `reset` moves the branch pointer and rewrites history — destructive on shared branches.
- `revert` adds a new commit that undoes changes — safe for shared/pushed branches.

---

## 6. Stashing

```bash
git stash                      # save uncommitted changes, revert working dir to clean
git stash -u                   # also stash untracked files
git stash list                 # see all stashes
git stash pop                  # apply latest stash and remove it from stash list
git stash apply                # apply latest stash but keep it in the list
git stash apply stash@{2}      # apply a specific stash
git stash drop stash@{2}       # delete a specific stash
git stash show -p stash@{0}    # view diff of a stash
```

---

## 7. Remote Operations

```bash
git remote -v                       # list remotes
git remote add origin <url>         # add a remote
git remote set-url origin <url>     # change remote URL

git fetch                           # download remote refs/objects, don't merge
git fetch --all --prune             # fetch all remotes, remove stale remote-tracking branches

git pull                            # fetch + merge
git pull --rebase                   # fetch + rebase (avoids merge commits for simple updates)

git push                            # push current branch
git push -u origin <branch>         # push + set upstream tracking (only needed once)
git push origin --delete <branch>   # delete a remote branch
git push --force-with-lease         # safer force-push (fails if remote has new commits you don't have)
git push --force                    # force-push (dangerous — can overwrite others' work)
```

**`--force` vs `--force-with-lease`:** always prefer `--force-with-lease` — it refuses to overwrite the remote if someone else pushed since your last fetch.

---

## 8. Inspecting & Comparing

```bash
git show <branch>:<path>        # view file contents at a specific ref
git ls-files                    # list tracked files
git shortlog -sn                # commit count per author
git tag                         # list tags
git tag v1.0.0                  # create lightweight tag
git tag -a v1.0.0 -m "message"  # create annotated tag (recommended — stores metadata)
git push origin v1.0.0          # push a single tag
git push origin --tags          # push all tags
git describe --tags             # nearest tag + commits since
```

---

## 9. Resolving Merge Conflicts

1. Git marks conflicts inline:
   ```
   <<<<<<< HEAD
   your changes
   =======
   incoming changes
   >>>>>>> branch-name
   ```
2. Edit file to the correct final content, remove markers.
3. `git add <file>` to mark resolved.
4. `git commit` (for merge) or `git rebase --continue` (for rebase).
5. Use `git diff` before committing to double-check, and `git merge --abort` / `git rebase --abort` to bail out entirely.

Tools: `git mergetool`, or VS Code's built-in 3-way merge editor.

---

## 10. Cherry-pick, Bisect, Worktree

```bash
git cherry-pick <commit>        # apply a specific commit onto current branch
git cherry-pick <A>..<B>        # apply a range of commits (exclusive of A)
git cherry-pick --continue      # after resolving conflicts

git bisect start                # binary search for the commit that introduced a bug
git bisect bad                  # mark current commit as broken
git bisect good <commit>        # mark a known-good commit
# git checks out midpoint commits; you test and mark good/bad until it finds the culprit
git bisect reset                # end the session

git worktree add ../hotfix main # check out another branch into a separate directory
                                  # (work on two branches simultaneously without stashing)
git worktree list
git worktree remove ../hotfix
```

---

## 11. Submodules (occasional use)

```bash
git submodule add <url> path/to/submodule
git submodule update --init --recursive
git clone --recurse-submodules <url>
```

---

## 12. .gitignore & Cleanup

```bash
# .gitignore examples
node_modules/
.env
*.log
dist/

git rm --cached <file>           # stop tracking a file but keep it on disk
git rm --cached -r <dir>         # same, for a directory
```

If a file is already tracked, adding it to `.gitignore` alone won't untrack it — you must `git rm --cached` it first.

---

## 13. GitHub-Specific Workflow

### Pull Requests
```bash
gh pr create --title "..." --body "..."     # create PR (GitHub CLI)
gh pr list                                  # list open PRs
gh pr checkout 123                          # check out PR #123 locally
gh pr view 123 --web                        # open PR in browser
gh pr merge 123 --squash                    # squash-merge a PR
gh pr diff 123                              # view PR diff
```

### Common GitHub flows
- **Fork & PR** (open source): fork repo → clone fork → add `upstream` remote → branch → PR to upstream.
  ```bash
  git remote add upstream <original-repo-url>
  git fetch upstream
  git merge upstream/main          # keep fork's main in sync
  ```
- **Trunk-based / feature branch flow** (most companies): branch off `main`, small PRs, squash-merge, delete branch after merge.
- **Git flow** (older, heavier): `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` branches.

### GitHub Actions basics
- Config lives in `.github/workflows/*.yml`.
- Triggered by events: `push`, `pull_request`, `schedule`, `workflow_dispatch`.
- Common interview point: difference between **CI** (build/test on every push) and **CD** (auto-deploy on merge to main/tag).

---

## 14. Multiple GitHub Profiles (Work + Personal) on One Machine

Very common real-world setup: one laptop, two GitHub accounts (e.g., `work-username` and `personal-username`), each needs its own SSH key and its own commit identity, without manually swapping keys every time.

### Step 1 — Generate a separate SSH key per account

```bash
ssh-keygen -t ed25519 -C "personal@email.com" -f ~/.ssh/id_ed25519_personal
ssh-keygen -t ed25519 -C "you@work.com"       -f ~/.ssh/id_ed25519_work
```
This gives you 4 files: `id_ed25519_personal`, `id_ed25519_personal.pub`, `id_ed25519_work`, `id_ed25519_work.pub`.

Add each public key to the respective GitHub account: **Settings → SSH and GPG keys → New SSH key**.

### Step 2 — Create SSH "host aliases" in `~/.ssh/config`

```
# Personal account
Host github.com-personal
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_personal
    IdentitiesOnly yes

# Work account
Host github.com-work
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_work
    IdentitiesOnly yes
```
`IdentitiesOnly yes` is important — it stops SSH from trying your default key first and getting the wrong identity.

Test each alias:
```bash
ssh -T git@github.com-personal   # should greet you as your personal username
ssh -T git@github.com-work       # should greet you as your work username
```

### Step 3 — Clone using the host alias instead of `github.com`

```bash
# personal repo
git clone git@github.com-personal:personal-username/repo.git

# work repo
git clone git@github.com-work:work-org/repo.git
```
For an already-cloned repo, fix the remote instead of re-cloning:
```bash
git remote set-url origin git@github.com-work:work-org/repo.git
```
The alias (`github.com-work`) in the URL is what tells SSH which key/identity to use — GitHub itself doesn't care about the alias, only about which public key signed the connection.

### Step 4 — Set the correct name/email per repo (not globally)

Don't rely on a single `git config --global user.email` — it'll leak your personal email into work commits or vice versa. Instead, set it locally per repo:

```bash
cd ~/work/some-repo
git config user.name  "Your Work Name"
git config user.email "you@work.com"

cd ~/personal/some-repo
git config user.name  "Your Personal Name"
git config user.email "personal@email.com"
```

### Step 5 (recommended) — Automate it with `includeIf` in `~/.gitconfig`

Keep all work repos under one folder (e.g. `~/work/`) and all personal repos under another (e.g. `~/personal/`), then let Git switch identity automatically based on path:

```
# ~/.gitconfig
[user]
    name = Your Personal Name
    email = personal@email.com

[includeIf "gitdir:~/work/"]
    path = ~/.gitconfig-work

[includeIf "gitdir:~/personal/"]
    path = ~/.gitconfig-personal
```

```
# ~/.gitconfig-work
[user]
    name = Your Work Name
    email = you@work.com
```

```
# ~/.gitconfig-personal
[user]
    name = Your Personal Name
    email = personal@email.com
```

Now any repo cloned under `~/work/` automatically commits as your work identity, and anything under `~/personal/` uses your personal identity — no manual `git config` per repo, no accidental leaks.

### Quick sanity check whenever something looks wrong

```bash
git config user.email                 # confirm identity used for commits in this repo
git remote -v                         # confirm which host alias (hence which SSH key) is in use
ssh -T git@github.com-work            # confirm which account a given key authenticates as
```

---

## 15. Interview-Style Q&A Cheat Sheet

**Q: What happens during `git commit`?**
Git creates a tree object from the staging area, then a commit object pointing to that tree and to the parent commit(s), then moves the branch ref (and HEAD) to the new commit.

**Q: What's a detached HEAD state?**
HEAD points directly to a commit instead of a branch (e.g., after `git checkout <sha>`). Commits made here aren't on any branch and can be lost unless you create a branch (`git switch -c newbranch`) before switching away.

**Q: How do you squash commits?**
`git rebase -i HEAD~N`, change `pick` to `squash`/`s` for the commits to combine, save, edit final commit message.

**Q: How do you recover a deleted branch?**
`git reflog` to find the last commit SHA of that branch, then `git branch <name> <sha>` or `git checkout -b <name> <sha>`.

**Q: Difference between `fetch` and `pull`?**
`fetch` updates remote-tracking branches only (`origin/main`) without touching your working branch. `pull` = `fetch` + `merge` (or `rebase` with `--rebase`).

**Q: What is a fast-forward merge?**
When the current branch has no divergent commits from the branch being merged, Git just moves the pointer forward — no merge commit is created (unless `--no-ff` is passed).

**Q: How do you find which commit introduced a bug?**
`git bisect` (binary search) or `git log -S"code snippet"` (pickaxe search).

**Q: How do you keep commit history clean before opening a PR?**
Interactive rebase (`rebase -i`) to squash WIP commits, reorder, and reword messages — only on branches not yet shared/pushed to others.

**Q: `.git` folder — what's actually in there?**
`HEAD`, `config`, `objects/` (blobs/trees/commits, content-addressed by SHA), `refs/` (branches & tags), `index` (staging area).

**Q: How does Git detect renames?**
It doesn't store renames explicitly — it detects them heuristically by comparing content similarity between deleted and added blobs (`git diff -M`, default threshold ~50%).

---

## 16. Quick Reference: "I need to..."

| Goal | Command |
|---|---|
| Undo last commit, keep changes | `git reset --soft HEAD~1` |
| Undo last commit, discard changes | `git reset --hard HEAD~1` |
| Undo a pushed commit safely | `git revert <sha>` |
| Rename current branch | `git branch -m new-name` |
| See what changed in a commit | `git show <sha>` |
| Compare two branches | `git diff branchA..branchB` |
| Temporarily shelve work | `git stash` |
| Sync fork with upstream | `git fetch upstream && git merge upstream/main` |
| Combine last 3 commits | `git rebase -i HEAD~3` |
| Apply one commit from another branch | `git cherry-pick <sha>` |
| Find who wrote a line | `git blame <file>` |
| Find when a bug was introduced | `git bisect start` |
| Recover a "lost" commit | `git reflog` |
| Remove file from git but keep locally | `git rm --cached <file>` |
| Push new local branch to remote | `git push -u origin <branch>` |
