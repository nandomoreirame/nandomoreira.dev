---
slug: rpi-flow-with-three-agents
translationOf: fluxo-rpi-claude-code-grok-codex
title: "RPI flow with several agents: one implements, another reviews, and the test comes first"
seoTitle: "RPI flow: one agent implements, another reviews"
summary: "Research, grill and plan before any feature, the way I already worked. One CLI writes each task, another one that did not write it reviews, and the test comes before the code when the task has logic."
markers:
  - claude code
  - rpi
  - agents
extras:
  - "1 task at a time, test first, a different reviewer"
  - "Grok · agy · opencode · Codex · Claude Code"
keyPoints:
  - "Research, grill and spec before code: by the time of implementation, no decision is left for the agent to make."
  - "Whoever reviews is never whoever implemented, and Grok has git writes blocked by permission, not by a request in the prompt."
  - "Exit 3 means unavailable and passes the task to the next CLI in the chain; exit 4 means the CLI wrote to git, and the flow stops."
snapshot:
  items:
    - label: Command
      value: "/rpi <subcommand>"
    - label: Implements
      value: "1st enabled CLI in the chain"
    - label: Reviews
      value: "another CLI, never the same"
    - label: Registry
      value: "agents.json"
    - label: Format
      value: markdown
---

I have built many projects where research and planning come before any feature. RPI came out of that. There was no single project, and no diff I looked at and thought "now I will invent a method". As a senior dev, that order was already mine, and passing it to the agent felt natural.

The wrong question is which model writes better. In my flow, what changes the result is the order and who checks whom. The CLI I call leads. Another CLI writes the code for each task, a third one, which did not write it, reviews the diff, and the lead commits the reviewed task and runs lint, type-check, tests and build at the end.

This site was built that way. The examples below come from it.

```bash
/rpi research ai-view     # lê o projeto e escreve a spec
/rpi grill ai-view        # uma decisão por vez, registrada na spec
/rpi plan ai-view         # transforma a spec em tarefas atômicas
/rpi implement ai-view    # executa as tarefas, uma por vez
/rpi review ai-view       # revisão de quem não implementou
```

