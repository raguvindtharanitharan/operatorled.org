# Manifesto for Operator-Led Software Development

## Coding agents now do more than anyone can follow.

Review alone can no longer keep a person in control.

> **Agentic tools determine what an agent *can* do. This method establishes what it *may* do, under whose authority, and what must be proven before the outcome is accepted.**

**The proposed method**

**Operator-Led Software Development** is a way of building software in which a human operator sets intent, grants bounded authority to AI agents, judges the evidence, and accepts the outcome. AI agents may do the work, but the operator remains accountable for every change that is accepted into the codebase. **Nothing closes without the operator's verdict.**

> **The operator is in command** — the final authority, whether or not their hands are on the controls.

By **Raguvind Tharanitharan** · [raguvind.com](https://raguvind.com)
Version 1.0 · last revised **12 December 2026**

[Read the incidents that produced this →](https://raguvind.com/writing/faster-than-you-can-follow)

*This is the same text as [operatorled.org](https://operatorled.org), in Markdown. The page is canonical; the two change together.*

---

## 1 · Why this exists: what changed, and what broke

Today, we use these agents within familiar development workflows: assign a task, let the agent implement it, review the changes, run tests, and approve the result.

But this workflow leaves important questions unanswered. What decisions was the agent authorized to make? Did it stay within the agreed scope? What evidence proves the intended outcome was achieved? Who explicitly accepted the result?

The missing piece is not another coding agent. It is an operating model that connects intent, authority, execution, evidence, and acceptance.

Every software process is built around two questions: who does the work, and what needs coordinating. For decades, the first answer stayed the same: **people**. What changed was how their work was coordinated. **AI agents** change the first answer.

- **Waterfall** (1970s →) — Coordinates development through planned phases, documents, and handoffs.
- **Agile** (2001 →) — Coordinates iterative development through teams, collaboration, and feedback.
- **DevOps** (2009 →) — Connects development and operations through automation, continuous integration, and delivery.
- **AI agents** (now) — AI agents can perform substantial development work. The challenge increasingly includes establishing authority, verifying outcomes, and preserving accountability.

### Why existing development processes are not enough for AI agents

Existing tools solve important parts of the development process. But they do not automatically establish an end-to-end record of authority and acceptance.

| Existing tool | What it provides | What it does not automatically establish |
|---|---|---|
| Issue trackers | Record what needs to be done. | What decisions an agent is authorized to make. |
| Coding agents | Plan and execute development work. | Coding agents may provide permission controls, approval prompts, and activity logs. These do not, by themselves, establish an end-to-end process connecting what was authorized, what the agent did, the evidence produced, and the operator's final verdict. |
| Pull requests | Present changes for review. | Visibility into every consequential decision made during implementation. |
| CI/CD | Runs automated checks and delivery workflows. | Proof that the original product outcome was achieved. |

These are useful tools. The gap is not that they lack controls, but that those controls do not automatically form a single, durable chain from what was intended to what was authorized, executed, proven, and accepted.

**What broke is review as the mechanism of control.** AI agents can now plan, implement, test, review, and document work faster than one person can read it. In one four-day stretch on my own project, agents produced 144 small scripts against a live system. Each one carried a decision nobody had reviewed, because nobody reviews 144 of anything. Every skimmed *"looks good"* accepts decisions the operator did not actually judge, and nothing records that it happened. Tickets and chat transcripts were built to coordinate humans. They preserve the conversation, but not a durable record of intent, authority, action, and evidence.

> Trust changes hands one reflexive approval at a time, until the person accountable for the project no longer knows what is in it.

### What Operator-Led Software Development changes

The answer is not to watch every keystroke or make agents wait for permission at every step. A human operator sets the intent and approves a Plan that names, before work begins, the outcome and the evidence that will prove it. Approval grants a bounded Lease: the agent executes within it, makes the ordinary decisions the work requires, and returns to the operator when a boundary is crossed. Its actions and evidence stay on the record. The operator judges the result against the approved Plan and records a verdict.

**Agentic tools determine what an agent *can* do. This method establishes what it *may* do, under whose authority, and what must be proven before the outcome is accepted.** It does not replace coding agents, issue trackers, or CI/CD; it is the operating model for using them when agents perform the work.

**The claim**

AI agents will produce and change software faster than people can reasonably inspect it. They will also make investigation, repair, and translation cheaper, increasing the volume of work that needs judgment.

[Security research](https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/) has identified vulnerabilities in AI-generated code, reinforcing the need to verify changes before acceptance. Whoever is accountable for a codebase needs a durable way to decide which outcomes enter it. That is what this method provides.

### When you do not need this

This method has a cost: a Plan to read, a verdict to give, a record to keep. It earns that cost only when agents do more than you can review line by line. You do not need it when:

- the work is throwaway: a prototype, a spike, a script you will delete this week;
- one agent makes small changes that you read in full before you accept them;
- nothing rides on the outcome: no users, no data, nobody else who has to trust what was built.

You need it when agents do more than you can follow, when more than one of them works on the same codebase, or when someone will later ask who approved a change and why.

A small process that is followed beats a complete one that is ignored. If this one would be ignored on your project, do not adopt it there.
## 2 · What we value

The items on the right can be useful. They must not substitute for the items on the left.

| We value | over |
|---:|:---|
| **accepted outcomes** | completed activity |
| **explicit authority** | assumed permission |
| **evidence** | confidence |
| **durable decisions** | conversational memory |
| **dependency clarity** | collision discovery |
| **bounded autonomy** | constant intervention |
| **economic visibility** | token anxiety |
| **durable learning** | ceremonial compliance |
| **a small process that is followed** | a complete process that is ignored |

## 3 · Thirteen principles

Each one stands on its own. Each has its own anchor (`#p1` … `#p13`), so it can be quoted directly.

<a id="p1"></a>
### p1 · The operator is in command.

> "AI agents may propose and execute. The human operator alone sets direction, grants authority, and accepts outcomes."

Responsibility does not travel with the work. Aviation has the right phrase for it: the pilot in command is *"directly responsible for, and the final authority as to, the operation"* of the aircraft, whether or not their hands are on the controls. The operator remains accountable for every change they accept, even when agents did all the typing.

<a id="p2"></a>
### p2 · Authority is a lease: granted, bounded, and temporary.

An assignment is a lease, not ownership. It names the agent, the piece of work, what they may touch, and the conditions under which they have to come back to the operator. It does not last forever, and it does not stretch to cover whatever seems related. **Having access to a system is not permission to change it.**

<a id="p3"></a>
### p3 · AI agents propose and execute; the operator decides what they may decide.

AI agents are capable contributors. They are not the authority on the product. They can investigate, propose, build, test, review, document, and argue with the framing. Inside a lease, an agent makes the ordinary decisions the work requires. What it cannot do on its own is change the goal or the priority, widen the scope in any meaningful way, take on new risk, or accept its own result on the operator's behalf: those decisions return to the operator. Different agents have different capabilities. None has authority by default. Whatever authority an agent exercises was granted by the operator.

<a id="p4"></a>
### p4 · One question, one recommendation.

When a decision goes to the operator, it should be one question with a recommended answer. An agent that hands over a menu of options, instead of weighing them and recommending one, is passing its work upward, not asking for authority. Enough of those menus and a perfectly sound process starts to feel unbearable. We learned this the hard way.

<a id="p5"></a>
### p5 · Decisions arrive in product language.

The operator should not have to turn intent into technical instructions. Decisions come to them in the language of the product: what is changing, why it matters, what it costs, what could go wrong, and what they are being asked to decide. The technical detail lives behind the interface, where the operator can go looking for it but does not trip over it.

<a id="p6"></a>
### p6 · Challenge the framing before it gets expensive.

An AI agent should push back on weak framing while the work is still being shaped, when changing course is cheap. Once implementation starts, changing the framing gets expensive. A proposal with nothing under "where the framing is wrong" usually has not looked hard enough.

<a id="p7"></a>
### p7 · "It should work" is not evidence.

Evidence should match the risk: tests, observed behaviour, measurements, review findings, a demonstration someone else can reproduce. Evidence must be inspectable or reproducible, not merely reported by the agent. Decide what will count as proof before the work starts, and make sure the checks can actually fail. A confident sentence in an approved plan is not evidence, however well it is written.

<a id="p8"></a>
### p8 · Work is closed by evidence and acceptance, not by saying so.

Work is not finished because an agent stopped working on it. Implementation and acceptance are two different states: *implemented, awaiting acceptance* is an honest description; *done* is not. Technical checks can be automated and reviews can be delegated. Accepting the result is a human act. A rejection says what is missing and sends the work back with its history intact.

<a id="p9"></a>
### p9 · Nothing is hidden.

Failed attempts, rework, uncertainty, and cost all stay on the record. When a number is unknown, it is recorded as unknown, not as zero. Tokens consumed are not productivity. Cost is read against what was accepted, what had to be redone, and what was learned. Cost is context, not a score.

<a id="p10"></a>
### p10 · Durable decisions over conversational memory.

Any decision that changes direction, scope, authority, priority, or accepted risk has to survive outside the conversation it was made in: the question, the options, the operator's choice and their reason, when it took effect, and what it touched. A chat log is not a place to keep facts you will need next month.

<a id="p11"></a>
### p11 · No process theatre.

Every field, status, meeting, and metric has to help someone authorize, execute, prove, accept, or learn. If it does not, remove it. The method has no sprints or recurring ceremonies of its own; the work itself creates the events. A template filled in for form's sake is the theatre this document is trying to get rid of. A small process people follow beats a complete one they ignore.

<a id="p12"></a>
### p12 · It governs how a system is built, not how it behaves once it is running.

This method covers proposing, authorizing, executing, proving, and accepting. Its job ends when an outcome is accepted. What the finished system does in production is the business of that system's own controls, which have to work whether or not the build tooling is reachable. That is a boundary, not a gap. A method that also tried to govern every system it helped build would be an opinion about running a business bolted onto an opinion about building one.

<a id="p13"></a>
### p13 · The operator receives decisions, not transcripts.

An agent may do a great deal of work. What reaches the operator is what they need to decide: what happened, what is unresolved, what is assumed, and what is being asked of them. Evidence is cited, not narrated. The full record remains addressable underneath and is never the default reading. When the operator asks to see under the hood, the agent shows it in full and without another summary. Brevity is the default, never a refusal: an operator looking at the work is exercising command, not wasting the agent's time.

One exception is deliberate: **the artifact under decision is never summarised.** A Plan, a proposed outcome, or acceptance evidence is read in full when the operator is deciding on it. A summary can orient the decision; it cannot substitute for reviewing the thing being approved.

This is not a courtesy. If deciding requires reconstructing what the agent did, the method has moved the cost rather than removed it, and the operator will stop reading — which is the same as not being in command.

## 4 · The loop: seven phases

Work moves through seven phases. Each marks a real change in certainty or authority, not merely a change in status. Two belong to the operator alone.

**Capture → Shape → Authorize** (operator) **→ Execute → Prove → Accept** (operator) **→ Learn**

*The loop is not strictly linear. A rejection returns work for correction with its history intact.*

1. **Capture** — An idea, request, defect, or concern is recorded without pretending it is ready. Capture protects the thought from being lost; it does not authorize work.
2. **Shape** — The problem, desired outcome, proposed scope, dependencies, risks, alternatives, and acceptance evidence are made clear enough for a decision. Shape is finished when there is a proposal: a document the operator can decide on, not a form someone filled in.
3. **Authorize** — The operator chooses whether the work should proceed, its priority, its owner, its boundaries, and its investment appetite. What the operator authorizes is a Plan: the proposal Shape produced, read in full. Without a Plan there is nothing to authorize. Authorization creates a lease.
4. **Execute** — The assigned AI agent works within the lease and may make the ordinary implementation decisions the outcome requires. Any material scope expansion, new risk, collision with another agent, or exhausted investment appetite returns control to the operator.
5. **Prove** — The agent produces the evidence required by the authorized proposal, appropriate to the risk. The judgment that follows is the operator's alone.
6. **Accept** — The operator determines whether the evidence proves the authorized outcome. A rejection states what evidence or outcome is missing and sends the work back without erasing its history.
7. **Learn** — Material surprises become durable knowledge: a decision, a new rule, a defect, a changed acceptance condition, or an improvement to this process. Learning is complete only when it can change future behaviour.

**The Plan is the spine of the loop.** Shape produces it. Authorize approves it and fixes what was authorized. The lease grants authority to execute it. Activity records what was done under it. Prove produces the evidence it required. Accept judges the result against the outcome it named. A Plan authorizes nothing by itself; it becomes binding only when the operator approves it.

**An example, not a template.** An agent is asked to improve login performance without changing authentication behaviour.

- **Plan:** Reduce login latency below an agreed threshold without changing authentication behaviour. The Plan names, before work begins, the measurements and regression tests that will count as evidence.
- **Authorize:** The operator approves the Plan and grants a bounded Lease: this agent, this change, this scope.
- **Execute:** The agent implements the change within the authorized scope. A change to authentication behaviour is outside it and returns to the operator.
- **Prove:** The agent submits its performance measurements and regression test results against the conditions the Plan named.
- **Accept:** The operator judges the evidence against the approved Plan and records a verdict.

> **What Accept does not mean.** Accept is a judgement about proof, not about delivery. Nothing here records whether the work ever reached anyone, so an outcome that is accepted and never released is not yet a product outcome. Release is not an eighth phase, on purpose: until there is something to release, a release record would be a field nobody reads. Better to say the limit out loud than have someone discover it during an incident.

## 5 · The operating model

### The operator owns the product

- defines product intent and goals;
- chooses which Features matter and their order;
- authorizes work and assigns agents;
- resolves ambiguity, conflicts, and risk decisions;
- changes or stops work when the expected value no longer justifies the investment;
- accepts or rejects outcomes based on evidence;
- remains accountable for every change they accept, even when agents performed the work.

### The AI agents are capable contributors

- investigate and explain; propose designs, plans, and decompositions;
- implement authorized changes; test, review, and document;
- identify new work, defects, risks, and dependencies;
- challenge framing when the requested work would not achieve the goal.

**Without operator authority, never:** change the goal or priority · expand scope materially · take on new risk.

**Never, under any authority:** accept their own outcome.

**Never hide:** failed attempts · rework · uncertainty · cost.

**Evidence governs claims:** an agent does not declare a dependency resolved without evidence.

**Access is not authority:** having access to a system does not give an agent permission to change it.

### The records the method needs

The method does not prescribe a tool. It requires four records for every piece of authorized work: the **approved Plan**, **what was done under it**, **the evidence** it produced, and **the operator's verdict**, together with the decisions that changed direction, scope, authority, priority, or accepted risk. Keep them in whatever tools your team already uses. [The practice](https://operatorled.org/practice) ([practice.md](practice.md)) describes one complete way to keep them: a structure of work, the states a record shows, the anatomy of a proposal, and two ledgers.

### Two kinds of dependency

One work item has at most one executing owner unless collaboration is explicitly authorized. Several agents may investigate or review the same item, but their activities stay separately visible. And two kinds of dependency must not be confused. A **product dependency** means one outcome genuinely requires another outcome first. An **execution collision** means two activities may alter the same files, data, or external state. The first affects product order. The second affects safe coordination. Neither should be inferred only after a merge conflict occurs.

### Practices deliberately rejected

- **Backlog as authority.** Being recorded does not mean being approved.
- **Agent self-assignment without operator intent.** Availability is not priority.
- **Permanent assignments.** Leases expire or return for a decision.
- **Hidden rework.** A failed approach remains part of the history.
- **Conversation as memory.** Durable facts and decisions belong in the project.
- **Completion by assertion.** Evidence and acceptance close work.
- **One status for everything.** Execution, blockage, and acceptance are different facts.
- **Provider comparison by raw tokens.** Token systems are not economically or technically equivalent.
- **Process theatre.** A field, status, meeting, or metric must help authorize, execute, prove, accept, or learn — or be removed.
- **Premature platform building.** Abstraction is earned through repeated use.
- **The process as its own client.** Using the method to govern its own tooling produces ceremony about ceremony. The one day this process was pointed at its own development, it generated fifteen operator decisions and came close to being abandoned. It has to earn its keep on real work.

We also reject, as measures of success on their own: agent utilization, tokens per task, story points, velocity, burndown, and the number of items closed. Every one of them can improve while the product gets worse. What we look at instead: accepted outcomes and what they changed, time spent waiting for a decision, how often work is accepted the first time, rework as a share of total investment, defects found after acceptance, and how old the active leases and blocked items are.

## 6 · The vocabulary

A short glossary. These are the terms the rest of this document assumes.

- **Operator** — The one human who sets intent, grants authority, and accepts outcomes. Accountable for every change they accept, even when agents did the work.
- **AI agent** — A capable contributor — software that plans, writes, tests, and reviews under a human's direction — that may propose and execute, and decides only inside the authority it was granted.
- **Intent** — What the operator is trying to accomplish, stated as an outcome rather than a task and recorded in the structure of work. A Feature records the product outcome being pursued; a Story records the bounded outcome beneath it. Every piece of work leads upward to the intent it serves. Intent is what authority is granted for.
- **Plan** — A proposal, written to [the anatomy](https://operatorled.org/practice#anatomy), that an agent submits and the operator decides on. Proposed until decided; authorizes nothing by itself.
- **Lease** — Authority with edges: who may act, on what, within what scope, and until when. Created when the operator approves a plan; closed by the verdict.
- **Activity** — One recorded action by an agent under a lease, against the Plan it executes. Not a log line: an authorized action with its provenance attached.
- **Evidence** — Proof appropriate to the risk, attached to the acceptance conditions fixed before the work began.
- **Submission** — The agent's account of a result: what was done, what was not, and the evidence for each condition. Puts the work in Awaiting Verdict.
- **Verdict** — The operator's judgment on a submission: accept, reject, redirect, or stop, with a reason in the operator's own words.
- **Decision** — Any recorded operator act that changes direction, scope, authority, priority, or accepted risk. Append-only. The reason is part of the record.
- **The loop** — Capture → Shape → Authorize → Execute → Prove → Accept → Learn. Authorize and Accept are the operator's alone.

## 7 · The final test

At any moment, the operator should be able to answer:

- Why are we doing this work?
- Who authorized it, and under what lease?
- Which agent is acting, and within what boundary?
- What does it depend on or collide with?
- What has it cost?
- What evidence has it produced?
- What decision is required from me?
- How will we know the outcome is accepted?



---

**Manifesto for Operator-Led Software Development** · version 1.0 · published 7 September 2026 · last revised 12 December 2026
Proposed and authored by Raguvind Tharanitharan · [raguvind.com](https://raguvind.com). First written 19 August 2026, while running two real projects. The term **Operator-Led Software Development** is coined in this document.
This is a governing document, not scripture: anyone can propose a change, I decide, and [the amendment log](https://operatorled.org/amendments) ([amendments.md](amendments.md)) records what happened, with the problem that prompted each change (21 entries, the latest on 12 December 2026). To propose one, open an issue or a pull request on [the public repository](https://github.com/raguvindtharanitharan/operatorled.org), or write to me through [raguvind.com](https://raguvind.com).
This document may be freely copied in any form, in whole or in part, with attribution to its author and this address. Licensed under [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
