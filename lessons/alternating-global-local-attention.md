# Alternating Global and Local Attention

## Meaning

An alternating global/local attention schedule uses attention that sees only a neighborhood in some layers and attention that sees a full permitted sequence in others. Local layers save work and periodic global layers restore direct long-range links. In a bidirectional encoder, tokens can read both left and right within the allowed range. In a causal decoder, even global attention remains restricted to the past.

## Mechanism

[[sliding-window-attention]] restricts each query to a fixed neighborhood. Information outside the neighborhood can reach a query only through multiple layers. A global-attention layer can connect distant permitted tokens directly. ModernBERT uses global attention every third layer in its encoder, with local attention between them. This is one architecture choice, not the only way to mix long-range and local context.

For L layers with g global layers, n tokens and w allowed keys per local query, a rough score-pair count is g times n squared plus (L minus g) times n times w per head. If a fixed fraction of layers is global, the n squared term remains. The pattern reduces the amount of full attention but does not guarantee linear scaling or proportional speedup.

## One example

Take six layers and 1024 tokens. Two layers use global attention and four use local windows with at most 128 keys per query. Ignoring edge effects, the mixed pattern uses about 2.62 million score pairs per head, compared with about 6.29 million for six global layers. A distant pair can communicate directly in a global layer rather than only by local hops.

## Check your understanding

Does periodically applying global attention make every local layer global? No. Each local layer still has its restricted mask. Depth and the global stages determine the possible communication paths. To measure the benefit, compare mask correctness, long-range retrieval quality and wall-clock cost under identical model and runtime conditions.
