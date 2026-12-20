# Rules for this repository

My public study notes. Claude Code reads this file at the start of every session, so these rules count for every change. To change a rule, edit this file.

## Every time something changes

1. **Update `README.md` in the same commit.** A note that is added, renamed or removed changes its table. A new note, or one that got much longer, also gets a line in "What's new" and the right reading time (about 190 words a minute).
2. **Keep the two copies the same.** The AWS folders, `APP_NOTIFICATIONS.md`, `DATABASES.md`, `NODEJS.md`, `spring-boot-cohot/README.md` and `spring-boot-cohot/notes/` are also in my private notes repository (`../career-notes`). Edit them there, then copy them here unchanged.
3. **Check the links** on every page you touched, also the jumps inside a page (`#…`).
4. **Think of my portfolio.** Its Learning page has one line for each note (`src/data/learning.ts`). Tell me when that line needs a change.

## What may be here

- Only the notes that `README.md` lists. Ask me before you add anything else, pictures too.
- Only my own words, code and drawings. No PDFs, ZIPs, screenshots or copied text from a course or a book.
- No names of clients, employers or teammates, no internal addresses, no keys or passwords, no phone numbers. Look inside pictures and commit messages too.
- Don't rename or move files and folders without asking. Other pages link to them.

## How I like my notes

- Simple, short English.
- Each topic starts with the problem it solves. Then how it works, real code, and the common mistakes.
- Long notes end with revision tables and interview questions. The answers are hidden with `<details>`.
- Check facts in the official docs. Run code and commands before you write them down, and say openly what wasn't tested.

## Git

- Commit and push only when I ask.
- Add files by name. Never use `git add .` or `git add -A`.
- Short, plain commit messages, with no co-author line and no "Generated with" line.
- Use my personal account, never the work one: check `git config user.email` first, and push through the `github-personal` remote.
- Ask me before you force push, rewrite the history or delete something.

## When you talk to me

Simple, short English: what changed, and what I need to decide.
