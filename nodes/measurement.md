---
id: measurement
title: Measurement
summary: A measurement assigns a numeric value and unit to an observed property at a time—such as 230 milliseconds of latency—so repeated observations can be compared and combined with arithmetic.
type: concept
tags: [observability/fundamentals]
prereqs: [arithmetic, quantile]
sources: [https://opentelemetry.io/docs/concepts/signals/metrics/]
status: explained
created: 2026-07-27
updated: 2026-12-22
---

# Measurement

## Summary

A **measurement** turns an observed property into a number with a meaning: a
value, a unit, and the time or interval to which it applies. “230” alone is only
a number; “request duration = 230 milliseconds at 12:00:01” is a measurement.

## Grounded explanation

The value makes observations comparable. Once three requests have durations of
120 ms, 150 ms, and 230 ms, ordinary [[arithmetic]] can combine them: the count is
3, the total is 500 ms, and the mean is $500 / 3 \approx 166.7$ ms. The unit is
load-bearing because adding 120 milliseconds to 150 bytes would produce a number
with no coherent interpretation.

A measurement can describe a moment—“7 requests are active now”—or an interval—
“412 requests completed during this minute.” It does not by itself say why the
value changed. It supplies evidence that later telemetry concepts can aggregate,
correlate, and compare.

Consider a checkout service. At 10:00:00 it records CPU usage = 62 percent, active
requests = 7, and one request duration = 230 milliseconds. These are three
measurements because each attaches a numeric value to a named property and a
time. The first two describe state at an instant; the third describes the length
of a completed operation. All three can be processed because their values and
units make the observations explicit.

## Prerequisites

- [[arithmetic]]

## Sources

- https://opentelemetry.io/docs/concepts/signals/metrics/

## Relative baselines are part of the measure

Normalize against an explicitly chosen reference only when the ratio answers the intended question. For an entity's new observation x and historical median m, x/m describes relative-to-usual magnitude, not absolute output or causal effectiveness. A [[quantile]] at one half supplies the median. In an invented history [10,20,30], m=20 and a new value 40 is 2 times baseline. Another entity with history [100,200,300] and new value 400 has the same ratio but ten times the absolute value.

Freeze the baseline window and eligible observations before comparison; including the evaluated observation in its own reference changes the statistic. A zero denominator makes this ratio undefined, and a small or poorly estimated denominator can produce unstable rankings. Report baseline sample count, age, raw values, exclusions and explicit zero/missing behavior rather than silently add an arbitrary constant. A median resists some extremes but is not immune to sparse histories or changing populations.

An uncertainty interval requires a stated estimand, method and dependence model. Repeated observations from one entity need not be independent. A narrow interval cannot repair selection bias or convert an observational association into an intervention effect. Preserve the distinction between engagement events, unique audience and exposure counts rather than relabel one as another.