RPI is Research, Plan and Implement, and the idea of separating those phases is not mine: HumanLayer [made the name popular](https://www.humanlayer.com/blog/advanced-context-engineering) in 2025. What I did was spread each phase across different CLIs and put scripts in the middle, checking. Where the pieces came from and how this compares to Spec Kit and Kiro I told [in the harness post](/en/ai-harness-with-rpi).

## The decision is written down before the code

Asking "add an AI view to every page" hides a lot of choices: which route, what happens to a page that has no markdown, whether JavaScript goes in, how to copy the content, what goes into the sitemap. If nobody asks, the agent chooses, and I find out about the choice in code review.

I spend the time **before** any code exists, when changing my mind costs one line of text. By the time of implementation, no decision is left for the agent to make.

## The command I type only picks the route

When I wrote the first version of this post, each phase was a slash command (`/rpi:research`, `/rpi:plan`, `/rpi:implement`) that called a skill. Today it is a single skill, `/rpi`, and its `SKILL.md` is almost just a routing table:

```markdown title="~/.skills/rpi/SKILL.md"
Leia apenas a rota indicada nos argumentos. Passe a ela os argumentos restantes.
Siga as instruções da rota.
```

Each subcommand (`research`, `grill`, `plan`, `implement`, `review` and four more) points to a file in `references/`, and the mechanical steps live in scripts. The command only routes, so I evolve the process without changing what I type.

## The spec comes from questions, not guesses

`/rpi research` starts by reading: code, project documents, specs that already exist. A fact that supports a design decision goes into the spec with `file:line`, and anything with nowhere to anchor is marked as an assumption.

Then comes the grill, adapted from Matt Pocock's [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md). It walks the decision tree, one at a time, and each question already comes with the answer it recommends and the reason. I react to a proposal instead of thinking from scratch. If the answer is in the code, the agent goes and finds it. If it is my choice, it asks and waits. A small feature skips this step, and each answer goes into the spec's `## Grilling Log`.

The result is `docs/specs/<slug>/SPEC.md`. Back when I built the AI view, this site's requirements were in Portuguese, in the `QUANDO … ENTÃO … DEVE` format. Today `validate_spec.py` only accepts the English form of EARS, `WHEN … THEN … SHALL`, and rejects any spec that strays from it. A real requirement, from the services page:

```markdown title="docs/specs/<slug>/SPEC.md"
2. **[REQ-002]** WHEN the detail page renders THEN the system SHALL use
   `detail.hero.title` as the visible H1 and SHALL use `service.title` as the
   document title and as the JSON-LD Service `name`.
```

Each requirement has an ID and a priority (P1, P2 or P3). The ID follows the task, the test and the commit. The spec also records what was left out, so the same discussion does not come back the following week.

No spec is saved without my approval.

## The task has to fit in the hands of someone who did not read the conversation

`/rpi plan` breaks the feature into tasks of two to five minutes. The header of one of them, from the services page adjustments plan:

```markdown title="docs/plans/2026-11-20-services-pages-adjustments.md"
### Task 1: Lock the manual decisions with a characterization test

**Requirement:** REQ-021
**Files:**
- Create: `tests/helpers/services-pages-render.ts`
- Create: `tests/sales/services-adjustments.test.ts`

**Test changes:** none
```

After the header come the steps: write the failing test, run it and watch it fail, implement the minimum, run it and watch it pass, commit. That applies to tasks with logic. Copy, CSS, configuration and renames follow a shorter form, with a verification step instead of test first.

**An engineer without the context of the conversation has to be able to run the task.** In practice that engineer is another model. It did not read the chat, does not know the project and gets only the text. If the plan depends on something that is only in my head, it is incomplete.

`validate_plan.py` checks that before saving: every task has a requirement, files and a proof command, every file marked `Modify` exists, every `Create` does not exist yet, and every P1 requirement has a task and a proof in the `## Checks` section. A wrong path turns into a new file in the wrong place, and the script catches it first.

## One CLI implements, another reviews

The flow has two modes. In automatic mode, the CLI I call decides on its own who implements, who reviews and who tests, from a chain. The CLIs it can call live in a registry, `agents.json`, which I turn on and off with `/rpi agents`. In manual mode, I ask an agent directly to implement or review, without going through the chain. That is how Codex implemented the first services page plan, even though it was turned off in the registry.

With all of them on, the base order to implement is Grok, Codex, agy, opencode and, last, Claude. To review, agy, Codex, Grok, opencode and a Claude panel. Today's registry:

```json title="~/.skills/rpi/agents.json"
{
  "grok": { "enabled": true, "roles": ["implementer", "reviewer"] },
  "codex": { "enabled": false, "roles": ["implementer", "reviewer"] },
  "agy": { "enabled": true, "roles": ["implementer", "reviewer"] },
  "opencode": { "enabled": true, "roles": ["implementer", "reviewer"] }
}
```

With Codex turned off, the automatic implementation chain goes Grok, agy, opencode and Claude, and the review chain goes agy, Grok, opencode and the Claude panel, always skipping the CLI that implemented the task:

| Step | Who | How |
|---|---|---|
| Implements code and test | The first enabled CLI in the chain | `<cli>-implement.sh`, headless |
| Reviews the task diff | The first one in the review chain that did not implement | `<cli>-review.sh`, on a copy of the diff |
| Validates and commits the task | The CLI I called, the lead | `/git commit` per task; lint, type-check, tests and build |

The lead builds the prompt with the task text, the requirement, the project context, the TDD rule and the ban on writing to git, and hands it to the implementer:

```bash
grok-implement.sh --prompt-file /tmp/grok-task-3.md --cwd <projeto>
```

When it finishes, the diff goes to the reviewer, with the review rules in the text itself, because not every CLI reads my skills:

```bash
agy-review.sh --cwd <projeto> --prompt-file /tmp/agy-task-3.md --out /tmp/agy-task-3.rows
```

The reviewer returns findings by severity. Critical or high goes back to the implementer with the evidence. Medium or low moves on. If the task touches a screen, the lead also opens the routes in the browser before the commit, and a failure there sends the task back too.

I follow this closely. I like reading the AI's thinking right in the terminal, task by task. I do not wait for the state file to know something got stuck.

The reviewer finds something almost every time. Usually it is a code fix, a hallucination by the implementer. On this site's [MCP](https://modelcontextprotocol.io) server, Codex, which was reviewing back then, found a case that neither the implementer nor I had seen: closing the server in a `finally` emptied the response before it went out, and not closing it leaked one server per request. The fix was to defer the close to the end of the stream.

## Whoever implements does not commit

It is not a request in the prompt, which the model can ignore. Grok's script passes a list of forbidden commands to the CLI itself:

```bash
DENY_RULES=(
  "Bash(git commit:*)"
  "Bash(git push:*)"
  "Bash(git add:*)"
  "Bash(git merge:*)"
  "Bash(git rebase:*)"
  "Bash(git reset:*)"
  # ...
)
```

The other CLIs do not have that list, so their script checks git afterward: if the CLI wrote to the repository, it exits with code 4, and the flow stops so I can look at `git log` and `git status`, without committing anything on top. Reviewers work on a copy of the diff, and Codex, when it reviews, runs in a read-only sandbox. The lead is the one that commits, one task per commit. Push only when I ask.

I learned to block it the expensive way. I gave a CLI a list of files to commit and it made five commits: the one I asked for plus four groups of changes that were dirty in the tree. A scope list does not restrict an agent. Permission does. If you run more than one CLI, block git writes in the tool itself, not in the prompt text.

## When one of them goes down, I see it right away

The CLIs depend on quota, authentication and network. The scripts separate failures by exit code:

| Exit | Meaning | What the flow does |
|---|---|---|
| `0` | Finished | Moves on to review |
| `2` | Wrong call | Fixes the call |
| `3` | Unavailable: quota, auth, rate limit, network or timeout | Passes the task to the next CLI in the chain and skips this one until the end |
| `4` | The CLI wrote to git | Stops everything |
| other | Ran, but failed | If it changed files, it goes to review; if not, next CLI |

"Grok did not answer" and "Grok wrote wrong code" call for different reactions. In the first case I swap the executor. In the second I send the problem back and ask again.

On this site's AI view I noticed right away, because I was in the terminal. Grok did tasks 1 to 6, timed out in the middle of 7, and Claude took over from there. Codex was out of quota, so the review was Claude's too. The feature came out whole, ten tasks, green suite. Because each task stands on its own, Claude picked up task 7 from where Grok stopped, without needing the conversation.

Sometimes no reviewer answers. On the first services page plan, agy and Grok timed out and opencode reported it was unavailable. The independent review was left pending, and `STATE.md` records that instead of pretending it reviewed.

## Each feature has its own diary

The state lives in `docs/specs/<slug>/STATE.md`:

```yaml title="docs/specs/<slug>/STATE.md"
---
feature: ai-view
phase: none
started_at: 2026-10-08
depth: standard
spec_path: docs/specs/ai-view/SPEC.md
plan_path: docs/plans/2026-10-08-ai-view.md
---
```

There is no global state. I run two sessions at the same time, in different terminals, one researching while the other implements, without one overwriting the other. Two features in the same repository go to separate worktrees.

That file is where I keep who implemented what, what went down and which evidence showed it was done.

## The gate that said PASS without running

A gate that reports success without running is worse than no gate at all.

In an old version, the script ran lint, type-check and build, and did not run the suite. One run closed with `result: PASS` and seven red tests. In another, running from the wrong folder, it found no tools at all, skipped everything with a warning and reported `PASS` with zero verification.

Today the gate runs lint, formatting, type-check, the suite and the build, and the proof for each P1 requirement is the line the runner actually prints. In Vitest that line starts with `✓`, never with `PASS`, so a proof written with `PASS` reads `NO TEST RAN`. Since 15 November there is one more gate: the task fails if it deletes, skips or loosens a test that already existed. A skipped step is not a green step, and the danger, with agents, is the green nobody questions.

## Day to day

A new feature:

```bash
/rpi research hire-endpoint
/rpi grill hire-endpoint
/rpi plan hire-endpoint
/rpi implement hire-endpoint
```

You can plan several and implement all of them at once. With two or more slugs, each plan gets its own worktree and branch, and the merge happens in sequence at the end:

```bash
/rpi implement mcp-server hire-endpoint structured-resume --agentic
```

A small fix, which does not deserve a spec, goes through `/dev implement`, with a quick grill and no plan.

I do not use RPI for everything. Changing a color, fixing some copy or adjusting spacing goes straight through. The flow starts when there is a decision to make.

## What I keep

I like the way it is. I keep tinkering with how I work, and a lot has changed since the first version of this post: the skill became a single one, the grill got its own step, the requirements moved to English and the CLI chain became a registry I turn on and off. I stand behind today's design.

People have disagreed with me. They said the flow is too rigid, because the test comes before the implementation and the AI takes longer to finish the work. I hold my ground. Testing is essential in any feature, and the only concession I made was dropping test first for tasks without logic, like copy and CSS.

`/exit`
