# On-Device Agent Deployment

## Meaning

On-device agent deployment runs the model and its surrounding execution controls on a user's device. It adds an application lifecycle and action boundary to local numerical inference. A local model can support offline assistance, but a tool-using agent can still send data to remote systems or fail when its app is suspended.

## Mechanism

[[local-llm-inference]] supplies model memory, acceleration and quality constraints. Add bounded tool contracts, device permissions, permitted network destinations and explicit storage retention. Use [[durable-agent-execution]] when a task must survive process termination, preserving accepted input, completed steps and unknown actions in device-appropriate persistent storage. Distinguish pausing between model calls from interruption during an external action. Recheck changed permissions and source freshness on resume rather than continuing from stale authority.

## One example

An invented phone assistant reads a local document and drafts a response offline. Its optional calendar tool requires network access. Disabling network use can still allow a local draft but cannot truthfully complete a remote calendar booking. If the app closes after booking dispatch, restore the operation identity and query its outcome when authorized connectivity returns; do not submit a new booking because local model state was lost.

## Check your understanding

Is device placement proof that private data never leaves? No. Test model downloads, telemetry, crash reports, cloud fallback and each tool path. Measure first-token and completion latency, peak memory, battery and sustained thermal behavior on supported devices. Include denied permissions, low-memory termination, offline transitions and corrupted checkpoints.
