# Parallel Block Speculative Drafting

## Meaning

A parallel block drafter produces tentative tokens at several future positions together instead of extending a draft one token at a time. The target still verifies the output. The objective is fewer expensive serial model passes, without changing the target's output contract.

## Mechanism

[[block-diffusion-language-model]] explains the masked-block idea: several unknown positions can be predicted jointly. DFlash uses a lightweight draft model that conditions its masked block on target-model context features already computed in the accepted prefix. One draft pass can propose a whole block. This is not a replacement for target verification in [[speculative-decoding]].

The proposed tokens are not automatically a coherent sequence. Position two's marginal given only the prefix differs from its conditional given the prefix and the token actually selected at position one. Thus the drafter may be fast but early rejection can invalidate later proposals. Measure the number of accepted output tokens, not the number of predicted positions.

## One example

Suppose the possible next phrases are “New York” and “San Francisco.” Both “New” and “San” can be plausible first tokens; “York” and “Francisco” can both be plausible second tokens. Independent choices might form “New Francisco,” which the target rejects. A sequential selector may improve coherence but consumes additional time. A tree can offer alternatives, but verifying a bigger tree also costs more.

Compare an invented cycle that takes 2 ms to draft and 8 ms to verify, emitting four tokens, to ordinary decode at 8 ms per token. Ignoring all other overhead, the cycle averages 2.5 ms per output token. If it emits only one token, the same cycle averages 10 ms and is slower. Real measurements include state updates and queueing.

## Check your understanding

Does parallel drafting guarantee lower latency? No. Useful accepted output per total time matters, and target sampling correctness must be checked separately. At high batch size or long context, verification and memory traffic can dominate.
