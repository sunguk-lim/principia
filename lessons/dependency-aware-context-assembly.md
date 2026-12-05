# Dependency-Aware Context Assembly

## Meaning

Dependency-aware context assembly treats some evidence records as conditional on other records. An old claim may be allowed only when its correction is also present; a quotation may require a scope qualification. The objective is a bounded input that preserves these declared interpretation constraints, not merely a list of individually relevant passages.

## Mechanism

[[context-engineering]] supplies the finite input budget. First establish current eligibility and precedence through [[retrieved-policy-authority]] where policy is involved. Record which evidence requires which qualification, form the transitive required group, and compute its serialized token cost. Choose whole feasible groups after reserving instructions and output headroom. Reject an impossible group, omit its dependent claim, or explicitly stop rather than silently truncate away the correction. Resolve circular dependencies as a group; contradictory requirements need an explicit failure policy.

## One example

Suppose an invented evidence allowance is 240 tokens. A historical claim costs 90 and requires a 100-token correction, so its complete group costs 190. An unrelated passage costs 80. All three require 270 and cannot fit. Keeping the old claim and the unrelated passage for 170 while dropping the correction violates the dependency. Select the 190-token group alone, or omit the old claim and choose another sufficient evidence set.

## Check your understanding

Does group feasibility guarantee a correct answer? No. The dependencies may be incomplete and the model can still misread evidence. Test missing qualifications, source updates, exact-fit limits and tokenizer changes; inspect actual serialized packets and answer support. Compare with independent passage ranking under the same available tokens.
