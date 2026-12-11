# Implementation Plan: Survive Erasmus Quiz

**Branch** — `main` · **Date** — 2026-12-11 · **Spec** — [Functional specification](spec.md)

**Input** — Approved functional specification and [project constitution](../../.specify/memory/constitution.md).

## Summary

Build a dependency-free static quiz for Erasmus students adapting to life in Portugal.
One page presents the start screen, ten timed questions with educational feedback, and
results with restart. Local quiz data and one in-memory attempt drive the experience.

## Technical Context

| Area | Decision |
| --- | --- |
| Language | HTML5, CSS3, and vanilla JavaScript using native ES modules |
| Dependencies | Browser capabilities and Netlify static hosting |
| Storage | Bundled static JSON for questions and in-memory state for the current attempt |
| Testing | Browser validation, deterministic deadline checks, content review, accessibility checks, and a student usability review |
| Target | Current desktop and mobile browsers, with checks at 320 and 1280 CSS pixels |
| Project type | Static single-page website with a single entry URL |
| Performance | Feedback visible within one second of submission or timeout in foreground testing |
| Scope | Ten fixed-order questions, six topics, one current attempt, and an English interface with Portuguese examples |
| Constraints | No runtime dependencies, build step, backend, database, external API, or persisted attempt state |

## Constitution Check

| Principle | Design and review evidence |
| --- | --- |
| Simplicity | Standard browser features, local content, and static publishing |
| Code Quality | Separate markup, styles, data, quiz rules, and browser interaction |
| User Experience | One question at a time, clear progress and feedback, responsive layout, and Portuguese-inspired visual identity |
| Reliability | Deadline-based timing, guarded transitions, content validation, and recoverable loading errors |
| Testing | The validation guide covers every functional requirement, acceptance scenario, edge case, and success criterion |
| Traceability | Keep spec, plan, and design artifacts in Git. Link future tasks to requirement IDs and implementation changes to tasks |
| Deployment | Publish only the static site directory and verify the full flow on a Netlify preview |
| Accessibility | Semantic controls, visible keyboard focus, readable feedback, and specified contrast ratios |

The initial architecture and the completed design pass all eight planning gates.
Verification against the running application is a release gate.

## Project Structure

### Documentation (this feature)

    specs/001-survive-erasmus-quiz/
        spec.md
        plan.md
        research.md
        data-model.md
        contracts/quiz-ui.md
        quickstart.md

### Source Code (repository root)

Proposed implementation layout:

    site/
        index.html
        css/styles.css
        data/questions.json
        js/app.js
        js/quiz.js

**Structure Decision** — `site/` is the Netlify publish directory. HTML owns page
structure, CSS owns layout and visual styling, and JSON owns the question content.
The quiz module owns validation, timing decisions, transitions, and scoring. The
browser module owns loading, events, rendering, focus, and timer scheduling.

## Interaction and reliability design

The attempt uses explicit start, answering, feedback, and results states. Loading
and error states protect the start screen from invalid data. On entry to a question,
record its deadline once. Render the remaining seconds from the deadline and use a
scheduled update plus a foreground visibility check to reconcile expiry. Check the
deadline on every answer. A valid choice accepted before the deadline or a timeout
resolves the question once.

Bind callbacks and actions to the question instance that produced them, and reject
them if the attempt, question, or phase has changed. Close the answering phase and
clear scheduled work before rendering feedback. Next is available only in feedback.
Compute the score from the ten recorded outcomes. Restart clears the entire attempt
and returns focus to Start. See the [data model](data-model.md) and [UI contract](contracts/quiz-ui.md).

## Visual and accessibility design

Use an azulejo-inspired blue and off-white palette, a locally defined decorative
tile pattern, and a clean travel editorial style with references to Erasmus student
life in the question content. Keep decoration clear of readable content. Use a
single-column question flow, fluid spacing, and tap-friendly native buttons with
clear focus styles. After a screen transition, move focus to its heading, with Start receiving focus after
restart. Use English UI text, mark Portuguese passages with the appropriate language,
and keep the changing timer available as text without announcing every tick.

## Testing and deployment

Use the [validation guide](quickstart.md) to record results by requirement and
success criterion. Review question content, exercise deterministic boundary cases,
run the complete flow in browsers, and review it with representative students.
Serve the `site/` directory over HTTP locally. Publish that same directory to
Netlify with an empty build command and verify the complete flow on the preview
before production deployment.

## Complexity Tracking

No constitutional exceptions identified.
