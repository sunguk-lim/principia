# Context Assembly Replay

## Meaning

Context assembly replay preserves enough evidence to reconstruct what a model was actually shown and why. Its object is the input packet and its construction decisions. A conversation log or a set of source URLs alone is insufficient when sources, filters, summaries or tokenization can change.

## Mechanism

Use [[dataset-lineage]] to bind source revisions and transformations. For [[context-engineering]], record candidate identities, applicable timestamps and permissions, exclusion reasons, selected spans, summary versions, ordering, rendering rules and tokenizer version. Save either the permitted exact serialized packet or retrievable immutable inputs plus deterministic assembly code. Hashes can detect mismatch against a trusted reference but cannot recreate deleted content. Keep the model identifier, request options and tool schema versions alongside the input evidence.

## One example

An invented packet uses document D at revision 4 and assembler A2. D later becomes revision 5, which changes a limit. Replaying only D's live URL produces a different packet even if A2 is unchanged. Reconstruct from D4 and A2, then compare the serialized bytes or an agreed normalization hash with the recorded input. If D4 was erased under the retention policy, mark exact replay unavailable rather than substituting D5.

## Check your understanding

Will identical input guarantee an identical answer? No. Provider versions, stochastic sampling and numerical execution can differ. Report input parity separately from output parity and task success. Test changed sources, missing snapshots, permission revocation, nondeterministic ordering and redaction. A successful replay should state its reconstruction boundary.
