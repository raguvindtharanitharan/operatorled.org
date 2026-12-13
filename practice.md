# The practice

## One complete way to practise Operator-Led Software Development.

Use it whole, or keep your own tools and meet the records the method requires.

> The [manifesto](https://operatorled.org) ([manifesto.md](manifesto.md)) says what Operator-Led Software Development is and what it values. This page says how one team keeps its records: a structure of work, the states a record shows, the anatomy of a proposal, and two ledgers. Nothing here adds a principle. If your team already tracks work in another tool, you need only what the method requires: the approved Plan, what was done under it, the evidence, the operator's verdict, and the decisions that changed course.

By **Raguvind Tharanitharan** · [raguvind.com](https://raguvind.com)
Part of the manifesto, version 1.0 · last revised **12 December 2026**

*This is the same text as [operatorled.org/practice](https://operatorled.org/practice), in Markdown. The page is canonical; the two change together.*

---

## 1 · The structure of work

Every meaningful item leads upward to the intent it serves. Product purpose, the reason the product exists, is context a project may record; it is not a level of this structure. The method begins when purpose becomes a concrete product outcome worth pursuing. The structure is Feature → Story → Task and Bug; a Spec is an optional design record attached to a Feature, not a level of its own.

- **Feature** — A product-level outcome worth pursuing, stated with a clear goal, why it matters, and a way to recognize success. Its state is derived from the work below it, and that work exists to advance the outcome.
- **Spec** *(optional artifact)* — A short design record attached to a Feature when important decisions need to survive across multiple Stories. It carries no authority on its own. Once the operator freezes it, changing it requires a visible amendment.
- **Story** — A bounded, verifiable outcome that advances one Feature, and the unit the operator authorizes and accepts. User-facing or technical, it states what becomes true when it is done, not how; it defines what it includes, what it excludes, and the conditions the operator will judge its evidence against. Delivered through an operator-approved Plan, one approved and current at a time; rejected and superseded Plans keep their history. Not a change, and not sized by a sprint: as large as one decision to authorize, never estimated in points.
- **Task** — Bounded work with a stated expected result. Work outside the approved scope becomes a new Task, not an extra step slipped into the current one.
- **Bug** — A record that the software did something other than what was intended. Bugs keep their own history, because they show where both the product and the process are going wrong.

## 2 · The record states

Work moves through the seven phases of [the loop](https://operatorled.org/#loop). The record shows where it stands with one of four states. The label describes a condition. It is not an instruction to the operator.

- **Backlog** *(from Capture until Authorize)* — Captured, but not yet authorized: nothing has been approved, and no lease exists.
- **In Progress** *(Execute)* — Executing under a lease.
- **Awaiting Verdict** *(Prove)* — A submitted result puts the record in Awaiting Verdict; the judgment that follows is the operator's alone.
- **Needs Revision** *(after a rejection at Accept)* — Rejected work has been authorized, done and found wanting, and the state says so. It is not Backlog. It holds until a new Plan is approved, when the work is In Progress again.

## 3 · The anatomy of a proposal

Shape produces a document, not a form. Its parts, in the order a reader meets them. The last three are written during and after the build. The depth of a proposal should match the scope and risk of the work. The obligation is to make the decision possible, not to fill every heading.

1. **In plain words**, before any detail: a story a non-technical reader can follow.
2. **Measurements taken today**, at a named commit, not impressions.
3. **The one idea this turns on**, argued against the alternative it beat.
4. **The boundaries, decided**, including the procedures the work will follow, by name.
5. **Deliberately not changed**, with the reason each thing stays as it is.
6. **Where the framing is wrong**: the proposal pushes back on itself first.
7. **How success is proven**, with checks that can actually fail.
8. **What the build found**: discoveries and corrections, left visible.
9. **Done when, as it finished**: gates that were not met are marked, not passed over.
10. **What this does not fix**: the limit, stated plainly.

Two rules go with it. **The contract freezes but the document lives**: approval fixes the scope, boundaries, and acceptance conditions. The Plan may accumulate implementation notes, discoveries, and evidence. Changing the approved contract requires a new operator Decision, and the authorized change is recorded in the Plan. Acceptance is judged against the approved contract, including any authorized amendments. **A proposal earns trust through evidence, not formatting.** Numbers taken from a real commit, a correction left visible, a gate marked as not met: those are what make it trustworthy.

## 4 · Two ledgers beside the work

The work hierarchy records what is being done and why. Two append-only ledgers record what happened around it. The **activity ledger** records each agent activity: who acted, under which Plan, when it began and ended, how it ended, its known cost, and the evidence it produced—or why it produced none. The **decision ledger** records every decision that changed direction, scope, authority, priority, or accepted risk, together with the question, the options, the operator's choice and reason, and what it affected.

The method requires these records, not a particular way of collecting them. A cost that is not known stays unknown rather than becoming zero. Failed attempts, rework, uncertainty, and cost remain visible because hiding them would make the record less truthful than the work.

## 5 · The vocabulary of the practice

The method's own terms are in [the manifesto's vocabulary](https://operatorled.org/#vocabulary). These two belong to the practice.

- **Backlog · In Progress · Awaiting Verdict · Needs Revision** — The four record states a work item shows: captured with nothing authorized; executing under a lease; submitted and awaiting the operator; rejected and waiting for a new Plan.
- **Feature · Story · Task · Bug** — The structure of work, top to bottom — every item leading upward to the intent it serves. A Feature may also carry an optional Spec when design decisions need to survive across multiple Stories.

Changes to this page are recorded in [the amendment log](https://operatorled.org/amendments) ([amendments.md](amendments.md)), under the same rule.

---

**The practice** · part of the Manifesto for Operator-Led Software Development · version 1.0 · last revised 12 December 2026
Proposed and authored by Raguvind Tharanitharan · [raguvind.com](https://raguvind.com).
This document may be freely copied in any form, in whole or in part, with attribution to its author and this address. Licensed under [Creative Commons Attribution 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
