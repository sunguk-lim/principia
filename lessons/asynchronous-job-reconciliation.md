# Asynchronous Job Reconciliation

## Meaning

An asynchronous API can accept work before finishing it. Reconciliation preserves the identity and evidence needed to follow that same operation through status checks and validated result ingestion. This applies to extraction, exports, media processing and inference, not just one batch endpoint.

## Mechanism

Persist the operation’s input version, account scope, job ID and status reference. Distinguish accepted/running states from success, failure and cancellation. HTTP 200 from a status request can still mean the job is running. A submission timeout alone cannot establish whether the server accepted work.

Follow the provider’s documented lifecycle, polling advice and retention window. Use bounded backoff and a local deadline; retain unfinished IDs so an authorized later run can resume. A missing or expired status needs reconciliation, not an unchanged or success verdict.

An [[idempotent-operation-key]] protects a repeated submission only if the server implements its scope, payload and retention contract. A local identifier alone cannot suppress duplicate remote effects. Result ingestion needs separate identity checks and duplicate protection: validate the job, schema and coverage before recording accepted artifacts.

## One example

An extraction for channels A and B returns job J. Its first status response is HTTP 200 with `running`, so the client ingests nothing. Later J is ready but one result item failed. Preserve that failure, validate successful records and record their stable identities. A crash after ingestion must not cause the same records to be written twice or trigger a blind new extraction.

## Check your understanding

Does a valid job ID prove completion? No. Use [[measurement]] to distinguish submission, processing and ingestion outcomes, including partial failures, latency, polls and duplicate effects. Test timeouts, restarts, repeated delivery and expired artifacts. Completion state, artifact identity and output coverage each require evidence; successful polling alone supplies none of the other two.
