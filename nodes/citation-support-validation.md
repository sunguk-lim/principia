---
id: citation-support-validation
title: Citation Support Validation
summary: Citation support validation checks that answer claims are supported by the exact cited source spans and that material claims are not left without evidence.
type: concept
tags: [ml/information-retrieval]
prereqs: [retrieval-augmented-generation, measurement]
sources: [https://arxiv.org/abs/2305.14627]
status: explained
created: 2026-10-21
updated: 2026-12-02
---

# Citation Support Validation

## Meaning

Citation support validation checks a generated answer against its cited evidence. A citation marker proves only that a string refers to something. It does not prove that the referenced passage exists, is accessible to the user, or supports the attached claim.

## Mechanism

A [[retrieval-augmented-generation]] pipeline selects evidence before generation. After generation, split the answer into material claims, resolve citation identifiers to the exact source version and span, and assess whether each claim follows from its cited evidence. Keep citation correctness—whether a cited source supports the attached claim—separate from citation completeness—whether claims needing support actually have it.

Several sources may jointly support one statement. A source can also support only one clause of a compound statement. Evaluate scope, qualifiers, units and dates rather than matching shared keywords. A passage saying a policy applies to one region cannot support a global claim. Citation validation is also separate from source truth or currency: a perfectly attributed obsolete policy can still be the wrong answer for today.

ALCE introduces reproducible evaluation of answers with citations, separating fluency, answer correctness and citation quality. Automated support judges are measurements with errors, not infallible logical oracles. Use [[measurement]] with human-adjudicated slices, including partial support, contradiction, fabricated identifiers and multiple-source composition. Authorization must already restrict which evidence may enter and leave the system.

## Worked example

Passage A says application logs are retained for 30 days. Passage B says backups are retained for 35 days. An answer states, “Logs and backups are retained for 30 days [A].” The reference exists, but it supports only the logs clause and contradicts the backup duration when B is considered.

A supported revision separates the claims: logs for 30 days [A], backups for 35 days [B], with the relevant policy date preserved. An uncited claim about model training still lacks support even if both duration citations are correct. Check claim coverage before requesting approval, then bind the reviewed answer and evidence versions if publication can happen later.

## Check your understanding

**Question:** Is 100% valid citation-ID resolution enough? **Answer:** No. Resolve identifiers, assess actual support, check claim coverage and preserve source scope separately.

## Transcript provenance through synthesis

For transcript-derived answers, preserve media identity, source version, passage location or timestamp, retrieval time and any date or region scope alongside the text. An automatically extracted transcript, a manually supplied transcript and a model-generated reconstruction are different evidence types. A fluent downstream summary must not erase which one supplied a claim. Preserve gaps and uncertain speaker attribution rather than inventing continuity.

For example, an analyst receives excerpts from video A dated March 2 and video B dated March 9. A later response says a product changed “this week,” but its citation points to A without the date. The passage might support that the product once changed, yet not the answer's current-week scope. Carry the original media ID, date and exact supporting passage into the handoff, then check the final claim against those fields. A time-filtered scraping request alone does not establish that every returned item satisfies that filter.

Check provenance completeness separately from support and truth: an authentic transcript can contain an inaccurate statement, and a correct media identifier cannot repair an unsupported inference. Test mismatched videos, duplicate excerpts, stale dates and missing passages, retaining unresolved attribution as an explicit limit. This specializes the existing claim-to-version-and-span objective; it does not treat a particular extraction vendor as an oracle.

## Prerequisites

- [[retrieval-augmented-generation]]
- [[measurement]]

## Sources

- <https://arxiv.org/abs/2305.14627>
