# Feature Specification: Survive Erasmus Quiz

**Feature Branch**: No dedicated branch configured

**Created**: 2026-12-11

**Status**: Draft

**Input**: Educational quiz for international Erasmus students adapting to life in Portugal.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Take the timed quiz (Priority: P1)

As an international Erasmus student, I want to answer short questions about life in Portugal
and learn from each response so I can prepare for everyday situations.

**Why this priority**: Timed questions and educational feedback deliver the core learning experience.

**Independent Test**: Start an attempt, submit both a correct and an incorrect answer, let a
question expire, and inspect each outcome before advancing.

**Acceptance Scenarios**:

1. **Given** a student has opened the quiz, **when** they start an attempt, **then** they see
   only question 1, exactly four choices, a 15-second countdown, and progress reading 1 of 10.
2. **Given** time remains, **when** the student submits an option, **then** the countdown stops
   and feedback immediately shows whether they were correct, the correct answer, and a short
   explanation. Further submissions cannot change that outcome.
3. **Given** the student has submitted no answer, **when** the countdown reaches zero, **then**
   the question counts as incorrect, submissions close, and feedback identifies the timeout,
   the correct answer, and a short explanation.
4. **Given** feedback is visible for questions 1 through 9, **when** the student activates Next,
   **then** only the next question is displayed, progress advances by one, and a fresh 15-second
   countdown starts.
5. **Given** the complete question set, **when** a reviewer checks it, **then** there are ten
   questions covering all six required topics, each with four distinct choices, one correct
   answer, and an explanation.

---

### User Story 2 - Review results and replay (Priority: P2)

As a student, I want to see my score and restart so I can gauge my understanding and practice again.

**Why this priority**: The score summarizes the attempt and replay supports practice.

**Independent Test**: Complete an attempt with seven correct answers, two incorrect answers,
and one timeout. Inspect the result, restart, and complete a second attempt with a different score.

**Acceptance Scenarios**:

1. **Given** question 10 is resolved, **when** the student advances from its feedback,
   **then** the final screen shows the correct-answer count and percentage. Seven correct
   answers yield 7 out of 10 and 70%.
2. **Given** the final screen is visible, **when** the student activates Restart, **then**
   the quiz returns to its initial start screen with previous answers, timing, feedback,
   progress, and score cleared. Starting again shows question 1 of 10 with 15 seconds.

---

### User Story 3 - Use the quiz across devices (Priority: P3)

As a student using a phone, desktop, or keyboard, I want the quiz to be readable and easy to
navigate so I can focus on the material.

**Why this priority**: The interface must support different ways of interacting while giving
students a visual introduction to Portugal.

**Independent Test**: Complete the quiz on a narrow phone viewport and on desktop using only
the keyboard. Review the interface language, visual theme, focus, and text contrast.

**Acceptance Scenarios**:

1. **Given** a 320 CSS pixel mobile viewport or a 1280 CSS pixel desktop viewport,
   **when** the student uses the quiz from start through results, **then** the content and
   controls fit without clipping or horizontal scrolling and the interface uses Portuguese
   tile patterns and a modern travel-inspired visual style.
2. **Given** the student uses only a keyboard, **when** they start, answer, advance, review
   results, and restart, **then** all controls have accessible names and work in a logical
   focus order with visible focus. Text meets the required contrast ratios and feedback is
   understandable without color.
3. **Given** a question or explanation includes a Portuguese expression, **when** a student
   reads it, **then** the original expression appears alongside enough English context to
   understand its meaning or use. Instructions, controls, and status messages are in English.
4. **Given** the quiz is served as a static single page on Netlify, **when** a student opens it
   and completes an attempt, **then** the full experience works without a backend service.

### Edge Cases

- **Answer at expiry** — A submission received before the 15-second deadline counts.
  At or after the deadline, the timeout wins, even if the display has yet to update.
- **Rapid repeated actions** — Repeated submission or Next activations resolve or advance the
  current question at most once. Opening the next question requires a fresh answer action.
- **Background tab** — Time continues to elapse. Returning after the deadline shows timeout
  feedback for that question and waits for the student to advance.
- **Final question timeout** — The student receives the same educational feedback and can
  then view results. Zero and ten correct answers display 0% and 100%, respectively.
- **Missing or invalid questions** — If the complete valid question set is unavailable, the
  quiz displays an English error with a retry option and offers no partial attempt or score.
