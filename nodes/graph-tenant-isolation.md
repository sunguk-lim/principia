---
id: graph-tenant-isolation
title: "Graph Tenant Isolation"
summary: "Graph tenant isolation separates authorized graph scope from shared resource and failure domains, so a graph name is not mistaken for a complete multi-tenant security boundary."
type: concept
tags: [security/data]
prereqs: [graph, centralized-data-authorization, load-testing]
sources: [https://neo4j.com/docs/operations-manual/current/authentication-authorization/, https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Graph Tenant Isolation

## Meaning

Multi-tenancy allows several customers or workspaces to share a graph service. Isolation must state what is separated: data access, query resources, credentials, backups, administrative actions and failures. A separate named graph can organize data without guaranteeing all these boundaries. Supported tenant counts are capacity claims, not authorization proofs.

## Mechanism

Bind the authenticated caller to permitted graph scope in trusted code or the database privilege system. [[centralized-data-authorization]] requires every access path to apply the same contract: ordinary query, export, search, custom functions, cache, administration and derived counts. Never trust a model-supplied graph name as an entitlement. A credential permitted to access every graph remains broad even when a prompt asks for one.

Resource isolation is a separate contract. Bound query time, memory, concurrency and result size under the deployed engine's supported controls. [[load-testing]] can reveal noisy-neighbor interference but does not itself enforce limits. Separate instances can strengthen some resource or failure boundaries while increasing operational cost; shared instances can be adequate when their actual controls meet the required threat and service model.

## One example

Two fictional tenants, North and South, store identical node IDs in separate graphs. A North request supplies `graph=South`. The trusted access layer must reject that mismatch before execution, not simply escape the string. Next, test whether a North long-running query makes South's legitimate reads exceed their latency objective. Passing the first test demonstrates one access check; failing the second shows a resource-isolation gap. Neither result answers whether backups or administrator credentials cross the same boundary.

## Validation and check

Use allowed controls alongside forbidden cross-tenant reads, writes, aggregates, UDF calls, cache reuse and exports. Test graph lifecycle operations and restore paths. Record authorization denials separately from data absence so an empty answer does not hide a skipped check. Exercise concurrent heavy and ordinary workloads, enforced ceilings and recovery.

Does the ability to create ten thousand graph namespaces prove ten thousand securely isolated tenants? No. It states a naming or capacity capability; access, resource and failure isolation require independent evidence for the exact product, edition and configuration.

## Prerequisites

- [[graph]]
- [[centralized-data-authorization]]
- [[load-testing]]

## Sources

- <https://neo4j.com/docs/operations-manual/current/authentication-authorization/>
- <https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>
