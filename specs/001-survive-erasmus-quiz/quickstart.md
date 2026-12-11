# Quickstart: Validate Survive Erasmus Quiz

## Prerequisites and launch

Run this guide after the files in the [proposed site layout](plan.md#project-structure)
exist. Use a current desktop browser with responsive inspection and a mobile
browser. From the repository root, an available Python 3 installation can serve
the static files for local testing:

```powershell
python -m http.server 8000 --directory site
```

Open `http://localhost:8000/`. Any equivalent static HTTP server can serve the
same directory. The hosting configuration uses `site` as the publish directory
and leaves the build command empty.

## Verification matrix

| Check | Requirement and criteria | Procedure and expected result |
| --- | --- | --- |
| Content | FR-001, FR-009, SC-001, Story 1.5, Story 3.3 | Review all ten records against the [data model](data-model.md). Confirm four distinct options, one correct answer, a useful explanation, all six topics, English controls, and English context for Portuguese expressions. |
| Start, progress, and timing | FR-002, FR-003, SC-002, Story 1.1 and 1.4 | Run all ten questions. Confirm one prompt at a time, progress from 1 of 10 through 10 of 10, and a fresh 15 seconds on each entry. Wait on feedback and verify the next countdown begins only after Next. |
| Feedback and duplicate input | FR-004, FR-005, SC-002, SC-003, Story 1.2–1.4 | Submit correct and incorrect choices and allow a timeout. In the foreground check that outcome, correct answer, and explanation appear within one second. Rapidly click option and advance controls and hold Enter or Space where applicable. Each question resolves and advances once. |
| Timing boundaries | FR-003, FR-004, Edge Cases | Exercise the quiz rules with controlled timestamps at deadline minus 1 ms, exactly deadline, and deadline plus 1 ms. Expect accepted answer, timeout, and timeout respectively. Simulate a delayed update and a stale callback after advance or reset. In a real browser, background the tab past the deadline and verify timeout feedback appears on return. |
| Results and restart | FR-005–FR-007, SC-003, Story 2.1–2.2 | Complete attempts with zero, seven, and ten correct answers. Expect 0/10 and 0%, 7/10 and 70%, and 10/10 and 100%. Include a final-question timeout and confirm feedback precedes results. Restart, verify a clean Start screen, and check question 1 opens at 15 seconds. Reload while answering and on feedback and results to confirm a fresh start. |
| Invalid data and retry | FR-001, Edge Cases | Use a browser request override or disposable local copy to simulate a missing asset, malformed JSON, and a structurally invalid set. Expect English error, Retry, and no partial attempt. Restore valid data and retry to reach Start. |
| Layout and visual identity | FR-008, SC-004, Story 3.1 | Complete the flow at 320 and 1280 CSS pixels and check a mobile browser. Inspect all screens for clipping, horizontal overflow, typography, spacing, hierarchy, and azulejo and travel styling. |
| Keyboard and accessibility | FR-010, SC-004, Story 3.2 | Complete the flow with Tab, Shift+Tab, Enter, and Space as appropriate. Confirm accessible control names, focus order and visibility, textual outcomes, and contrast of at least 4.5:1 for normal text and 3:1 for large text. Check that feedback is announced once and countdown ticks do not interrupt it. |
| Student usability | SC-005 | Observe at least five representative students. At least 80% must both complete the quiz without assistance and describe one practical takeaway. |
| Netlify hosting | FR-011, Story 3.4 | Open the deployed root URL in an incognito browser. For an end-to-end hosting check, verify static assets load, check for backend requests, and complete an attempt through restart. |

Record the build or commit, browsers and viewport widths, expected and actual
result, and pass/fail for each check against the linked IDs. Resolve failed
functional checks and repeat them before production deployment.

## Deployment Validation

- **Public access confirmed** — The project team reported a successful production deployment and manually opened the site in an incognito browser. [Survive Erasmus Quiz on Netlify](https://survive-erasmus-quiz.netlify.app/)
- **Local static flow passed** — Local HTTP validation covered serving the static assets and completing the quiz through restart. The hosted end-to-end attempt and request checks have no recorded results.
- **Student usability review open** — SC-005 still requires feedback from at least five representative students. At least 80% must both complete the quiz without assistance and describe a practical takeaway.
