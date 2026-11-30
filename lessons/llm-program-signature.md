# LLM Program Signature

## Meaning

An LLM program signature declares the named inputs, outputs and intended transformation of one model-driven module. It separates what the surrounding program expects from the particular instruction wording or demonstrations used to obtain it. This is an interface for [[in-context-learning]], not a new model-training algorithm.

## Mechanism

Consider `question, passages -> answer, evidence_ids`. The application supplies a question and permitted passages; later code expects an answer and references to supporting passages. A framework can use field names, descriptions and types to build the request and parse the response. Instructions can change while the same fields remain stable.

Composition connects these interfaces: a rewrite module returns a query, retrieval supplies passages, and an answering module consumes them. Changing a field’s meaning or representation is an interface change even if every value remains readable text. Preserve source identity and module versions through handoffs.

Parsing and task correctness are separate. An output can have the right list and string types yet contain invented source IDs. A signature alone does not establish constrained decoding, factual grounding or authority to execute an action. Those require the application’s actual validation and permission mechanisms.

## One example

Two permitted passages have IDs `p1` and `p2`. A model returns a well-shaped answer with `evidence_ids=["p9"]`. Type parsing can succeed, but a membership check must reject the nonexistent evidence. Even replacing `p9` with `p1` is insufficient unless that passage supports the answer.

## Check your understanding

Can a prompt optimizer freely rename or remove an output field if the metric improves? Not while the downstream interface remains fixed. Version an intended interface change and test its consumers. Exercise missing inputs, empty lists, truncation, parse failures and well-shaped false answers; do not equate a valid object with a completed task.