- **Page reload** — Reloading during any screen returns to the initial start screen and clears
  the attempt.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** — The quiz MUST contain exactly 10 multiple-choice questions covering Portuguese
  culture, gastronomy, geography, everyday Portuguese expressions, student life, and practical
  everyday situations. Each question MUST have four distinct options, exactly one correct
  answer, and a short educational explanation. If the set is missing or invalid, the quiz MUST
  show an English error with a retry option and prevent partial attempts (Story 1, scenario 5
  and the missing-data edge case).
- **FR-002** — The quiz MUST begin when the student activates Start, display one question
  at a time, and show its position as question N of 10 through answering and feedback
  (Story 1, scenarios 1 and 4).
- **FR-003** — Each question MUST start with a visible 15-second countdown when it becomes
  answerable. The countdown MUST end when an answer is accepted or the deadline is reached.
  At expiry, the question MUST close and count as incorrect if no answer was accepted before
  the deadline. Elapsed time MUST include time spent in a background tab (Story 1, scenarios
  1 through 4 and the expiry and background-tab edge cases).
- **FR-004** — Each question MUST accept at most one answer submission. A submitted answer
  or timeout MUST produce exactly one final outcome that subsequent inputs cannot change
  (Story 1, scenarios 2 and 3).
- **FR-005** — Immediately after an accepted answer or timeout, the quiz MUST show the
  outcome, the correct answer, and a short explanation of why it is correct or how it applies
  in Portugal. Feedback MUST remain visible until the student advances. Advancing MUST move
  exactly one question forward or, after question 10, open the results screen (Story 1,
  scenarios 2 through 4 and Story 2, scenario 1).
- **FR-006** — Once all ten questions are resolved and the student advances from the final
  feedback, the quiz MUST show the number correct out of 10 and the percentage calculated
  as correct answers divided by 10, multiplied by 100 (Story 2, scenario 1).
- **FR-007** — The results screen MUST offer a Restart button that clears the full attempt and
  returns to the initial start screen. Reloading the page MUST also return to a clean start
  (Story 2, scenario 2 and the reload edge case).
- **FR-008** — The interface MUST use Portuguese tile patterns and modern travel-inspired
  styling with consistent typography, spacing, and visual hierarchy. The full quiz MUST be
  usable on mobile and desktop without horizontal scrolling or clipped content (Story 3,
  scenario 1).
- **FR-009** — Interface instructions, controls, and messages MUST use English. Portuguese
  expressions MUST appear where relevant with an English meaning or usage explanation
  (Story 3, scenario 3).
- **FR-010** — The complete flow MUST be operable by keyboard, with accessible control names,
  logical focus order, and visible focus. Normal text MUST have at least 4.5:1 contrast and
  large text at least 3:1. Feedback MUST convey the outcome through text (Story 3, scenario 2).
- **FR-011** — The entire quiz MUST work as a static single-page website on Netlify, with
  access to all quiz functions without a backend (Story 3, scenario 4).

### Key Entities *(include if feature involves data)*

- **Question** — Prompt, topic, four answer options, designated correct option, and explanation.
- **Question outcome** — The accepted option or timeout and its contribution to the score.
- **Quiz attempt** — A run through the ten questions, including current position and resolved
  outcomes, with a final count and percentage.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** — A content review confirms 10 of 10 questions meet the answer-option and
  explanation rules, and all six required topics appear at least once.
- **SC-002** — In a complete attempt, each of the 10 questions opens with 15 seconds available.
  A deliberately unanswered question closes at expiry. Feedback is visible within one second
  of each confirmed submission or timeout during foreground testing.
- **SC-003** — Test attempts with zero, seven, and ten correct answers display 0%, 70%, and 100%,
  respectively. A restart clears all prior outcomes, and repeated actions do not alter scores.
- **SC-004** — The full quiz can be completed using only the keyboard and at both 320 and
  1280 CSS pixel viewport widths. All quiz screens meet the specified text contrast ratios.
- **SC-005** — In a usability review with at least five representative students, at least 80%
  complete an attempt without assistance and can describe one practical takeaway from the feedback.

## Assumptions

- The quiz uses one fixed question set and order for all attempts.
- The student starts each attempt explicitly and controls when to leave question feedback.
  The 15-second limit applies only while a question is available for answering.
- Students use the quiz without accounts. Attempts and scores are scoped to the current
  page session. Restart and reload discard them.
- Educational content is maintained with the quiz so the full experience can be served
  as a single static site.
