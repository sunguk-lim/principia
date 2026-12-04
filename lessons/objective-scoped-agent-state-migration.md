# Objective-Scoped Agent State Migration

## Meaning

Objective-scoped migration decides what earlier agent state remains applicable after the goal changes. It avoids treating both “keep everything” and “erase everything” as universal rules. A stored record can remain valid historical evidence without being valid current guidance.

## Mechanism

Start with [[agent-session-state]]: current-run flags, conversation meaning and durable knowledge have different lifetimes. An interrupted operation is not interchangeable with a remembered fact.

Use [[agent-memory-reconciliation]] to compare each record's origin, owner, applicability and time bounds with the new objective. Retain supported facts, revalidate stale ones and quarantine old-goal procedures whose assumptions no longer hold. Similarity search cannot decide authority or applicability by itself.

Prepare the resulting view through [[version-controlled-agent-memory]], recording the base revision and validating the proposal before publication. A record can be excluded from active retrieval without being falsely declared historically wrong. Concurrent corrections and access revocations still need enforcement outside the model. A rollback of memory does not roll back an external effect.

## One example

A maintenance assistant pivots from rapid recovery to a read-only incident report. Its service map might transfer after a freshness check. Its “restart first” procedure must not remain active because the new objective permits no restart. A prior dispatched restart needs actual outcome reconciliation; copying its completed flag into a fresh reporting run would confuse execution progress with evidence.

## Check your understanding

Does adding `objective=reporting` to every record make migration safe? No. The application must enforce eligibility on reads and writes, verify retained meaning, and reconcile uncertain external outcomes. Test selective migration against full carryover and full reset on independent new-goal tasks, preserving both successes and regressions.
