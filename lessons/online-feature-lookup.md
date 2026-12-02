# Online Feature Lookup

## Meaning

Online feature lookup retrieves entity-keyed attributes outside a model's weights and supplies them to its fixed input contract. Mutable metadata can change without retraining every parameter, but the lookup becomes part of prediction latency, freshness and failure behavior.

## Mechanism

A [[hash-map]] gives the key-to-value abstraction. A feature store adds ingestion, timestamps, materialization and availability. [[categorical-data-encoding]] must still match the mapping used during training: a new entity can have usable known attributes without having a learned ID representation. Missing keys and unseen categories need explicit policies rather than another entity's data.

Precomputation moves stable work out of a request but introduces a snapshot. Bind feature-definition version, source event time and materialization time. A latest value can be late, and a cache hit can be stale. A short time-to-live limits local residence, not the age of the source when loaded. Keep historical training reconstruction separate from a store retaining only current values.

## One example

A fictional model accepts category and price band. Its store returns lamp and medium for a newly added product. Those attributes work only if the trained encodings support them. For a 20 ms request target, suppose processing consumes 5 ms and the lookup deadline is 8 ms; only 7 ms remain for other work and variation. Retries and queueing can exhaust that margin. These invented allocations are not a guarantee about any store.

## Check your understanding

Does caching remove the dependency? It changes it. The request now depends on a correctly keyed, compatible and sufficiently fresh retained value. Use [[measurement]] to compare end-to-end tail latency, missing rate, stale rate, output quality and fallback behavior. Test partial refreshes, permission failures and schema changes. A current snapshot cannot reproduce yesterday's decision unless the relevant historical values were retained separately.
