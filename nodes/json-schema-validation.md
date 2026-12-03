---
id: json-schema-validation
title: JSON Schema Validation
summary: JSON Schema validation checks a parsed JSON instance against declarative type, property and composition constraints, independently of how the instance was generated or whether its values are true.
type: concept
tags: [software/interfaces]
prereqs: [data-serialization]
sources: [https://json-schema.org/understanding-json-schema/reference/object]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# JSON Schema Validation

## Meaning

JSON Schema is a declarative language for accepted JSON structures and constraints. Validation takes a parsed instance, a schema and a declared schema dialect, then determines whether the instance meets those constraints. It does not generate the instance, repair it or certify that its values reflect external evidence.

## Mechanism

[[data-serialization]] separates a textual representation from the values it encodes. First parse valid JSON; malformed syntax cannot be rescued by calling a schema validator on an unrelated substring. Then apply schema keywords. For an object, `properties` assigns schemas to named fields, `required` states which fields must be present, and `additionalProperties` controls otherwise unmatched fields. Merely listing a property does not require it. Declaring required names does not, by itself, exclude extra names.

The validator's dialect and enabled checks matter. Keywords and composition rules differ across versions, and optional format annotations need not be asserted by every implementation. Keep the schema and validator configuration versioned with the caller contract.

## One example

Consider an invented schema requiring an object with numeric `amount` and string `currency`, both required, with extra properties disallowed. `{"amount":17,"currency":"USD"}` meets those structural rules. `{"amount":"17","currency":"USD"}` violates the numeric type; `{"amount":17}` lacks a required property; adding `"debug":true` violates the extra-property rule.

But the first object is still wrong if the source invoice says 19 EUR. Structural validity and semantic extraction correctness require different evidence. If `required` were omitted, an empty object could pass those property schemas. A reward that checks only this weakened schema could therefore encourage empty outputs without learning the task.

## Boundaries and check

Test missing fields, explicit nulls, wrong types, extra fields, nested objects and supported schema composition. Null and absence are distinct. Combining schemas does not always make an earlier closed object's `additionalProperties` rule recognize later property declarations; verify composition under the intended dialect rather than assuming inheritance.

Keep parse success, schema success and business acceptance separate in evaluations and reward functions. Compare constrained generation, post-hoc rejection and bounded repair under the same final acceptance rule. Does a validator guarantee that the model emits only valid objects? No: it evaluates supplied instances; generation control is a separate mechanism.

## Prerequisites

- [[data-serialization]]

## Sources

- <https://json-schema.org/understanding-json-schema/reference/object>
