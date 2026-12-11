# UI Contract: Survive Erasmus Quiz

**Entry** — One static page. Start becomes available when the complete question
set is valid. Loading has a readable status. A data failure displays an English
error and Retry while the quiz is unavailable. Retry checks the full set again.

| Screen | Visible information and controls | Keyboard and transition behavior |
| --- | --- | --- |
| Ready | Brief instructions, 10-question format, 15 seconds per question, Start | Start is a named button. After restart it receives focus |
| Answering | One prompt, four named answer buttons, question N of 10, remaining seconds | Focus begins at the question heading. A choice activates once, subject to the deadline |
| Feedback | Same question and progress, textual correct, incorrect, or timeout outcome, correct answer, explanation, Next or View results | Answer buttons cannot submit. Move focus to the feedback heading and announce the outcome once. Focus order reaches the advance button |
| Results | Correct count out of 10, percentage, Restart | Focus begins at the results heading. Restart returns to Ready and clears the attempt |
| Error | English description of the failure and Retry | Retry is keyboard accessible and remains available if the subsequent request fails |

Feedback persists until the student advances. Repeated activation from a previous
phase cannot submit or advance a new question. All screen changes occur at the
same URL. Interface labels are English. Portuguese passages have English context
and appropriate language markup.

At 320 CSS pixels and 1280 CSS pixels, every screen fits without clipping or
horizontal scrolling. The azulejo decoration stays clear of text and controls.
The required contrast ratios are 4.5:1 for normal text and 3:1 for large text.
Focus remains visible and status is understandable through text.
