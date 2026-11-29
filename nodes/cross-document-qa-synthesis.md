---
id: cross-document-qa-synthesis
title: "Cross-Document QA Synthesis"
summary: "Cross-document QA synthesis builds training examples whose answers require supported facts from more than one source document."
type: concept
tags: [ml/training]
prereqs: [synthetic-training-data, temporal-data-leakage]
sources: [https://arxiv.org/html/2605.15156v2#S4.SS1]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Cross-Document QA Synthesis

## Meaning

Cross-document question–answer (QA) synthesis generates examples that require combining evidence from multiple documents. It trains a relationship or composition that isolated single-fact questions may never exercise. Merely placing two documents beside a question does not make the example genuinely multi-document: the answer must depend on evidence from both.

## Mechanism

Use [[synthetic-training-data]] generation within a controlled evidence set. Extract candidate facts, consolidate related claims, rewrite ambiguous questions so they are understandable alone, and synthesize questions over related document groups. Keep a support set linking each generated answer to the exact facts and revisions used, under [[dataset-lineage]]. These audit identifiers can remain outside the model input; they need not become shortcuts the learner can exploit.

MeMo's primary pipeline includes fact extraction, consolidation, verification and rewriting, entity-surfacing questions, and cross-document synthesis. Entity surfacing asks for an identity from attributes; cross-document synthesis can combine clues about one entity or compare properties across entities. These are generation mechanisms, not proof that the model-generated checks establish factual entailment.

Validate identities, dates and relation directions before accepting a composed answer. Two records naming “Riverside” may refer to different organizations; a generator can join them into a plausible false statement. A correctness check should inspect the supporting evidence, not only whether the final answer is fluent or whether the same generator agrees with itself.

## One example

In fictional D1, supplier V makes connector C. D2 says product P contains C. The question “Which supplier makes the connector in P?” has answer V and support {D1,D2}. If D2 instead names connector C2, the synthesis is invalid. A single-document shortcut such as a footer already naming V also changes what the example tests.

## Check your understanding

Can a random split of generated QA prove unseen-relation generalization? Not necessarily: near-duplicate facts and entity combinations can cross the split. Separate documents, entities, time or relation compositions as appropriate, and honor [[temporal-data-leakage]] when later revisions are unavailable at training time. Measure answer support, complete support-set coverage, duplicate rates and held-out task performance. Ablate cross-document examples at matched training budget; extra generated tokens alone are not evidence that learning composition improved.

## Prerequisites

- [[synthetic-training-data]]
- [[temporal-data-leakage]]

## Sources

- <https://arxiv.org/html/2605.15156v2#S4.SS1>
