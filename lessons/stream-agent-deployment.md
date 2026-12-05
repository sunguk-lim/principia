# Stream-Processing Agent Deployment

## Meaning

A stream-processing agent deployment consumes a growing event source and produces decisions or actions over time. It differs from one periodic bulk run and from treating every event as an unrelated synchronous API call. The deployment must define where work is accepted, which state each event observes and how unfinished work resumes.

## Mechanism

A [[durable-event-inbox]] records trigger identity before acknowledgement and provides recoverable attempts. Use [[durable-agent-execution]] for bounded multi-step processing and uncertain effects. Partition events by the state that requires ordering, such as one conversation, while permitting independent partitions to progress. Bound active calls and backlog, slow intake or reject according to the source's contract, and isolate permanently failing events. Distinguish source event time from processing time when delayed arrivals can change a decision.

## One example

An invented customer stream delivers events E10, E11 and a duplicate E10 for account A while E20 belongs to account B. Deduplicate E10 by source identity, not by equal text. Commit A's required state transitions in their declared order while B can progress independently. If E11's external action succeeds before its worker crashes, replay must reconcile that operation rather than create a new action merely because the event is retried.

## Check your understanding

Does a continuously running process establish reliable stream processing? No. Crash-test acceptance, dispatch, action and completion boundaries. Deliver duplicates, late events and bursts; measure backlog age, partition starvation, recovery delay and effect counts. Make overload and ordering policies explicit instead of promising universal real-time response.
