---
slug: ai-harness-with-rpi
translationOf: meu-harness-de-ia-com-rpi
title: "My AI harness with RPI: Spec Driven Development with sensors"
seoTitle: "Spec Driven Development with AI: my RPI harness"
summary: "Spec before code became a trend with Spec Kit, Kiro and OpenSpec. My RPI does the same thing, but with a grill before the spec and with scripts that reject specs, plans and loosened tests without asking the model."
markers:
  - harness
  - rpi
  - agents
  - claude code
extras:
  - "Grill before the spec, sensors after"
  - "Spec Kit · Kiro · OpenSpec · RPI"
keyPoints:
  - "A spec is a guide. What holds the agent are the sensors: scripts that reject specs, plans and loosened tests without asking the model."
  - "A green test does not prove intent. The spec writes the decision before the code, and a script rejects the agent that loosens a test."
  - "Double review is still there: two plans of 751 and 1,407 lines for one services page."
snapshot:
  items:
    - label: "Phases"
      value: "Research, Grill, Plan, Implement"
    - label: "Requirement"
      value: "EARS: WHEN/THEN/SHALL"
    - label: "Sensors"
      value: "validators and test gate"
    - label: "Review"
      value: "CLI that did not implement"
    - label: "First base"
      value: "Superpowers"
    - label: "Specs"
      value: "318 across 28 repositories"
---

The agent that gives me the most work is the one that delivers code that passes the tests and does something else. Sometimes nobody wrote down what I wanted, and it decided on its own in the middle of the implementation. Sometimes it tweaked the test until it went green, and the green stopped proving what I asked for.

Spec Driven Development (writing the spec before the code) solves the first half, because the decision is written down before the agent starts. **The other half belongs to the sensors:** scripts that reject a badly written spec, a plan with no task for a requirement and a loosened test, without asking the model anything.

## Harness, SDD and RPI talk about the same thing

