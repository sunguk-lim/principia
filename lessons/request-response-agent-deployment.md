# Request-Response Agent Deployment

## Meaning

A request-response agent deployment accepts a caller's request through an API and returns a result, a stream or a durable task identity under an explicit completion contract. The API is an entry point to model and tool orchestration, not a promise that reasoning finishes instantly or that the transport connection owns every side effect.

## Mechanism

Use [[http]] to distinguish request acceptance, response status and body delivery. Bind caller identity, authority, resource budgets and timeout behavior to a fresh run. [[agent-session-state]] supplies permitted conversational continuity without reusing another run's completion flags. If work must survive a disconnected client, retain it through [[durable-agent-execution]] and expose a way to inspect the same task. Define whether cancellation only stops response delivery or also requests execution cancellation; an already committed external effect may require reconciliation rather than reversal.

## One example

An invented API starts task T at time zero. Its external reservation commits after four seconds, but the client disconnects before receiving the receipt. Retrying as a new task risks two reservations. Return or recover T's stable identity, inspect its recorded operation, and report the existing reservation when verified. An accepted status before execution would instead mean only that T entered the service's declared durable processing path.

## Check your understanding

Does a load balancer make the agent low latency? No. Measure queue wait, model and tool time, first update, final completion and failure recovery under realistic concurrency. Test interrupted streams, retries, invalid sessions, overload and cancellation races. A partial answer or successful connection is not evidence that the task completed.
