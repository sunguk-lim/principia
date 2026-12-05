# Model Registry Contract

## Meaning

A model registry organizes named model versions, their origins and lifecycle metadata. Its contract distinguishes a versioned artifact from a mutable name that selects one version. It also separates declaring an intended production model from proving which executable a serving process actually uses.

## Mechanism

Register each version with its [[model-artifact-contract]], training or conversion run, evaluation evidence, dependencies and retrievable artifact identity. A registry alias is a mutable reference to a version; promotion changes that reference, not the old artifact's bytes. Resolve aliases at a declared boundary and record the resolved version for each deployment or request policy. [[application-containerization]] can bind executable dependencies and startup configuration, but a container alone does not guarantee that separately fetched model content stays fixed.

## One example

An invented registry contains model M versions 7 and 8, with alias champion pointing to 7. After approval the alias moves to 8. A worker that loaded 7 yesterday can still serve 7 until its reload or rollout policy acts. The registry change establishes desired selection, not successful deployment. Record the worker's actual loaded version and verification receipt; a rollback can retarget the alias while still requiring worker reconciliation.

## Check your understanding

Does a version number guarantee reproducibility? No. Record and preserve preprocessing, runtime dependencies, configuration, data lineage and artifact hashes. Test missing artifacts, changed aliases during deployment, incompatible environments and rollback. Compare intended, resolved and observed serving versions rather than trusting a registry tag saying approved.
