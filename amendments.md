# The amendment log

## How the manifesto changed, and why.
 is a governing document, not scripture. A change must record the observed problem that prompted it, which principle or practice changes, why the replacement is expected to work better, and the date and operator decision. AI agents may propose amendments. They may not quietly change the operating model while implementing the tooling.
 entries, newest first · 19 August to 12 December 2026 · covers [the manifesto](https://operatorled.org) ([manifesto.md](manifesto.md)) and [the practice](https://operatorled.org/practice) ([practice.md](practice.md))

*This is the same text as [operatorled.org/amendments](https://operatorled.org/amendments), in Markdown. The page is canonical; the two change together.*

---

> **The log below is this document's own history, with the project names left in.** It was written while running two real projects: a small algorithmic trading firm and a software-development project that implements the method. Every entry started as a problem somebody actually hit. The entries have not been cleaned up after the fact.

### 12 December 2026 — When you do not need this.

Observed problem: the manifesto said where the method applies but never where it does not. A method that claims to fit every situation reads as a pitch, and it contradicted the document's own value of a small process that is followed over a complete one that is ignored. As with the other changes of this day, this is a judgment about readers, not yet a measurement.

What changes: a short part at the end of section 1, after the claim, names the cases where the method's cost is not worth paying (throwaway work, small changes read in full, nothing riding on the outcome), the cases where it is, and says plainly not to adopt the method where it would be ignored. No principle changes.

Why this is expected to work better: a reader deciding whether this is for them gets an honest answer, and the method is held to its own rule against process theatre. It will be checked by whether readers who say it is not for them give the reasons listed, or reasons this part missed. Date and decision: 12 December 2026, operator RT.
### 12 December 2026 — The amendment log moves to its own page.

Observed problem: the log had grown to about 3,700 words, close to half of the manifesto page. A first-time reader who reached the end met a long run of dated entries, many written in the terms of the reference implementation, before the invitation to respond. The log is the document's history and its evidence, and it had come to stand in the way of the document it records. As with the two changes before it, this is a judgment about readers, not yet a measurement.

What changes: every entry moves to this page unchanged, word for word, in the same order. The manifesto's own section on how it changes moves to its footer: the rule in one sentence, a link to this log with its count and latest date, and how to propose an amendment. Nothing in the log is edited or removed. Changes to the practice page are recorded here too.

Why this is expected to work better: the manifesto ends with its final test and the invitation to respond, and the history stays one click away, whole, for anyone checking how the method came to be. Date and decision: 12 December 2026, operator RT.
### 12 December 2026 — The method and one way to practise it, on two pages.

Observed problem: next to the values, the principles and the loop, the manifesto carried one concrete way of running the method: a fixed structure of work (Feature, Spec, Story, Task, Bug), four named record states, a ten-part proposal template, and two ledgers with their fields. A reader whose team already tracks work in another tool could take that for the method itself and conclude they would have to replace their tools, although no principle asks for that. As with the opening, this is a judgment about readers, not yet a measurement.

What changes: those parts move, word for word, to a second page, [the practice](https://operatorled.org/practice) ([practice.md](practice.md)), which says what it is: one complete way to practise the method, to use whole or not at all. The manifesto keeps the definition, the values, all thirteen principles, the loop with its worked example, the operating model, the two kinds of dependency, the practices rejected, the vocabulary of the method and the final test. The loop's phases no longer carry the record-state labels, which now live with the states on the practice page. A new paragraph in the operating model names the records the method requires in any tool: the approved Plan, what was done under it, the evidence, the operator's verdict, and the decisions that changed course. No principle changes.

Why this is expected to work better: a reader can agree with the method without adopting one way of keeping its records, the way a team can hold the values of the Agile Manifesto without running Scrum. It will be checked by asking readers who track work in other tools whether their team could work this way, before and after. Date and decision: 12 December 2026, operator RT.
### 12 December 2026 — The page opens with the claim, not the question.

Observed problem: the first screen asked why a new development process was needed and answered in general terms, while the method's most distinctive sentence, that agentic tools determine what an agent *can* do and this method what it *may* do, sat in the middle of section 1, below where a first-time reader is likely to stop. This is a judgment about first-time readers, not yet a measurement: no reader data existed when the change was made.

What changes: the opening states the problem as a declaration (coding agents now do more than anyone can follow; review alone can no longer keep a person in control), and the *can* and *may* sentence follows it, before the definition. The sentence also stays in section 1, where the argument reaches it. The definition, the values and every principle are unchanged. The byline is shorter; when the document was first written, and that the term is coined here, move to the footer.

Why this is expected to work better: a reader meets what is different about the method on the first screen. It will be checked rather than assumed: people shown the old and the new opening are asked what this is and who it is for, and the support count is compared before and after. Date and decision: 12 December 2026, operator RT.

### 25 September 2026 — The ledgers describe the method, not the tooling.

Observed problem: the ledger section mixed the method's recordkeeping requirements with collection details about providers, models, APIs, and terminal sessions. The reader had to separate the durable principle from one possible implementation.

What changes: the section now defines the activity ledger and decision ledger in method terms. It keeps the requirement that unknown cost remains unknown and that failed attempts, rework, uncertainty, and cost stay visible. It removes the mechanics of how a particular system may collect those facts.

Why this is expected to work better: the manifesto states what every implementation must preserve without prescribing its instrumentation. Date and decision: 25 September 2026, operator RT.

### 25 September 2026 — One claim in place of two bets.

Observed problem: the two future-facing bets made the same argument at greater length: agents will increase the volume of work that requires human judgment. Their speculative detail interrupted the transition from the problem to the method.

What changes: the two bets become one claim. Agents will produce and change software faster than people can reasonably inspect it, while making investigation, repair, and translation cheaper. The supporting security citation and the conclusion remain: accountable people need a durable basis for deciding what is accepted. No principle, lifecycle phase, or operating responsibility changes.

Why this is expected to work better: the reader reaches the method sooner without losing the premise that makes the method necessary. Date and decision: 25 September 2026, operator RT.

### 25 September 2026 — The operator receives decisions, not transcripts.

Observed problem: a process can preserve every action and still make the accountable person reconstruct the work from long agent reports. The record becomes another place to read rather than a means of exercising judgment. Principle 5 governs the language of a decision, but it did not govern the reports that fill the time between decisions.

What changes: a thirteenth principle. Agent reports state what happened, what remains unresolved, what is assumed, and what the operator is being asked to decide. Evidence is cited rather than narrated. The complete record stays addressable underneath and is shown in full whenever the operator asks. The artifact being decided is the deliberate exception: a Plan, proposed outcome, or acceptance evidence is reviewed in full, not through a summary.

Why this is expected to work better: compression saves the operator from reconstructing context without hiding the work. The operator can stay in command at normal speed, while retaining the ability to inspect every detail when judgment requires it. Date and decision: 25 September 2026, operator RT.

### 21 September 2026 — A fourth record state, Needs Revision.

Observed problem: Backlog is defined as "captured, nothing authorized", and the lifecycle returned rejected work to it. A Story that had consumed a Plan, a Lease and a verdict then read as if none of that had happened; the record hid an authorization cycle and its investment behind the word for work never started.

What changes: a rejection derives **Needs Revision**, the record's fourth state beside Backlog, In Progress and Awaiting Verdict. It holds until a new Plan is approved, when the work is In Progress again, or until a later verdict stops or redirects it. It is derived from the newest verdict and the Plans after it, never stored.

Why this is expected to work better: the operator and the agent read what happened from the state alone, without opening the history, and Backlog keeps its one meaning.

### 21 September 2026 — The Initiative is renamed the Story.

Observed problem: in Jira and the portfolio tools this document's readers come from, an Initiative sits *above* Epics and Features — a quarter-long effort spanning many of them. This document put it below the Feature, so the word pointed the wrong way on first sight, and the reference implementation was about to give that level a permanent identifier.

What changes: the level is the **Story**, `STORY-001`. A Story is a bounded, verifiable outcome that advances one Feature, and the unit the operator authorizes and accepts. It may be user-facing or technical; either way it states what becomes true when it is done, not how. It defines what it includes, what it excludes, and the conditions the operator will judge its evidence against. It is delivered through an operator-approved Plan; only one Plan may be approved and current for a Story at a time, and rejected and superseded Plans keep their history. Two corrections were made on the way, both to the author's own first draft: a Story is an outcome, not a change, because a change names a mechanism; and what must change belongs to the Plan, not the Story, or the Story becomes a small Plan nobody read. Approving a Plan is not accepting the Story; the outcome is judged on evidence, afterwards. Records on the old store keep their `INIT` identifiers; history is not renamed, and the earlier entries below still say Initiative.

Why this is expected to work better: to the people this method is for, Story already means the bounded, owned, accepted unit under a Feature, with the outcome sentence and the acceptance criteria they know. Its one piece of baggage — sprint sizing — is named and refused: a Story is as large as one decision to authorize, and is never estimated in points. A borrowed word with the opposite meaning cost every new reader an unlearning; a familiar word with one stated difference costs them a sentence.

### 17 September 2026 — The problem before the method, and the Plan as a contract.

Observed problem: the first reader from outside the two projects could not tell from the page what problem this solves or how it differs from the agentic coding tools people already use. The argument for it was spread across Section 1 and repeated itself; "seven states" and the three record states still shared a word the 23 August entry had separated; the structure of work was drawn as a row of five cards, with the optional Spec looking like a level of its own; and the two-ledgers passage could still be read as claiming automatic cost tracking, which the 20 August entry had corrected once already.

What changes: the page opens by asking why a new development process is needed for AI agents, and states the problem before the definition. Section 1 runs in one order — what changed, the historical comparison (with the absolute claims about Agile and DevOps removed), what existing tools provide and do not automatically establish, the 144-script incident, what this method changes, the two bets — and the security citation is framed as evidence of a specific risk rather than a universal comparison. The loop is seven *phases* with three record states, a note says it is not strictly linear, and one worked example follows the Plan-as-spine paragraph. The anatomy of a proposal gains proportionality: the obligation is to make the decision possible, not to fill every heading. Its two rules now say what freezes at approval, that changing the approved contract is a new operator Decision recorded in the Plan, and that acceptance is judged against the approved contract including authorized amendments. Principle 7 adds that evidence must be inspectable or reproducible, not merely reported by the agent. The structure of work is drawn as a tree with the Spec attached to the Feature. The ledgers passage separates what the method requires from what the reference implementation records.

Why this is expected to work better: a reader meets the problem, the gap, and the method in that order and in one place, and the document uses its own terms — phases, record states, contract, Decision — the way the record does. What is given up: the concluding paragraphs after the two bets, whose scope statements already lived in the operating model and the vocabulary. Same day, presentation only: section links open from a Contents button on narrow screens, headings clear the sticky bar when navigated to, the permalink says *copied!* or *copy failed*, and readers who prefer reduced motion get none. Date and decision: 17 September 2026, operator RT, after the first external review.

### 8 September 2026 — The Plan is the spine of the loop.

Observed problem: the method described Shape, authorization, leases, evidence, and acceptance, but did not clearly name the object connecting them. What changes: the Plan is now explicitly the thing the operator authorizes. Shape produces it; authorization fixes it; the lease grants authority to execute it; Prove produces the evidence it requires; and Accept judges the result against the outcome it names. A Plan authorizes nothing by itself — it becomes binding only when approved by the operator. Why this is expected to work better: there is now one durable reference for what was proposed, what was authorized, what was executed, and what must be proven. Date and decision: 8 September 2026, operator RT.

Note, same day: the Activity vocabulary entry said an Activity is recorded "against one plan step." That is the reference implementation's discipline, not the method's. The method requires that an Activity happen under the authority of the approved Plan; the entry now says "against the Plan it executes."

### 7 September 2026 — The structure of work is rooted at the Feature.

Observed problem: the structure of work was drawn with a North Star at its top, as though product purpose were a level of the hierarchy. It never was. It is not authorized, leased, executed, proved, accepted, or closed; the reference implementation records it as text on the project, not as work. Meanwhile the method had begun treating "intent" as its first concept, and placing product purpose above the Feature blurred where actionable intent is actually recorded.

What changes: the structure of work is Feature → Initiative → Task and Bug, with a Spec as an optional design record attached to a Feature. The Feature is the root of recorded intent and must state why it matters in its own words; that is where "why are we doing this work?" is answered. Product purpose remains context a project may record, outside the structure of work; the method begins when purpose becomes a concrete product outcome worth pursuing. What is given up: the recorded criterion above the Feature ("does it move the product toward the North Star?"). Choosing which Features matter was always the operator's act, and it now rests on the operator's judgment and the Feature's recorded reason rather than on a test against a higher record.

Why this is expected to work better: every level of the tree is now something that moves through the loop, the method stops prescribing a product-purpose artifact it never governed, and the reference implementation and the description finally match. Date and decision: 7 September 2026, operator RT.

### 6 September 2026 — Two values, tested against the method.

Observed problem: preparing the values for a public reader, each pair was checked against what the rest of this document actually says. Two did not hold up. "Dependency clarity over a crowded task list" contrasted a real value with the wrong failure: the claim is not about visualization but about *when* structure is known — declared beforehand, or discovered through a merge conflict — and the "two kinds of dependency" principle had been left out of this page entirely, so the value stood there with nothing under it. "Learning over ceremonial compliance" set a state against a vice, and "learning" alone did not say which kind: a retrospective also counts, and the seventh state requires more than that.

What changed: "dependency clarity over **collision discovery**"; "**durable** learning over ceremonial compliance," borrowing the word already carried by "durable decisions" two lines up; the two-kinds principle restored under the operating model. "Economic visibility over token anxiety" was examined and kept: it names a specific anti-pattern this document rejects. All nine values now describe things the method can defend line by line. Date and decision: 6 September 2026, operator RT.

### 5 September 2026 — The name.

Observed problem: the working name, "Operator-Led PDLC," was an adjective carrying a non-standard acronym the reader had to decode before caring, and the bare adjective carries an unrelated private-equity meaning. Two days of research — registry checks, collision searches, the naming histories of Agile, Lean, DevOps, and the OODA loop — and one deliberate re-opening settled the formal name as **Operator-Led Software Development**: the template Agile itself used, whose founding document was the *Manifesto for Agile Software Development*.

What changed: the title, and every "PDLC" that named the concept now names it; every "PDLC" that meant the seven states now says "the lifecycle," which is what it always meant. The concept names the discipline; the reference implementation covers the whole lifecycle from intent to acceptance. Date and decision: 5 September 2026, operator RT.

### 30 August 2026 — The scope, stated plainly.

Observed problem: a conversation about what the reference implementation is worth building and selling as drifted into framing it as a governance platform for ATAM's production system. The operator corrected it: the method governs how a project gets *built*; ATAM's own governance — the order gate, the authority rules, the data guard — runs its production behaviour entirely on its own, with or without the build tooling reachable. Nothing in this document said that boundary plainly before.

What changed: a new section states it directly. Why this is expected to work better: without it, the document invites exactly the conflation that just happened — mistaking build-time authorization for runtime governance, which are different jobs with different owners. Date and decision: 30 August 2026, operator RT.

### 29 August 2026 — The Feature Spec, and Steps before a new Task.

Observed problem: retiring one employee (the control) produced three separate Plans in a row — TASK-037, then BUG-026, then BUG-027 — each re-arguing the same wind-down design because nothing durable held it above the Plan level; earlier the same week, an agent stopped mid-investigation because a Task did not yet exist for it, the same over-ceremony this document already names as a risk. Research into how other agent-native teams work confirmed the fix is not a heavier document — one such team moved to *less* upfront design, not more, once agentic coding became the default — but a short, optional Spec above the Initiative, and a clear line between foreseen sub-work and genuinely new work.

What changed: a Feature may carry a Spec — short, optional, proportional, never mandatory. Separately, a Task's Plan may grow more Steps for foreseen work inside its already-approved scope with no new authorization; work outside that scope is always a new Task or Bug with its own Plan. That line is the operator's, drawn by what was already approved — never the agent's, drawn by convenience. Why this is expected to work better: it removes the repeated re-argument without removing the checkpoint that matters — the moment the operator names a specific agent for a specific slice of work. Date and decision: 29 August 2026, operator RT.

### 23 August 2026 — Capture opens to agents.

The operator, after the create fence stalled three fully-drafted records behind copy-paste ceremony: "this is just creating too many roadblocks." The ruling stands on this document's own line — capture does not authorize work. Agents may now create initiatives, tasks and bugs directly: attributed, Backlog, unranked, and inert until the operator approves a plan — the gate where the conditions they wrote are read before they are armed. What stays the operator's alone: projects and features, plan approval, verdicts, resume, waive, and the order. The honest cost, accepted knowingly: the backlog can now grow without the operator's keystroke — agent opinions accumulate as records, kept legible by attribution and the unranked tail.

### 23 August 2026 — States are states, not commands.

The operator: "Authorize feels more like an action rather than a state." The lifecycle labels the record shows were renamed — Authorize became **Backlog**, Execute became **In Progress**, Verdict became **Awaiting Verdict** — because a verb in a state column reads as an order, and the worst offender read as an order to the operator. The phase names keep their verbs: phases are acts, states are conditions, and the two had been sharing words they should not share. Landed as one change across the stored values, the code gates, both agent surfaces, the screens and these documents, because a record that says one word while the screen says another is a record-versus-report defect of our own making.

### 21 August 2026 — The boundaries name the procedures.

Observed problem: the operator asked where a plan says which skill to use, and nothing did — the anatomy named files but not the skills, house patterns or rituals the work would follow. The best proposal on record did it by instinct ("this is the house style, not a new invention"), which is exactly the kind of instinct that should be a requirement instead. Part four of the anatomy now demands the procedures by name, and departures from one argued like any other design decision.

### 20 August 2026 — Five changes, after two days of lived use.

Proposed by the agent in a review of this document against two days of lived use, and carried in the decision by which operator RT made this file the single source of the operating model:

1. *The activity ledger and AI investment sections stopped claiming automatic tracking.* Across the sixteen activities ever recorded, every one was self-reported, every usage Unknown, and a dollar cost was calculated zero times — the sections described a system that has never existed. Naming the precondition marks what must change before the economics become real instead of letting a reader build on a falsehood.
2. *"The process as its own client" joined the rejected practices.* The one day this process governed its own development produced fifteen operator decisions, nearly all about the tool, and ended with the operator close to abandoning it. The model survived by finding a real client; the list now says so before anyone repeats the mistake.
3. *One question, one recommendation.* Decisions arrived as three- and four-option menus, and their accumulated weight was the other half of why a sound process felt unbearable.
4. *An Initiative's outcome names who can do what, and why.* The operator called Initiatives too difficult to understand. The readable ones already followed this shape; nothing required it, so the imported ones did not.
5. *The anatomy of a proposal.* Shape listed nouns — problem, boundary, risks — and the operator supplied a real proposal as the actual bar. Nothing in this document captured what makes such a document decidable, so the anatomy is now distilled from a proposal that worked rather than left to be rediscovered.

### 19 August 2026 — What Accept does not mean.

Observed problem: the operator asked how this process tracks releases and it does not, in any document or record. What changes: the lifecycle no longer implies that Accept is the end of the story. Why this is expected to work better: naming the limit stops the model claiming a completeness it does not have, and marks the point at which it must be designed rather than assumed. Date and decision: 19 August 2026, operator RT, who directed that the gap be recorded now and left unbuilt until there is something to release.

### Propose an amendment

The same rule applies to people: **anyone can propose a change, I decide, and the log records what happened.** If you disagree with a principle, or you work this way and want to say so, open an issue or a pull request against [the public repository](https://github.com/raguvindtharanitharan/operatorled.org), or write to me through [raguvind.com](https://raguvind.com). Changes that are accepted show up as dated entries in the log above, with the problem that prompted them.
