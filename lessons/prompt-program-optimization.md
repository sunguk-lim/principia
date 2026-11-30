# Prompt Program Optimization

## Meaning

Prompt program optimization searches instructions and demonstrations for a reusable model-driven program. In this prompt-only scope, it changes conditioning artifacts, not model weights or the program’s executable structure. A winner must be saved and loaded on later requests to have any persistent effect.

## Mechanism

An [[llm-program-signature]] fixes what each module receives and returns. Generate a configuration, run the whole task with it, calculate an external score, and use the result to choose another configuration or a finalist. Preserve the exact artifact, not a paraphrase of its instruction.

Separate construction examples, search-validation feedback and a final evaluation. [[adaptive-validation-overfitting]] applies because each selection can adapt the prompt to reused examples. Calling this process compilation does not remove the need for an untouched estimate of generalization.

A metric can reward the wrong behavior. Valid JSON does not prove an extracted amount is right, and a fluent answer can lack evidence. Keep permission limits, required fields and independent regression checks outside the optimizer’s editable surface. Record rejected proposals so the search’s cost and failure modes remain visible.

## One example

An invented document extractor scores seven of ten search cases correctly. A new missing-value instruction reaches nine. Save that as a candidate, then compare it with the original on documents that influenced neither construction nor selection. A template-specific improvement can disappear on that test. Do not keep retuning against the same final score while calling it untouched.

## Check your understanding

Does lower final inference cost prove the optimization was economical? No. Use [[measurement]] to include proposal, execution and scoring calls, tokens and wall time, as well as final request cost and quality. Pin model, task splits, decoding settings and search budget. A high tuning score shows success on observed cases, not a weight update or a general improvement guarantee.
