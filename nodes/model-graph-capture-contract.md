---
id: "model-graph-capture-contract"
title: "Model Graph Capture Contract"
summary: "A model graph capture contract states which input-dependent behavior, shapes, state and operators an exported executable preserves rather than inferring equivalence from one successful trace."
type: "concept"
tags: [ml/model-portability]
prereqs: [computation-graph, model-artifact-contract]
sources: [https://docs.pytorch.org/docs/2.9/generated/torch.jit.trace.html, https://docs.pytorch.org/docs/2.9/jit.html, https://raw.githubusercontent.com/pytorch/pytorch/v2.6.0/docs/source/jit.rst]
status: "explained"
created: "2026-12-06"
updated: "2026-12-06"
---

# Model Graph Capture Contract

## Meaning

A model graph capture contract specifies the behavior an exported graph promises to preserve over its permitted inputs and runtime. A checkpoint stores learned values; an executable also commits to operations, control flow, numerical behavior and environmental assumptions. Successful conversion on one example does not prove the graph represents the original program on every input.

## Mechanism

A [[computation-graph]] represents operations and dependencies. Tracing records operations executed for example inputs; a branch chosen using input data can become one fixed path rather than a general conditional. Scripting can represent supported control flow within its supported language, but is not unrestricted Python execution. Bind capture mode, input shapes and types, train/evaluation state, operator support and target runtime to the [[model-artifact-contract]]. Validate the exported object itself, not only the pre-export model.

## One example

Consider the invented scalar function f(x)=2x when x is positive and f(x)=x-3 otherwise. A trace observing x=2 sees the first branch and yields 4. If capture freezes that path as multiplication by two, input x=-2 yields -4 instead of the original -5. The traced example passed, but the negative branch violated the intended contract. Checking both signs exposes this specific failure without proving every other input behavior.

## Validation and check

Does export imply a smaller or faster model? No. Serialization, supported execution and optimization are different properties. Test boundary shapes, control-flow branches, state changes and representative outputs with declared numerical tolerances. Benchmark the exact target runtime and include loading, unsupported operators and fallback behavior.

## Scope and limitations

TorchScript is a concrete historical example, not the default recommendation for new PyTorch deployment: the PyTorch 2.9 documentation marks it deprecated in favor of torch.export. A migration must still check the new exporter's documented constraints; changing APIs does not automatically prove semantic parity. PyTorch's tracing reference warns about input-dependent control flow, untracked dependencies and mode-dependent behavior. Preserve the failed counterexample and conversion metadata so later upgrades can be checked against the same contract.

## Sources

- <https://docs.pytorch.org/docs/2.9/generated/torch.jit.trace.html>
- <https://docs.pytorch.org/docs/2.9/jit.html>
- <https://raw.githubusercontent.com/pytorch/pytorch/v2.6.0/docs/source/jit.rst>
