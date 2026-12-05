---
id: "model-registry-contract"
title: "Model Registry Contract"
summary: "A model registry contract separates immutable model versions and lineage from mutable promotion aliases and from evidence that a serving process actually loaded a version."
type: "concept"
tags: [ml/systems]
prereqs: [model-artifact-contract, application-containerization]
sources: [https://mlflow.org/docs/latest/ml/model-registry/]
status: "explained"
created: "2026-12-06"
updated: "2026-12-06"
---

# Model Registry Contract

## Meaning

A model registry organizes named model versions, their origins and lifecycle metadata. Its contract distinguishes a versioned artifact from a mutable name that selects one version. It also separates declaring an intended production model from proving which executable a serving process actually uses.

## Mechanism

Register each version with its [[model-artifact-contract]], training or conversion run, evaluation evidence, dependencies and retrievable artifact identity. A registry alias is a mutable reference to a version; promotion changes that reference, not the old artifact's bytes. Resolve aliases at a declared boundary and record the resolved version for each deployment or request policy. [[application-containerization]] can bind executable dependencies and startup configuration, but a container alone does not guarantee that separately fetched model content stays fixed.

## One example

An invented registry contains model M versions 7 and 8, with alias champion pointing to 7. After approval the alias moves to 8. A worker that loaded 7 yesterday can still serve 7 until its reload or rollout policy acts. The registry change establishes desired selection, not successful deployment. Record the worker's actual loaded version and verification receipt; a rollback can retarget the alias while still requiring worker reconciliation.

## Validation and check

Does a version number guarantee reproducibility? No. Record and preserve preprocessing, runtime dependencies, configuration, data lineage and artifact hashes. Test missing artifacts, changed aliases during deployment, incompatible environments and rollback. Compare intended, resolved and observed serving versions rather than trusting a registry tag saying approved.

## Scope and limitations

MLflow documents registered models, incrementing versions, aliases, tags and run lineage. Its backend-specific access controls and lifecycle features must be checked in the deployed edition. A registry is not an authorization policy or automatic scientific validation. Keep mutable annotations distinct from immutable evidence and avoid rebuilding an artifact in place under the same identity. Promotion should point to reviewed evidence; a tag is metadata, not proof that the stated checks ran.

## Sources

- <https://mlflow.org/docs/latest/ml/model-registry/>
