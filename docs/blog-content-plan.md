# Halo Inspection blog: content plan

Site: haloinspection.ae (repo `halo-inspection-staging-v2`). Updated 15 December 2026.

## What was already there

The blog is live at `/blog` with 5 guides (sitemap confirms). It renders from `src/lib/blog-posts.ts` through the `[...slug]` route, has self-canonicals, BlogPosting schema and sitemap entries, and only appears on production builds (staging stays noindex).

Gaps found in the audit:

- Service pages never linked to the guides, so guides got little internal link equity and Google had no clear "this guide supports that service" signal. Only the footer linked to `/blog`.
- Guides linked to a service once, at the very end, always with the same anchor.
- Schema had no `dateModified`, breadcrumb, `isPartOf` or `inLanguage`.
- The `/blog` sitemap date was a fixed October date, so new posts didn't refresh it.

## What changed in this round

- Guides can now use `[anchor](/path)` inside paragraphs for in-context links to service pages.
- Each guide has an `alsoFor` list. Service pages show a short "Guides before you book" list (max 3) for guides that support them.
- Each guide ends with "More inspection guides" (3 links).
- BlogPosting schema now has `dateModified`, `inLanguage`, `isPartOf`, `about` (the service), plus a BreadcrumbList. An optional `updatedAt` field shows an "Updated" date.
- Sitemap: guides use `updatedAt` or `publishedAt`, and `/blog` uses the newest guide date.
- `scripts/verify-export.mjs` now expects 72 pages (4 new guides and `/blog/page/2`).

## Rules that protect the service pages

1. **Guides answer a question. Service pages sell the inspection.** A guide's title never starts with the service name, and never uses "[service] in Dubai" as its title or H1.
2. **One query, one page.** Before writing, check the target phrase against the service `seoTitle`s in `src/lib/content.ts`. If a service page already targets it, write the guide around a question (how, why, what to check) instead.
3. **Every guide links to its service page** in context, with descriptive anchors that vary from guide to guide. The service page links back through `alsoFor`.
4. **No prices, guarantees or legal advice.** Cite the source (law, developer or press) and say when to ask an adviser.
5. **Keep slugs once published.** If a slug ever has to change, add a 301 in `legacy-redirects.json`.

Watch item: `/blog/property-snagging-before-handover-dubai` has "snagging Dubai" in its slug and description. The title is a question, so the risk is low. If Search Console shows it ranking instead of `/services/handover` for "snagging Dubai", rewrite its description around "what a handover inspection can confirm" and keep the slug.

## New guides (published 15 Dec 2026)

| Guide | Search intent it targets | Supports |
|---|---|---|
| After handover in Dubai: which defects the developer still has to repair | developer liability after handover, 1-year installations and 10-year structural (Dubai Law 6/2019) | DLP inspection, re-inspection, handover |
| Moving into a Dubai rental: how to record the condition and protect your deposit | move-in condition checklist, security deposit (Law 26/2007 Art. 20–21) | Pre-move-in, apartment |
| Why a Dubai home can stay warm with the AC running, and what to check first | AC not cooling, warm rooms in summer | Energy efficiency, villa (plus Halo Shield leak detection) |
| Before the final renovation payment: a room-by-room walk-through for Dubai homes | checking a renovation before signing off | Post-renovation (plus Halo Interiors) |

## New guide (published 24 Dec 2026)

| Guide | Search intent it targets | Supports |
|---|---|---|
| From completion notice to keys: how an off-plan handover works in Dubai | process questions before handover | Handover, re-inspection, apartment (plus Havenly furnishing and Halo Interiors) |

## Backlog (next 7, in suggested order)

| Working title | Intent | Supports |
|---|---|---|
| Snagging vs a pre-purchase inspection: which one does your property need? | comparison | Snagging, pre-purchase |
| Selling in Dubai: the defects buyers' inspectors notice first | seller prep | Pre-listing |
| Hairline crack or something more? How to describe a wall crack to a developer | defect explainer | DLP, snagging |
| Damp patches in a Dubai apartment: what to note before calling anyone | moisture questions | Apartment (plus Halo Shield) |
| Buying a villa in Arabian Ranches or The Springs: age-related things to check | community buyer guide | Villa, location pages |
| Moving out of a Dubai rental: comparing the move-in and move-out record | deposit disputes | Pre-move-in |
| What a commercial fit-out handover inspection records | commercial handover | Commercial inspection (plus FitoutPermits) |

Publish about two a month, and check Search Console queries for each service page monthly for overlap.
