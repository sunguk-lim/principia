# Structured Output

## Meaning

Structured output constrains generation to a declared grammar or supported schema. It controls which token sequences can be completed, not whether their values are true, grounded, authorized or safe to execute. JSON syntax and an application-specific schema are different contracts.

## Mechanism

At each step, a constraint engine tracks the generated prefix and determines vocabulary tokens that keep it on a legal path. Replace illegal logits with negative infinity, then apply [[softmax]] to obtain a [[probability-distribution]] over legal tokens. Their relative scores are preserved while illegal tokens receive zero probability. Advance the grammar state after the selected token.

When combining multiple score streams, combine finite model scores first, then apply the final grammar mask. A negative-infinity mask is not an ordinary score to subtract: subtracting it can create positive infinity or undefined arithmetic. If another filter leaves no legal candidates, follow an explicit recovery or failure rule rather than emit an illegal token.

## One example

A toy grammar currently permits only digits 7 and 4. Their scores are 1 and 0.5; an illegal closing brace has score 3. The unconstrained brace would be favored. Masking removes it, leaving masses e and the square root of e, about 2.718 and 1.649. Their total is 4.367, giving probabilities 0.622 and 0.378. Selecting 7 advances the grammar to its next legal state. The example shows legal-support selection, not correct factual content.

## Check your understanding

Does a valid schema authorize a tool action? No. A perfectly shaped amount or account identifier can still be false or forbidden. Validate content and permission in trusted application code. Check supported-schema limits, refusal, truncation, parser completion and empty candidate intersections separately. A structurally conformant normal completion is narrower than promising every request must return a complete valid object under every failure path.
