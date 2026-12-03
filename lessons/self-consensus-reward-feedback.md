# Self-Consensus Reward Feedback

## Meaning

Self-consensus reward feedback is a training design in which a policy proposes answers, a vote over those answers supplies a pseudo-target, and matching that target earns reward for updating the same policy. The defining coupling is that an update changes both future answers and the distribution that creates future targets. This is not externally verified reinforcement learning merely because the reward is executable.

## Mechanism

At each training checkpoint, sample candidates, obtain a target through [[self-consistency-decoding]], score agreement and update the policy. Higher agreement can reflect useful consolidation, but it can also reinforce a shared wrong answer. [[pseudo-label-reward-evaluation]] separates target correctness from apparent reward accuracy. [[reward-hacking]] supplies the broader proxy-versus-objective distinction; the special issue here is an endogenously changing target rather than only exploiting a fixed judge.

## One example

For a fictional question, an initial sample group contains answers A four times, B five times and C once. Independent ground truth is A. The vote chooses B, rewarding its five occurrences. If optimization subsequently raises B's sampling share from 0.5 to 0.8 while A falls from 0.4 to 0.15, agreement with the voted answer rises even as single-sample correctness falls. These proportions illustrate a possible feedback direction; they are not a prediction of any particular optimizer's dynamics.

A different question may have a correct dominant answer and benefit from consolidation. The presence of a loop therefore neither proves inevitable collapse nor licenses treating its reward as ground truth. Initial model quality, error correlation, answer extraction, exploration and regularization matter.

## Validation and check

Keep a task split with external correctness evidence outside target generation and checkpoint selection. Plot consensus, target correctness, acceptance precision, one-shot accuracy and answer diversity across training. Compare a frozen-target schedule, an independent verifier where available, and a no-update baseline at matched compute. Retain original checkpoints and stop or roll back on independent regressions. Reference constraints and diversity monitoring bound some changes but do not make an incorrect pseudo-label true.

Would drawing more candidates resolve a systematic wrong modal answer? Not necessarily: it can estimate that wrong mode more confidently. Quantitative collapse times and sample-count claims require an actual controlled experiment.
