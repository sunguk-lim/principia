---
id: "dependency-aware-context-assembly"
title: "Dependency-Aware Context Assembly"
summary: "Dependency-aware context assembly selects evidence together with mandatory corrections or qualifications so a token budget cannot separate a claim from information required to interpret it."
type: "concept"
tags: [ml/agents]
prereqs: [context-engineering, retrieved-policy-authority]
sources: [https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, https://docs.langchain.com/oss/python/langgraph/persistence]
status: "explained"
created: "2026-12-06"
updated: "2026-12-06"
---

# Dependency-Aware Context Assembly

## Meaning

Dependency-aware context assembly treats some evidence records as conditional on other records. An old claim may be allowed only when its correction is also present; a quotation may require a scope qualification. The objective is a bounded input that preserves these declared interpretation constraints, not merely a list of individually relevant passages.

## Mechanism

[[context-engineering]] supplies the finite input budget. First establish current eligibility and precedence through [[retrieved-policy-authority]] where policy is involved. Record which evidence requires which qualification, form the transitive required group, and compute its serialized token cost. Choose whole feasible groups after reserving instructions and output headroom. Reject an impossible group, omit its dependent claim, or explicitly stop rather than silently truncate away the correction. Resolve circular dependencies as a group; contradictory requirements need an explicit failure policy.

## One example

Suppose an invented evidence allowance is 240 tokens. A historical claim costs 90 and requires a 100-token correction, so its complete group costs 190. An unrelated passage costs 80. All three require 270 and cannot fit. Keeping the old claim and the unrelated passage for 170 while dropping the correction violates the dependency. Select the 190-token group alone, or omit the old claim and choose another sufficient evidence set.

## Validation and check

Does group feasibility guarantee a correct answer? No. The dependencies may be incomplete and the model can still misread evidence. Test missing qualifications, source updates, exact-fit limits and tokenizer changes; inspect actual serialized packets and answer support. Compare with independent passage ranking under the same available tokens.

## Scope and limitations

The dependency policy is application-authored, not a universal truth rule or a standard promised by the cited systems. Preserve source revisions and the decision to include or exclude each record. A short approved qualification can replace a long one only if its required meaning survives review. Output reservation, tool results and message formatting consume real capacity too. A relevant source cannot acquire instruction authority by declaring itself mandatory; trusted application policy defines these dependencies.

## Sources

- <https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents>
- <https://docs.langchain.com/oss/python/langgraph/persistence>
