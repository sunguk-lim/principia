# Agent Workflow Complexity Control

## Meaning

Complexity control prevents automatic workflow search from accepting every locally helpful branch, retry or prompt addition as a durable improvement. It makes simplicity and operational cost explicit constraints or selection criteria. Code length can be one diagnostic, but neither long code nor a regression alone proves statistical overfitting.

## Mechanism

[[persistent-agent-improvement]] retains evaluated changes. [[adaptive-validation-overfitting]] explains why repeated selection on the same tasks can exploit accidental patterns even when model weights never change. Freeze an independent acceptance suite, then restrict editable components, cap additional branches or penalize measured execution cost. Distinguish a hard rule, which rejects an infeasible candidate, from a soft penalty, which trades utility against complexity. Keep authorization and other mandatory checks outside that trade.

## One example

Use an invented selection score U minus 0.02 times B, where U is validation success as a fraction and B is the number of added special-case branches. Candidate A has U=0.84 and B=2, giving 0.80. Candidate B has U=0.89 and B=6, giving 0.77. This declared rule selects A despite B's higher reused-set score. The coefficient is a design choice, not a learned law, and neither result estimates untouched-task performance.

## Check your understanding

Would deleting every branch be optimal? No. A branch enforcing a required permission can be essential. Compare constrained search, pruning and unrestricted search under equal proposal and evaluation budgets. Evaluate the final selected procedure on untouched task families and earlier capabilities, including latency, cost and invariant violations.