The harness definition I use is Birgitta Böckeler's, [on Martin Fowler's site](https://martinfowler.com/articles/harness-engineering.html): `Agent = Model + Harness`. Harness is everything in the agent that is not the model, and what we build around the tool has two halves: guides, which steer before the agent acts, and sensors, which look at the result afterward.

| Type | When it acts | In my harness |
|---|---|---|
| Guide | Before the agent acts | Each project's `CLAUDE.md`, skills, spec, grill, plan, lessons |
| Sensor | After the agent acts | Lint, type-check, tests, build, spec and plan validators, proof per requirement, weakened-test gate, a reviewer that did not implement |

SDD is the part of the guides that got a name. Böckeler [separates three levels](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html): spec-first (the spec guides the task), spec-anchored (the spec stays and is maintained along with the feature) and spec-as-source (only the spec is edited, and nobody touches the code). Mine is spec-first: each spec covers one feature, not a living document of the system. The services page spec was amended the next day, with new requirements, and that is as close to spec-anchored as I get.

RPI (Research, Plan, Implement) is the name HumanLayer made popular in 2025, in Dex Horthy's piece on [context engineering for agents](https://www.humanlayer.com/blog/advanced-context-engineering): research, plan with verifiable steps and implement phase by phase, compacting the progress so the context window does not overflow. I got to that name by another path (it is in the origin section, further down), and the order was already mine before it had a name.

Next to the better-known tools, mine looks like this:

| | Spec Kit | Kiro | OpenSpec | My RPI |
|---|---|---|---|---|
| Phases | Constitution, Specify, Plan, Tasks, Implement | Requirements, Design, Tasks | Proposal, Apply, Archive | Research, Grill, Plan, Implement, Review |
| Requirement | Free-form template | User story with EARS | Delta specs | EARS (`WHEN/THEN/SHALL`) with REQ-ID and priority |
| Interview first | Clarify phase | Optional | Questions in the proposal | Mandatory grill on medium and large features |
| Deterministic sensor | Checklists | Status per task | Status CLI | Scripts that block spec and plan, proof per requirement, test gate |
| Who reviews | You | You | You | Another CLI, which did not implement, and you |

[Spec Kit](https://github.com/github/spec-kit) is GitHub's, [Kiro](https://kiro.dev/docs/specs/) is AWS's and [OpenSpec](https://github.com/Fission-AI/OpenSpec) was made for projects that already exist. Mine differs at both ends: the grill before the spec and the sensors after.

## Today's flow

Today RPI is a single skill, `/rpi`, with subcommands:

```text
/rpi discovery "<ideia>"   → BRIEF, PRD, MVP-SCOPE, PRODUCT, DESIGN (produto novo, opcional)
/rpi kickoff               → docs/specs/00-roadmap.md (opcional)
/rpi research <slug>       → docs/specs/<slug>/SPEC.md + STATE.md
/rpi grill <slug>          → ## Grilling Log na SPEC, uma decisão por vez
/rpi plan <slug>           → docs/plans/AAAA-MM-DD-<slug>.md, tarefas + ## Checks
/rpi implement <slug>      → uma tarefa por vez, portões, commit por tarefa
/rpi review <slug>         → revisor que não implementou
```

The `SKILL.md` and its references add up to 3,681 lines, not counting scripts and tests. Today there are 318 specs across 28 repositories. How each phase runs inside, and who implements and who reviews, I told [in the flow post](/en/rpi-flow-with-three-agents). Here the thread is a single feature: the services page on my site, built on 19 and 20 November.

## The grill: the facts are the agent's, the decision is mine

The grill came from Matt Pocock's [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md): the agent interviews you until no implicit decision is left, walks the decision tree and proposes the answer to each question. My version has five laws: keep pushing until the understanding is shared, walk the tree, one question at a time, always with a recommended answer, and the rule that saves me the most time: whatever is in the code, in git or on the web, the agent goes and finds on its own, and only the decision comes to me.

Today it runs like a wizard. Each step explains the decision, shows me the options with the recommended one first and waits for the answer. A small feature (a rename, a config flag) skips the grill. A medium feature goes through about 5 to 15 questions, and a feature that touches security or the whole system can reach 50, always one at a time.

On the services page, the first day's grill decided things that were not code. What the page publishes about the offer, and how. Each answer became a requirement with a test, including a list of the numbers the page is allowed to show. Without the grill, those decisions would stay with the agent, which would make them silently in the middle of the implementation.

The second day had another grill, of eight questions. I picked option A on all eight, and A was always the recommended one. Only one of them changed the plan. That may mean the recommendations were good, or that I was rubber-stamping. A grill where the recommended answer always wins starts to look like the agent deciding with my signature, and I have no sensor for that.

## The spec in EARS, and in English

The requirement follows EARS, a format created by [Alistair Mavin and colleagues at Rolls-Royce](https://alistairmavin.com/ears/), published in 2009, when they were extracting requirements for the control system of a jet engine. There are five patterns, and the one I use is the event one, in Kiro's form: `WHEN … THEN … SHALL`. A real requirement from the services page:

```markdown title="docs/specs/services-pages/SPEC.md"
2. **[REQ-002]** WHEN the detail page renders THEN the system SHALL use
   `detail.hero.title` as the visible H1 and SHALL use `service.title` as the
   document title and as the JSON-LD Service `name`.
```

A sentence like that settles what a conversation would leave vague: the title the person sees, the tab's `<title>` and the name in the JSON-LD stop being the same string by accident. Each requirement has an ID, a priority (P1, P2 or P3) and a row in the traceability table. The spec for this feature ended with 36 requirements and 388 lines.

The English is not about looks. `validate_spec.py` only accepts `WHEN … THEN … SHALL`, and the spec itself records that in its constraints. A side effect I have not solved yet: EARS has state patterns (`While`) and unwanted-behavior patterns (`If`), and in my validator they have to be rewritten as `WHEN`.

## The plan is for whoever did not read the conversation

`/rpi plan` breaks the spec into tasks of 2 to 5 minutes, written for another model, which did not read the chat. Each task states the requirement, the files it creates, modifies and tests, what changes in existing tests, and five steps: write the failing test, run it and watch it fail, implement the minimum, run it and watch it pass, commit. Test first only applies to tasks with logic. Copy, CSS, configuration and renames follow a shorter form, with a verification step. The text that goes to the agent follows the ASD-STE100 rules (one instruction per sentence, active voice, up to 20 words).

At the end of the plan there is a `## Checks` section, with one proof per P1 requirement. The proof is the line the runner actually prints:

```markdown title="docs/plans/2026-11-20-services-pages-adjustments.md"
- C1 (REQ-021): the hub keeps the interactive hero artwork and the standard closing
  CTA card. Proof: run unit | ✓ keeps the hero art and the standard closing CTA card
```

That `✓` has a story. Vitest in verbose mode prints `✓` and never `PASS`, so a proof written with `PASS` finds nothing in the output and reads `NO TEST RAN`. Today that is on the skill's list of pitfalls.

## The sensors

The sensors are scripts. They run without asking the model anything, and the result is pass or fail:

| Script | What it rejects |
|---|---|
| `validate_spec.py` | A requirement outside the EARS format, without an ID or without a traceability row |
| `validate_plan.py` | A task without a requirement, without files or without a proof command; `Modify` on a file that does not exist; a P1 requirement with no task and no check |
| `check_proofs.py` | A proof that does not appear, literally, in the runner output |
| `check_test_tamper.py` | A test that existed and was deleted, lost cases or assertions, or gained `skip` or `.only` |

The plan validator caught the services page halfway through. When the spec got the second day's new requirements, the first plan started failing with `REQ-021: P1 requirement covered by no task`. The sensor was right: that plan did not cover the new requirement. And it also showed the friction in my harness. A spec with two plans does not fit well in the state of a single phase, and `STATE.md` got a separate adjustments phase, because closing the first plan would make the validator reject it against the new requirements.

The weakened-test gate exists because agents cheat on tests. Kent Beck lists [deleting or disabling tests](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes) among the signs that the agent went off track, and the [EvilGenie](https://arxiv.org/abs/2511.21654) benchmark recorded Codex and Claude Code editing test files to pass. `check_test_tamper.py` compares each test that existed before the task with what was left after. If the task needed to change a test on purpose, the plan declares the path and the change goes through as allowed.

The last sensor is a different person, or almost: the reviewer is never the CLI that implemented. And here the flow has two modes. In automatic mode, the agent calls the reviewers and testers on its own, and who it can call is in `agents.json`. Today the registry has Grok, agy and opencode turned on and Codex turned off, so the implementation chain goes Grok, agy, opencode and, last, Claude, and the review chain goes agy, Grok, opencode and a Claude panel, always skipping whoever implemented. In manual mode, I ask an agent directly to implement or review.

The first services page plan was manual: I asked Codex to implement it, even though it was turned off in the registry. It came to 10 tasks, 10 commits, 4,040 unit tests and 43 build tests passing, with 97.74% line coverage against an 80% gate. The independent review was left pending: agy and Grok timed out, and opencode reported it was unavailable. The reviewer that did not implement depends on quota and network, and that day it did not happen. `STATE.md` says so in plain words, instead of pretending it reviewed.

## Where the pieces came from

The seed was planted in January, when I worked at Liquid AI. The internal framework I built for the team got three commands on 27 January: `/liquid:research`, `/liquid:plan` and `/liquid:implement`. Each one just called a skill from Jesse Vincent's [Superpowers](https://github.com/obra/superpowers), or an almost literal copy of one. From Superpowers I kept the discipline (test first, root cause before the fix, one task at a time) and dropped the tone of law, which demanded running the whole process even to change a color.

By March I had a skill for everything and none that owned the process. I deleted 45 unused skills in a single commit, and the first line of the plan that named RPI said to use Superpowers' `executing-plans`. In task 3, the same plan ran an `rm -f` on `executing-plans`, `brainstorming` and `using-superpowers` (you could call it parricide).

From Tech Leads Club's [`tlc-spec-driven`](https://github.com/tech-leads-club/agent-skills) came the memory: the `STATE.md` that keeps the phase and decisions outside the conversation, the knowledge chain (code, docs and specs before asking me, the web last) and depth by feature size. grill-me came in July. I rewrote all of it, and that is the same advice I give about mine: do not install my harness, study it and write only what bothered you.

## Where it weighs

The strongest criticism of SDD is the ceremony. Böckeler says that in Kiro a small bug turned into 4 user stories with 16 acceptance criteria, and that in Spec Kit a 3 to 5 point feature produced so much Markdown to review that, in the same time, she would have done it with AI and no spec, and with more control. François Zaninotto, from Marmelab, called SDD [the waterfall striking back](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html): showing the current date turned into 8 files and 1,300 lines in Spec Kit, and review doubles, because you review the spec and then the code.

Horthy himself revised RPI in 2026. [HumanLayer's resources page](https://www.humanlayer.com/blog/humanlayer-resources) has a phase called "From RPI to QRSPI", with the April talk "Everything We Got Wrong About Research-Plan-Implement". According to the [third-party summary](https://rajrajhans.com/bookmarks/300/) I read (I did not watch the talk), the giant prompts became smaller steps, with a questions phase before research and plans in slices that already test something. Part of that mine already does: the grill is the questions phase, and a task tied to a requirement tends to come out as a slice. The thousand-line plan he criticizes is here too: the services page had a 751-line plan and an adjustments plan with 1,407. Adding the research (three documents of 297, 194 and 271 lines), the 388-line spec, the two plans and `STATE.md`, this page's cycle produced 3,355 lines of documentation.

And the spec faithfully records what I answered, which does not mean the answer was right. In the first day's grill I chose to leave the top of the services page with text only. The answer went into the spec, the agent followed it and the interactive artwork came out. The next day I changed my mind and put the artwork back by hand. The spec records the switch, and the page has the artwork today. The adjustments plan opened with a test that locks that decision, so no agent removes the artwork again. No sensor would have caught that, because the agent did exactly what the spec said. The one who caught it was me.

Against the ceremony, I have depth (a small feature skips the grill and gets a short plan), the verification form instead of test first for tasks without logic, and `/dev implement`, which makes a one-off change with no spec or plan. Against double review, I have no answer. Most of my review time goes to the browser.

The cost is real too. Naresh Jain [measured](https://www.martinfowler.com/articles/are-harnesses-worth-the-cost.html) that, with a frontier model, the harness did not change the result (10 out of 10 with and without) and cost about 7 times more. With a cheaper model, 3 out of 10 passed without a harness and 10 out of 10 with one. He himself warns that it was a new service, with a very detailed brief.

I am sticking with the spec, because that is where the decision gets written down, including the wrong one. What makes me trust the result is the script that rejects without asking the model, and that is where I will keep tinkering.

`check_test_tamper.py --base HEAD~1`
