# CLAUDE.md Best Practices Guide

This file provides persistent context to Claude Code at the start of every conversation.
For detailed documentation, see: https://code.claude.com/docs/en/best-practices

---

## What is CLAUDE.md?

CLAUDE.md is a special configuration file that Claude Code reads automatically at the start of every session. It gives Claude persistent context about your project — things like build commands, code style, architectural decisions, and workflow rules that Claude can't infer from code alone.

Run `/init` to generate a starter CLAUDE.md based on your project, then refine over time.

## File Placement & Scope

Claude Code reads CLAUDE.md from multiple locations, each with a different scope:

| Location | Scope | Usage |
|---|---|---|
| `~/.claude/CLAUDE.md` | Global | Personal preferences across all projects |
| `./CLAUDE.md` (project root) | Project | Shared with your team (committed to git) |
| `./CLAUDE.local.md` | Local | Personal overrides (gitignored) |
| `./subdir/CLAUDE.md` | Directory | Loaded on demand when working in that directory |

For monorepos, place CLAUDE.md files in subdirectories for context scoped to specific packages or services.

## What to Include

### DO Include

- **Bash commands Claude can't guess** (build, test, lint, deploy commands)
- **Code style rules that differ from defaults** (only non-obvious conventions)
- **Testing instructions** and preferred test runners
- **Repository etiquette** (branch naming, PR conventions, commit message format)
- **Architectural decisions** specific to your project
- **Developer environment quirks** (required env vars, special setup)
- **Common gotchas** or non-obvious behaviors

### DO NOT Include

- Anything Claude can figure out by reading code
- Standard language conventions Claude already knows
- Detailed API documentation (link to docs instead)
- Information that changes frequently
- Long explanations or tutorials
- File-by-file descriptions of the codebase
- Self-evident practices like "write clean code"
- Personality instructions ("Be a senior engineer", "Think step by step")
- Linting/formatting rules (use a linter instead — never send an LLM to do a linter's job)

## Example CLAUDE.md

```markdown
# Code style
- Use ES modules (import/export) syntax, not CommonJS (require)
- Destructure imports when possible (eg. import { foo } from 'bar')

# Workflow
- Be sure to typecheck when you're done making a series of code changes
- Prefer running single tests, and not the whole test suite, for performance

# Testing
- Run tests: `npm test`
- Run single test: `npm test -- --grep "test name"`
- Lint: `npm run lint`

# Architecture
- API routes are in src/routes/, controllers in src/controllers/
- We use PostgreSQL with Prisma ORM
- Auth uses JWT tokens with refresh token rotation
```

## Key Best Practices

### 1. Keep It Short and Focused

Your CLAUDE.md is loaded every session and consumes context tokens. For each line, ask: "Would removing this cause Claude to make mistakes?" If not, cut it.

Research indicates frontier LLMs can follow approximately 150-200 instructions consistently. Keep your instruction count well below this limit.

### 2. Don't Duplicate Linting/Formatting Rules

LLMs are slow and expensive compared to linters. Rules like "Use 2-space indentation" or "always add trailing commas" belong in your linter config, not CLAUDE.md.

### 3. Avoid Common Anti-Patterns

- **Over-specified CLAUDE.md**: If it's too long, important rules get lost in the noise. Ruthlessly prune.
- **Embedding files with @**: Writing `@docs/api-guide.md` loads the entire file into context every session. Instead, tell Claude *when* to read it.
- **Duplicate rules**: If global and project files both say "run tests," you've wasted tokens. Avoid duplication across scopes.

### 4. Use Emphasis for Critical Rules

Add "IMPORTANT" or "YOU MUST" to rules that require strict adherence. This improves compliance.

### 5. Import Additional Files Selectively

Use `@path/to/file` syntax to reference other files:

```markdown
See @README.md for project overview.
Git workflow: @docs/git-instructions.md
```

### 6. Iterate Over Time

- Use the `#` key during sessions to add instructions you find yourself repeating
- Check CLAUDE.md into git so your team can contribute
- Review and prune regularly — treat it like code
- If Claude keeps ignoring a rule, the file is probably too long

### 7. Customize Compaction Behavior

When context gets large, Claude auto-compacts by summarizing. Add instructions like:

```markdown
When compacting, always preserve the full list of modified files and any test commands.
```

## Recommended Workflow with Claude Code

1. **Explore first** — Use Plan Mode to read files and understand context before coding
2. **Plan** — Ask Claude to create an implementation plan
3. **Implement** — Switch to Normal Mode and let Claude code with verification
4. **Verify** — Always provide tests, scripts, or screenshots so Claude can check its own work
5. **Commit** — Ask Claude to commit with a descriptive message

## Give Claude a Way to Verify Its Work

This is the single highest-leverage thing you can do. Claude performs dramatically better when it can verify its own work:

- Provide test cases and expected outputs
- Ask Claude to run tests after implementing
- For UI changes, use screenshots to compare results
- Address root causes, not symptoms — include error messages

## Context Management Tips

- Run `/clear` between unrelated tasks
- Use subagents for investigation to avoid cluttering main context
- After two failed corrections, `/clear` and rewrite a better prompt
- Use `/compact <instructions>` for targeted context compression
- Scope investigations narrowly to avoid reading hundreds of files

## Extending Claude Code

Beyond CLAUDE.md, Claude Code supports:

- **Skills** (`.claude/skills/`): Domain knowledge and reusable workflows, loaded on demand
- **Hooks** (`.claude/settings.json`): Deterministic scripts that run at specific workflow points
- **Subagents** (`.claude/agents/`): Specialized assistants that run in isolated contexts
- **MCP servers**: Connect external tools like databases, Figma, or issue trackers
- **Plugins**: Community packages bundling skills, hooks, agents, and MCP servers

---

*Sources: [Anthropic Claude Code Best Practices](https://code.claude.com/docs/en/best-practices), [Anthropic Blog on CLAUDE.md](https://claude.com/blog/using-claude-md-files)*
