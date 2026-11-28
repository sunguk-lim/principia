# Model Interpretability

## Meaning

Model interpretability asks whether a specified person can understand a specified aspect of model behavior for a particular task. It is not established by fluent explanation, public source code or a set of feature scores alone. Begin with the question the person needs to answer.

## Mechanism

Distinguish a model's general rule, its behavior over a population and one prediction. A method that explains one prediction need not describe the whole model. A directly inspectable rule and a later approximation also provide different kinds of evidence.

Test faithfulness and usefulness separately. Faithfulness concerns agreement with actual model behavior in the declared scope. Usefulness concerns the audience's task: predicting an output, detecting an error or understanding a limit. A faithful but enormous rule may be unusable, while a simple story may be wrong. Preference and confidence alone establish neither property.

## One example

A fictional equipment model alerts only when temperature exceeds 80 degrees Celsius and pressure exceeds 5 bar. At 85 degrees and 6 bar it alerts. At 85 degrees and 4 bar it does not. Explaining the first case only as “high temperature” hides a necessary condition. Show reviewers both conditions, then test whether they can predict both cases and identify a change that disables the first alert.

The exercise checks understanding of a model rule. It does not establish a physical cause of equipment failure or prove that changing pressure is feasible or safe.

## Check your understanding

Does a preferred explanation establish safety or fairness? No. Compare explanations with model outputs, test intended users on held-out cases and keep those external properties as separate claims. Evaluation with domain experts on real tasks, people on simplified tasks and function-level proxies provide different strengths of evidence; a short-rule proxy needs justification for its intended audience.
