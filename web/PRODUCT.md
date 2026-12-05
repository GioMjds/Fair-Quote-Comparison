# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Consumers who have received several price quotes and need to decide which one is fair. They open the product mid-decision, usually with quotes in hand (documents, emails, or numbers), and want a clear answer, not a research project. Signed-in users only (Clerk authentication); one user role in the first version.

## Product Purpose

Fair Quote Comparison helps a consumer judge whether the quotes they received are fair. It lines the quotes up on a common basis and shows which are fair, overpriced, or missing items. Success is the user finishing with a confident decision on which quote to accept, or what to push back on.

## Positioning

Not a plain side-by-side price table. The product does two things together: it normalizes quotes so scope and terms are comparable, and it benchmarks each quote against market reference data, so fairness is judged against the market and not only against the other quotes.

## Operating Context

Single-user, task-based sessions: enter or import quotes, review the normalized comparison, read the fairness verdict. Data persists per signed-in user (PostgreSQL on NeonDB via Prisma; API in NestJS; web in Next.js App Router).

## Capabilities and Constraints

- First version covers one quote category and one user role. The category is not yet decided.
- Quote data is personal and financial: it must not appear in code, fixtures, or logs.
- Source of the market benchmark data is not yet decided.
- Undecided: how quotes are entered (manual form, file upload, or both).

## Evidence on Hand

No real quotes, benchmark data, testimonials, or customer proof exist in the repository. Do not fabricate any of these in copy or UI.

## Product Principles

- Give a verdict first, then the reasoning behind it.
- Make quotes comparable before judging them: normalize scope and terms.
- Judge fairness against the market, not only against the other quotes in hand.
- Treat the user's quote data as private and sensitive.
- Stay honest about uncertainty: never present a verdict the data cannot support.
