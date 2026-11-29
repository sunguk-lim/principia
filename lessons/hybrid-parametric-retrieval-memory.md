# Hybrid Parametric–Retrieval Memory

## Meaning

Hybrid parametric–retrieval memory combines a learned knowledge component with query-time evidence retrieval. It assigns different information and update obligations to each path. This is a broader architecture than either storing one stable fact in weights or adding a database to an application.

## Mechanism

A [[parametric-memory-model]] can answer from trained knowledge. [[retrieval-augmented-generation]] can supply selected records from an updated index. The application defines when to consult each, which versions and permissions apply, and how to handle disagreement. A common hypothesis is to learn stable, highly related background knowledge while retrieving changing facts. Stability alone is insufficient: even slowly changing confidential records may need precise deletion and disclosure controls that a shared learned memory cannot provide.

Use [[ml-system-freshness]] to distinguish source event time, ingestion time and model/index version. “Retrieved” does not automatically mean newer or authoritative; an old index can be stale, and a recent unapproved document can be wrong for the decision. Declare precedence by approved scope and version, not by whichever response the generator finds more convincing.

MeMo motivates the separately learned component; the RAG paper motivates combining parametric and retrieved knowledge. The particular stable/fresh partition here is an architectural choice to evaluate, not an empirical claim that this combination universally wins. Training and query costs both belong in the comparison.

## One example

A fictional maintenance system learns relationships among part families in memory revision M3. It retrieves current compatibility bulletin B7 for a particular device. M3 suggests adapter A, but B7 supersedes that mapping with adapter B. The application checks that B7 is the approved applicable revision and answers from it, retaining the disagreement for memory-update review. If bulletin access is denied, the learned path must not serve as an unauthorized workaround.

## Check your understanding

Can a newer retrieval timestamp settle every conflict? No: record authority, effective time, identity and scope still matter. Test updates and deletion, stale indices, absent retrieval, false memory answers, conflicting versions and permission differences. Compare memory-only, retrieval-only and combined paths at matched quality and resource budgets. Measure verified answer support and time to reflect an approved change, not merely whether a hybrid answer sounds more comprehensive.
