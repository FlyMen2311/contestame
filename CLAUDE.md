# Contéstame

Read `.specify/memory/constitution.md` first; it overrides everything else.
Architecture and stack: `docs/arquitectura.md`. Spec order: `docs/roadmap.md`.

- Talk to the product owner and write specs in Spanish; code, identifiers and commits in English.
- Brand: "Contéstame" (with accent) only in UI text. Everywhere technical it is `contestame`: never use "é" in
  identifiers, paths, URLs or env vars. The name lives in one constant and one translation key (`app.name`).
- One spec at a time. Do not start implementing before the spec is approved.
- Never commit on `main`: branch, Conventional Commits, pull request (`docs/git.md`).
- Stack: Expo (web with server rendering, iOS, Android) + NestJS + PostgreSQL (`docs/decisiones/001-stack.md`).
- Toolchain via mise; verify with `pnpm check` (it grows with the apps: types, architecture, tests, build).
- Add Expo packages with `pnpm exec expo install` inside the app, and read the Expo docs of the exact SDK
  version (https://docs.expo.dev/llms.txt) before writing Expo code: Expo changes every SDK.
- Check versions and APIs against the official documentation and cite the URL; do not trust memory.
- No legal rule is invented in code: rules are versioned data with their source (constitution).

## Skills

The rules above, the constitution and the specs win over any skill (Superpowers says the same of itself).

- Specs, plans and tasks live in `specs/NNN-name/`, in Spanish. Do not write `docs/superpowers/specs`
  or `docs/superpowers/plans`, and do not create git worktrees: branch as in `docs/git.md`.
  From Superpowers use the method (test-driven development, systematic debugging, verification before
  claiming something is done, code review), not its document flow.
- Installed (pinned in `skills-lock.json`): `vercel-react-native-skills`, `vercel-composition-patterns`,
  `web-design-guidelines`, `frontend-design`, `webapp-testing`. The stack is Expo, not Next.js: ignore any
  Next.js, deploy or Vercel-CLI advice in them. Better Auth skills join when accounts do (not in the MVP).

## Handoff between agents

Several agents may work on this repo (Claude Code, Antigravity, others). At the end of every task,
and whenever you are asked to stop:

1. Tick the finished items in the current `specs/NNN-*/tasks.md`.
2. Run the single verification command and write the result (until the stack tooling lands, say
   "not defined yet"; never write a result you did not run).
3. Update `HANDOFF.md`: branch, spec, last task done, next task, open problems, what to verify.
4. Commit with Conventional Commits on the current branch (never on `main`).
   When you start, read `HANDOFF.md` first and continue from "Next task".
