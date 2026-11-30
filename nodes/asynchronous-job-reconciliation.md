---
id: asynchronous-job-reconciliation
title: "Asynchronous Job Reconciliation"
summary: "Asynchronous job reconciliation preserves operation identity across acceptance, status polling and result ingestion without confusing a successful request with completed work."
type: concept
tags: [distributed-systems/reliability]
prereqs: [idempotent-operation-key, measurement]
sources: [https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply, https://docs.brightdata.com/api-reference/scrapers/management-apis/monitor-progress]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# Asynchronous Job Reconciliation

## Meaning

A long-running API can acknowledge a submitted job before completing it. Reconciliation tracks what happened to that same logical operation and its eventual result. It applies to extraction, export, media processing and inference; it is broader than one batch API or one provider’s job names.

## Mechanism

Persist the operation identity, submitted input version, account scope and status reference before proceeding to later stages. Distinguish nonterminal states, such as accepted or running, from terminal success, failure or cancellation. An HTTP 200 from the status endpoint can still contain a running state. A server timeout does not establish that the original submission failed.

A provider may use HTTP 202 with a polling location and retry guidance, or return a snapshot ID in a normal response. Follow its documented contract rather than hard-code one universal status sequence. Poll with bounded backoff and a deadline; preserve unfinished job IDs when the local run ends so another authorized run can resume. Missing or expired status needs investigation, not automatic successful completion.

An [[idempotent-operation-key]] can protect a retried submission only when the remote API implements the relevant key, payload and retention contract. A client-generated string or local checkpoint alone cannot prevent duplicate remote effects. Result ingestion needs its own duplicate protection: bind the downloaded output to the job and input version, validate its schema and expected coverage, then atomically record the accepted downstream artifact.

## One example

An invented extraction request for channels A and B returns job J. The next poll returns HTTP 200 with state `running`; the client records progress but ingests nothing. Later J is ready and exposes a result with one failed item. Preserve that failure and ingest only validated successful records under stable identities. If the client crashes after ingestion but before recording completion, replaying J must reconcile prior writes rather than duplicate them or submit a new extraction blindly.

## Validation and check

Use [[measurement]] to track submission, processing and ingestion success separately, plus completion delay, polls, partial failures and duplicate effects. Inject timeouts, restarts, expired results and repeated delivery; check that the same job resumes and failures remain visible. Polling frequency trades freshness against load and rate limits. Do successful polling and a valid job ID prove the output is complete? No: terminal state, artifact identity and coverage checks are separate evidence.
