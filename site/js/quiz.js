export const QUESTION_COUNT = 10;
const QUESTION_DURATION = 15_000;
const TOPICS = new Set([
  'culture', 'gastronomy', 'geography', 'everyday Portuguese expressions',
  'student life', 'practical everyday situations',
]);

function hasText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isOptionIndex(index) {
  return Number.isInteger(index) && index >= 0 && index < 4;
}

export function isValidQuestionSet(questions) {
  if (!Array.isArray(questions) || questions.length !== QUESTION_COUNT) return false;

  const ids = new Set();
  const topics = new Set();
  for (const question of questions) {
    if (!question || !hasText(question.id) || !hasText(question.prompt)
      || !TOPICS.has(question.topic) || !hasText(question.explanation)
      || !isOptionIndex(question.correctOptionIndex) || !Array.isArray(question.options)
      || question.options.length !== 4 || !question.options.every(hasText)) return false;
    if (question.portugueseTerms !== undefined
      && (!Array.isArray(question.portugueseTerms) || !question.portugueseTerms.every(hasText))) return false;

    const distinctOptions = new Set(question.options.map(option => option.trim().toLowerCase()));
    if (distinctOptions.size !== 4 || ids.has(question.id.trim())) return false;
    ids.add(question.id.trim());
    topics.add(question.topic);
  }
  return topics.size === TOPICS.size;
}

export function createQuiz(questions) {
  let phase = 'ready';
  let index = 0;
  let deadline = null;
  let token = null;
  let outcomes = [];

  function openQuestion(now) {
    phase = 'answering';
    deadline = now + QUESTION_DURATION;
    // A fresh object also invalidates callbacks from earlier attempts.
    token = {};
  }

  return {
    snapshot() {
      return {
        phase,
        index,
        deadline,
        token,
        question: questions[index],
        outcome: outcomes[index],
      };
    },
    start(now) {
      if (phase !== 'ready') return false;
      openQuestion(now);
      return true;
    },
    resolve(questionToken, now, selectedOptionIndex = null) {
      if (phase !== 'answering' || token !== questionToken) return false;

      const timedOut = now >= deadline;
      if (!timedOut && !isOptionIndex(selectedOptionIndex)) return false;

      const question = questions[index];
      outcomes.push(Object.freeze({
        questionId: question.id,
        resolutionKind: timedOut ? 'timeout' : 'answer',
        selectedOptionIndex: timedOut ? null : selectedOptionIndex,
        correctness: !timedOut && selectedOptionIndex === question.correctOptionIndex,
      }));
      phase = 'feedback';
      deadline = null;
      return true;
    },
    results() {
      if (phase !== 'results') return null;
      const correct = outcomes.filter(outcome => outcome.correctness).length;
      return { correct, percentage: correct * 100 / QUESTION_COUNT };
    },
    restart() {
      if (phase !== 'results') return false;
      phase = 'ready';
      index = 0;
      deadline = null;
      token = null;
      outcomes = [];
      return true;
    },
    advance(questionToken, now) {
      if (phase !== 'feedback' || token !== questionToken) return false;
      if (index + 1 === questions.length) {
        phase = 'results';
      } else {
        index += 1;
        openQuestion(now);
      }
      return true;
    },
  };
}
