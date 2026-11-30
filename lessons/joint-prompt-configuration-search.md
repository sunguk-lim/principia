# Joint Prompt Configuration Search

## Meaning

Joint search chooses combinations of instructions and demonstrations, potentially across several model-driven modules. Their effects can interact: an instruction that wins with one example set may lose with another. This makes isolated component rankings insufficient for selecting a complete program.

## Mechanism

Use [[prompt-program-optimization]] to define an executable configuration, then vary instruction and demonstration choices within a fixed interface and budget. Generate candidate pools, evaluate combinations end to end and preserve the exact configuration attached to each score.

DSPy’s MIPROv2 implementation bootstraps demonstration candidates, proposes instructions using program/data context, and searches their combinations. Validation minibatches and periodic fuller evaluations trade search breadth against noisy comparisons. The implementation is not inherently a diagnostic repair mechanism, a weight-training procedure or an exhaustive program-structure search.

If each of n modules has k instructions and d demonstration choices, the full space contains (kd)^n combinations. Adaptive or sampled searches can reduce work without guaranteeing the optimum. Preserve a separate final evaluation because repeatedly selecting against validation still adapts the configuration to those cases.

## One example

Invented scores on the same ten tasks are A/X=8, A/Y=5, B/X=6 and B/Y=9, where letters identify instructions and example sets. Choosing A because it beat B under X would miss B/Y. The interaction is visible only when the combinations are compared. Across modules, a rewrite can similarly change the evidence distribution presented to an answering step.

## Check your understanding

Does an interaction mean both components must change in production? No. Compare joint tuning with instruction-only, demonstration-only and independently tuned controls under the same complete execution budget. Report held-out quality, regressions, variability and total search cost. A simpler fixed component may be adequate. Never accept a combination that improves its score by breaking an unchanged interface or weakening the evaluator.
