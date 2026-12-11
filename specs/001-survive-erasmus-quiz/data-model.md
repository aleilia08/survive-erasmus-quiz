# Data Model: Survive Erasmus Quiz

## Question set

One ordered local JSON collection contains exactly ten questions. Each record has
a unique ID, nonblank prompt, one of the six specified topics, four nonblank
answer strings, one correct option index from 0 to 3, and a nonblank explanation.
Validate distinct options after trimming and comparing case-insensitively.
Check that all six topics are represented. Review wording, educational accuracy,
and English context for Portuguese expressions during content validation.
Reject the whole set if validation fails. Keep the loaded set unchanged during
an attempt.

## Quiz attempt

The current attempt exists in memory. It tracks an attempt identity, current
question index, phase, current question deadline while answering, and an ordered
list of outcomes. One outcome records the question ID, resolution kind
(answer or timeout), selected option index for an answer, and correctness.
An outcome is immutable once recorded. A timeout is always incorrect.

Progress is the current index plus one, out of ten. Derive the results from the
outcomes after all ten resolve. Percentage equals correct count multiplied by ten.
Restart or page reload discards all attempt state.

## State transitions

| State | Accepted event | Result |
| --- | --- | --- |
| Loading | Valid question set | Ready |
| Loading | Request, parse, or validation failure | Error with Retry |
| Error | Retry | Loading with one new request |
| Ready | Start | New attempt, question 1, 15-second deadline |
| Answering | Active question receives a valid choice before its deadline | Record one outcome and enter Feedback |
| Answering | At or past deadline, including an answer received at that time | Record one timeout and enter Feedback |
| Feedback | Next for questions 1–9 | Open next question with a new deadline |
| Feedback | View results for question 10 | Results |
| Results | Restart | Ready with no prior attempt state |
| Any | Reload | Loading, followed by Ready or Error |

Timer updates and input events must match the active attempt, question instance,
and expected phase. Repeated and stale events have no effect. Stop timer updates
when leaving Answering. A new question becomes answerable on entry, with a new
deadline even after extended time spent reading feedback.
