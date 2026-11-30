---
id: prompt-program-optimization
title: "Prompt Program Optimization"
summary: "Prompt program optimization searches reusable instructions and demonstrations for a fixed model-driven program using measured task outcomes and an independent final evaluation."
type: concept
tags: [ml/llm/programming]
prereqs: [llm-program-signature, adaptive-validation-overfitting, measurement]
sources: [https://dspy.ai/current/getting-started/gepa-optimization/, https://dspy.ai/current/api/optimizers/MIPROv2/]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# Prompt Program Optimization

## Meaning

Prompt program optimization searches configurations that will be reused on future requests. Its output is a versioned program artifact, not merely another answer to the current question. In the prompt-only scope here, model weights and the executable module structure stay fixed while instructions, demonstrations or their arrangement change.

## Mechanism

An [[llm-program-signature]] fixes each module’s interface. Let c denote a candidate configuration, D the search-validation tasks and m an externally computed task score. Execute the entire program configured by c on D and aggregate m. A proposal rule chooses another configuration using random variation, score history, diagnostic feedback or another bounded search. Keep the exact artifact associated with its observed outcomes.

Separate three functions: examples used to construct candidates, validation feedback used to select them, and final tasks used only to estimate the selected procedure. [[adaptive-validation-overfitting]] applies even without gradient updates: repeated selection transmits information from validation into the prompt. A final test that triggers another rewrite is no longer untouched.

A metric is a design choice, not an oracle by definition. A parser can score valid JSON while missing an incorrect amount; an LM judge can favor verbosity over evidence. Freeze required output fields, access limits and independent regression checks outside the optimizer’s editable surface. Record failed and rejected proposals, not only the winner.

## One example

An invented two-module extractor rewrites a query and returns an amount with supporting text. Candidate A scores 7/10 on search validation; B adds a missing-value rule and scores 9/10. Retain B as a candidate configuration. On untouched documents it may score less well, especially if the rule overfits one document template. Compare against the unchanged program and a matched-budget manual or random search before claiming durable improvement.

## Validation and check

Use [[measurement]] for task success, failure slices and uncertainty alongside proposal calls, program executions, scoring calls, total tokens, wall time and final inference cost. A cheaper deployed prompt can still be expensive to discover. Version data splits, model, decoding settings, metric and optimizer budget; rerun promotion checks after a model upgrade. Does a high tuning score show that the underlying model learned new weights? No. The retained change in this scope is program conditioning, and its generalization needs independent evidence.
