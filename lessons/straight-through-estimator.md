# Straight-Through Estimator

## Meaning

A straight-through estimator lets training update a parameter through a hard forward operation by substituting a backward derivative. The forward computation still uses the hard operation. The backward computation follows a chosen approximation rather than pretending that this is its exact mathematical derivative.

## Mechanism

Rounding is constant between thresholds. Its ordinary derivative is therefore zero there and undefined at the jumps. A zero learning signal cannot suggest movement across a threshold. An identity straight-through rule passes the arriving gradient unchanged to the input. A clipped rule can pass it only inside a declared range. These are different training choices; neither is a universal guarantee of convergence or unbiasedness.

The optimizer updates a retained trainable value. That value can accumulate small changes before its next hard forward result changes. Keep the hard forward rule, backward substitute and update step separately specified.

## One example

Let a scalar parameter be 1.2, let the forward output be its nearest integer, and let the target be 2. The output is 1. A loss equal to half the squared output error is 0.5. Its derivative with respect to the output is -1. Copy that derivative to the parameter and use learning rate 0.4: the new parameter is 1.2 minus 0.4 times -1, or 1.6. The next rounded output is 2 and this example's loss is zero.

## Check your understanding

Did rounding acquire derivative one? No. Training substituted a useful signal. Compare final discrete outcomes on held-out tasks and alternative backward rules. A finite-difference check against the hard forward function generally disagrees with this deliberately approximate backward rule; inspect the specified surrogate before classifying that disagreement as a bug.
