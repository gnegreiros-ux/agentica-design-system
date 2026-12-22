# ADR-110 — Versioning and support policy for the published packages

> **Date:** 2026-12-22
> **Status:** 🟡 Proposed
> **Decision-makers:** Guilherme Negreiros — Design System Lead
> **Type:** governance
> **Logical path:** decisions/ADR-110-versioning-and-support-policy.md
> **Read before:** VERSIONING.md
> **Relations:** VERSIONING.md, decisions/ADR-072-npm-package-architecture.md, decisions/ADR-102-token-annotation-schema.md

---

## Context

`@agentica-ds/tokens` and `@agentica-ds/components` are published and past 1.0, but
nothing told a consuming team what counts as a breaking change, how something is
deprecated, or what is supported.

## Decision

`VERSIONING.md` is the policy: Semantic Versioning per package; an explicit public API
that excludes primitive tokens and shadow DOM internals; deprecation for at least 90
days and one minor release before removal in a major; support for the latest major only,
on a best-effort basis; the last two versions of the four main browser engines' products.

## Rationale

- The public API follows the token layers: what Rule 4 forbids consuming (primitives) is
  not promised.
- A single supported major and no response time are what one maintainer can keep.
- A visual value change that keeps a token's intent stays minor or patch: tokens carry
  intent, not a pixel contract.

## Rejected alternatives

| Alternative | Reason for rejection |
|-------------|----------------------|
| Treat every visual change as major | Every contrast or spacing fix would force a major release. |
| Support the previous major as well | Backports have no one to carry them. |
| No deprecation delay while the user base is small | A consumer cannot plan an upgrade without one. |

## Consequences

- Removing or renaming a public token, property or event now takes two releases.
- The policy is applied by review; no automated check compares the public API between
  releases.
