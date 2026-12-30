# Rectified Linear Unit (ReLU)

## Meaning

ReLU is the simple function r(x)=max(0,x). For a negative input its output is zero; for a positive input it is unchanged. Apply it separately to each scalar component of a vector. Despite the name rectified *linear* unit, it is not globally linear.

## Mechanism

An affine layer computes Wx+b. The product of two [[linear-transformation]] matrices, plus their combined bias, is still an affine mapping. Without a nonlinear operation, a stack of such layers can be replaced with a single affine layer. More layers alone do not change that structural limit.

ReLU makes the next layer depend on which intermediate inputs are positive. In a region where every sign stays fixed, the mapping behaves like an affine function, because each gate is either fixed at zero or passes its input. Across a boundary the gate changes, and the overall slope changes. The [[derivative]] is zero for negative input and one for positive input; at exactly zero it is not classically defined, so a framework uses a chosen convention.

## One example

Use two hidden units. One receives x and computes r(x); the other receives -x and computes r(-x). Sum them. For x=-2, the sum is 0+2=2. For x=2, the sum is 2+0=2. At zero it is zero. This is the absolute-value function, two affine pieces meeting at a breakpoint. A single line cannot be zero at x=0 and equal two at both x=-2 and x=2.

## Check your understanding

If every region of the network is affine, why is the network nonlinear? Because the region itself depends on the input. The gates select different affine maps for different inputs. Monitor inactive units and gradients; a slope of one when positive is not a guarantee of good training.
