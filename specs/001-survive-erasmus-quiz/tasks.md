---
description: "Implementation tasks for Survive Erasmus Quiz"
---

# Tasks: Survive Erasmus Quiz

**Input** — [Constitution](../../.specify/memory/constitution.md), [specification](spec.md), [plan](plan.md), [research](research.md), [data model](data-model.md), [UI contract](contracts/quiz-ui.md), and [validation guide](quickstart.md).

**Organization** — Setup and foundation precede three story increments and release validation. Record verification against the referenced acceptance scenarios, functional requirements (FR), and success criteria (SC).

## Format

Each task uses `T### [P?] [US#?]` and identifies its files, expected outcome, and dependencies where applicable. `[P]` identifies work that can run concurrently once its prerequisites are complete. `AC 1.2` means acceptance scenario 2 of User Story 1. Field citations point to the named entity and field in the linked prose data model.

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Create the static site layout with `site/index.html`, `site/css/styles.css`, `site/data/questions.json`, `site/js/app.js`, and `site/js/quiz.js`. Outcome — The approved HTML5, CSS3, and vanilla JavaScript file structure exists and can be served over HTTP with no build step or runtime dependencies.

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T002 [P] Build the single-page shell in `site/index.html` with semantic landmarks, English document language, mobile viewport metadata, relative stylesheet and module links, and a main region for screen content (after T001). Outcome — The local entry page loads its assets and provides one semantic structure for every screen (FR-008, FR-010, FR-011).
- [X] T003 [P] Establish the pure in-memory state and transition entry points in `site/js/quiz.js` (after T001). Cite [Quiz attempt](data-model.md#quiz-attempt) for `QuizAttempt.identity`, `QuizAttempt.currentQuestionIndex`, `QuizAttempt.phase`, `QuizAttempt.deadline`, and `QuizAttempt.outcomes`, and [state transitions](data-model.md#state-transitions) for allowed phases. Outcome — Each attempt begins with fresh state and the rules can be exercised independently of browser rendering (FR-002–FR-007).

**Checkpoint** — The page shell and shared state boundary are ready for the story increments.

## Phase 3: User Story 1 — Take the timed quiz (Priority P1)

**Goal** — Answer all ten questions under a countdown and learn from each outcome.

**Independent test** — Start an attempt, submit correct and incorrect choices, let a question expire, and verify feedback and subsequent progress. Review all ten records against the content rules.

- [X] T004 [P] [US1] Author and review the local quiz content in `site/data/questions.json` (after T002 and T003). Cite [Question set](data-model.md#question-set) for `QuestionSet.questions`, `Question.id`, `Question.prompt`, `Question.topic`, `Question.options`, `Question.correctOptionIndex`, and `Question.explanation`. Outcome — A fixed-order, educationally accurate quiz covers all six topics and gives English context where Portuguese expressions appear (AC 1.5, 3.3, FR-001, FR-009, SC-001).
- [X] T005 [P] [US1] Implement whole-set validation in `site/js/quiz.js` (after T002 and T003). Apply the canonical constraints in [Question set](data-model.md#question-set) to `QuestionSet.questions`, `Question.id`, `Question.prompt`, `Question.topic`, `Question.options`, `Question.correctOptionIndex`, and `Question.explanation`. Outcome — Invalid, incomplete, duplicate, or out-of-range data prevent the quiz from opening (AC 1.5, FR-001, missing-data edge case).
- [X] T006 [US1] Implement the answering and feedback rules in `site/js/quiz.js` (after T005). Cite [Quiz attempt](data-model.md#quiz-attempt) for `QuizAttempt.deadline`, `QuestionOutcome.questionId`, `QuestionOutcome.resolutionKind`, `QuestionOutcome.selectedOptionIndex`, and `QuestionOutcome.correctness`. Use the [state transitions](data-model.md#state-transitions) to accept a valid choice before expiry, resolve expiry as a timeout, reject repeated or stale activity, and advance once per feedback screen. Outcome — Every opened question has one deadline and can produce only one immutable outcome (AC 1.1–1.4, FR-002–FR-005, SC-002).
- [X] T007 [US1] Load the same-origin `site/data/questions.json` in `site/js/app.js`, check response and parse failures, validate before enabling Start, and wire Retry to a fresh request with cache revalidation (after T004 and T005). Outcome — Valid data enables Start, while any loading or validation failure shows an English error and Retry without opening a partial attempt (AC 1.1, 1.5, FR-001, FR-002, missing-data edge case).
- [X] T008 [US1] Render Ready, Answering, and Feedback within `site/index.html` and `site/js/app.js` (after T006 and T007). Wire named answer buttons, display one question and its position, render the remaining time from the monotonic deadline, reconcile on scheduled updates and visibility changes, and cancel stale work on transitions. Wire Next and expose the final feedback transition for results integration. Outcome — Correct, incorrect, and timeout feedback appears immediately and persists until the student advances (AC 1.1–1.4, FR-002–FR-005, SC-002).
- [X] T009 [US1] Verify `site/data/questions.json`, `site/js/quiz.js`, and the running `site/index.html` using [the validation guide](quickstart.md) (after T008). Exercise deadline minus 1 ms, exact deadline and deadline plus 1 ms, background expiry, stale callbacks, repeated submissions and Next actions, malformed data, and retry after restoring valid data. Outcome — Record passing content, timing, feedback, and recovery results (AC 1.1–1.5, FR-001–FR-005, SC-001, SC-002).

## Phase 4: User Story 2 — Review results and replay (Priority P2)

**Goal** — Show the correct count and percentage and give the student a clean restart.

**Independent test** — Resolve a ten-question attempt with seven correct answers, two incorrect answers, and one timeout. Expect 7 out of 10 and 70%, then restart and complete a second attempt with a different score.

- [X] T010 [P] [US2] Implement the results and reset rules in `site/js/quiz.js` after T009. Derive count and percentage from [Quiz attempt](data-model.md#quiz-attempt) `QuizAttempt.outcomes` and `QuestionOutcome.correctness`. Outcome — Results are available only after all ten outcomes and final feedback, and reset clears all attempt state (AC 2.1, 2.2, FR-005–FR-007).
- [X] T011 [P] [US2] Define the results presentation and named Restart control in `site/index.html` using the [UI contract](contracts/quiz-ui.md) (after T009). Outcome — The results view has a heading, correct-answer count, percentage, and Restart action (AC 2.1, 2.2, FR-006, FR-007).
- [X] T012 [US2] Connect View results and Restart in `site/js/app.js` (after T010 and T011). Clear scheduled work and rendered attempt feedback on restart, return focus to Start, and initialize a clean state on reload. Outcome — The final outcome leads to results and a new attempt starts at question 1 with a fresh countdown (AC 2.1, 2.2, FR-005–FR-007).
- [X] T013 [US2] Verify `site/index.html`, `site/js/app.js`, and `site/js/quiz.js` using the results and restart checks in [the validation guide](quickstart.md) (after T012). Include zero, seven, and ten correct answers, final-question timeout, restart, and reload while answering, viewing feedback, and viewing results. Outcome — Record correct scores and no state carryover (AC 2.1, 2.2, FR-005–FR-007, SC-003).

## Phase 5: User Story 3 — Use the quiz across devices (Priority P3)

**Goal** — Support the full flow on mobile, desktop, and keyboard with a readable Portuguese-inspired visual identity.

**Independent test** — Complete the flow at 320 and 1280 CSS pixels and using only a keyboard. Review the English interface, Portuguese language context, and accessible text feedback. Complete the same flow from a Netlify preview.

- [X] T014 [P] [US3] Style `site/css/styles.css` against the existing markup (after T013). Use an azulejo-inspired pattern, travel-oriented typography and spacing, fluid layout, clear focus indicators, and readable contrast. Outcome — The interface carries the specified theme and fits 320 and 1280 CSS pixel viewports without clipping or horizontal scroll (AC 3.1, 3.2, FR-008, FR-010, SC-004).
- [X] T015 [P] [US3] Complete semantic and keyboard behavior in `site/index.html` and `site/js/app.js` (after T013). Preserve the styling hooks from the shell and story screens, mark Portuguese passages appropriately, verify native named controls and focus transitions, and announce the textual outcome once without announcing each timer tick. Outcome — Start, answer, feedback, advance, results, retry, and restart are keyboard-accessible and the interface remains understandable in English (AC 3.2, 3.3, FR-009, FR-010, SC-004).
- [X] T016 [US3] Verify the running `site/index.html` and `site/css/styles.css` against [the validation guide](quickstart.md) on mobile, desktop, and keyboard-only runs (after T014 and T015). Inspect focus order and visibility, accessible names, feedback announcements, text contrast, layout, and Portuguese expression context. Outcome — Record passing device, language, and accessibility checks (AC 3.1–3.3, FR-008–FR-010, SC-004).

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T017 Verify Netlify deployment and public access for `site/` using `site/index.html` and the [deployment validation record](quickstart.md#deployment-validation). Outcome — The production site is live and opens in an incognito browser. Local HTTP validation covers the full static quiz flow (AC 3.4, FR-011).
- [ ] T018 Run the representative-student usability check on the running `site/index.html`, then reconcile release evidence against `specs/001-survive-erasmus-quiz/quickstart.md` (after T017). Outcome — At least 80% of at least five students complete a run without assistance and describe a practical takeaway. Every acceptance scenario, required edge case, FR, and SC has recorded evidence before production release (SC-005 and constitution release gate).

## Dependencies & Execution Order

- **Story completion order** — Setup → Foundation → US1 timed flow → US2 results and replay → US3 cross-device and keyboard validation → Netlify deployment and release evidence.
- **Setup and foundation** — T001 precedes T002 and T003. Both foundational tasks must finish before story work begins.
- **US1** — T004 and T005 can run together. T006 follows T005. T007 requires T004 and T005. T008 integrates T006 and T007, then T009 validates the increment.
- **US2** — T010 and T011 can run together after T009. T012 integrates both, then T013 verifies results and reset.
- **US3** — T014 and T015 can run together after T013 because they use separate files and preserve existing styling hooks. T016 validates the combined behavior.
- **Release** — T017 follows device validation and completes the hosting scenario for US3. T018 completes usability and evidence review.

## Parallel Examples

| Story | Independent work once prerequisites finish | Integration |
| --- | --- | --- |
| US1 | T004 authors the JSON while T005 implements its validation in the quiz module | T007 loads the validated set |
| US2 | T010 derives results in the quiz module while T011 defines the results markup | T012 wires the view and reset |
| US3 | T014 implements CSS while T015 completes semantic and keyboard behavior | T016 verifies the full flow |

## Implementation Strategy

### MVP First

Deliver Setup, Foundation, and US1 as an internal timed-quiz demonstration.
Validate content, timer, feedback, and navigation before adding results and replay.

### Incremental Delivery

Add US2 and verify score and restart with a known attempt. Add US3 and validate
the same attempt flow across devices and keyboard interactions. Run the Netlify
preview and usability checks before production release. Reference task IDs in
implementation changes and link verification results to the specification IDs.
## Implementation Validation — 2026-12-11

- **T009** — Node checks passed for malformed content, deadline minus 1 ms, exact deadline and deadline plus 1 ms, repeated input, and stale question callbacks. Local Chrome verified a real 15-second timeout, foreground reconciliation with simulated elapsed time, and retry after missing, malformed, and invalid data.
- **T013** — Node and local Chrome verified 0%, 70%, and 100%, final-question timeout, restart, and clean state after reload from answering, feedback, and results.
- **T016** — Headless Chrome verified the complete flow at 320 and 1280 CSS pixels, keyboard navigation, focus, Portuguese language markup, and feedback status updates. Twelve text contrast combinations passed. The mobile check used viewport emulation and feedback announcements were verified through their status markup and text updates.
- **T017** — Local static HTTP verification passed. The project team confirmed the production deployment and manually verified public access in an incognito browser. The hosted end-to-end attempt and request checks have no recorded results. [Public quiz](https://survive-erasmus-quiz.netlify.app/)
- **T018 remains open** — The representative-student usability review awaits actual feedback from at least five students (SC-005).
