import { createQuiz, isValidQuestionSet, QUESTION_COUNT } from './quiz.js';

const screen = document.querySelector('#screen');
const announcement = document.querySelector('#announcement');
const resultsTemplate = document.querySelector('#results-template');
const questionsUrl = new URL('../data/questions.json', import.meta.url);

let quiz;
let timerId;
let loading = false;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function questionText(node, text, question) {
  const match = question.portugueseTerms?.find(term => text.includes(term));
  if (!match) {
    node.textContent = text;
    return;
  }
  const position = text.indexOf(match);
  const phrase = element('span', match);
  phrase.lang = 'pt-PT';
  node.replaceChildren(text.slice(0, position), phrase, text.slice(position + match.length));
}

function button(label, action, className = 'primary') {
  const control = element('button', label, className);
  control.type = 'button';
  control.addEventListener('click', event => {
    if (event.detail <= 1) action();
  });
  return control;
}

function focusHeading(heading) {
  heading.tabIndex = -1;
  heading.focus();
}

function showReady(focusStart = false) {
  const heading = element('h1', 'Survive Erasmus Quiz');
  const start = button('Start quiz', () => {
    if (quiz.start(performance.now())) showQuestion();
  });
  screen.className = 'ready';
  screen.replaceChildren(
    heading,
    element('p', 'New to Portugal? Get to know the places, expressions and everyday customs that will help you settle in.', 'intro'),
    element('p', '10 questions · 15 seconds per question', 'quiz-facts'),
    start,
  );
  if (focusStart) start.focus();
}

async function loadQuestions(fromRetry = false) {
  if (loading) return;
  loading = true;
  const heading = element('h1', 'Survive Erasmus Quiz');
  const status = element('p', 'Loading questions…');
  status.setAttribute('role', 'status');
  screen.className = 'ready';
  screen.replaceChildren(heading, status);
  if (fromRetry) focusHeading(heading);

  try {
    const response = await fetch(questionsUrl, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Question data unavailable');
    const questions = await response.json();
    if (!isValidQuestionSet(questions)) throw new Error('Invalid question data');
    quiz = createQuiz(questions);
    showReady(fromRetry);
  } catch {
    const errorHeading = element('h1', 'The quiz could not load');
    screen.replaceChildren(
      errorHeading,
      element('p', 'The complete question set is unavailable. Try loading it again.', 'intro'),
      button('Retry', () => loadQuestions(true)),
    );
    focusHeading(errorHeading);
  } finally {
    loading = false;
  }
}

function makeProgress(index) {
  const progress = element('div', null, 'progress');
  const meter = element('progress', null, 'progress-meter');
  meter.max = QUESTION_COUNT;
  meter.value = index + 1;
  meter.setAttribute('aria-label', 'Quiz progress');
  progress.append(element('p', `Question ${index + 1} of ${QUESTION_COUNT}`), meter);
  return progress;
}

function stopTimer() {
  clearTimeout(timerId);
  timerId = undefined;
}

function refreshTimer(questionToken) {
  const { phase, token, deadline } = quiz.snapshot();
  if (phase !== 'answering' || token !== questionToken) return;

  stopTimer();
  const now = performance.now();
  if (quiz.resolve(token, now)) {
    showFeedback();
    return;
  }
  const remaining = deadline - now;
  const seconds = Math.ceil(remaining / 1000);
  screen.querySelector('#timer').textContent = `${seconds}s left`;
  timerId = setTimeout(() => refreshTimer(token), remaining - (seconds - 1) * 1000);
}

function showQuestion() {
  const { index, token, question } = quiz.snapshot();
  const heading = element('h1', null, 'question-title');
  questionText(heading, question.prompt, question);
  const timer = element('p', '15s left', 'timer');
  timer.id = 'timer';
  timer.setAttribute('role', 'timer');
  const meta = element('div', null, 'question-meta');
  meta.append(makeProgress(index), timer);
  const choices = element('ol', null, 'choices');
  question.options.forEach((option, optionIndex) => {
    const item = element('li');
    const control = button(option, () => {
      if (quiz.resolve(token, performance.now(), optionIndex)) showFeedback();
    }, 'choice');
    questionText(control, option, question);
    item.append(control);
    choices.append(item);
  });
  screen.className = 'question';
  announcement.textContent = '';
  screen.replaceChildren(meta, heading, choices);
  focusHeading(heading);
  refreshTimer(token);
}

function showFeedback() {
  stopTimer();
  const { index, token, question, outcome } = quiz.snapshot();
  const heading = element('h1', 'Answer feedback', 'feedback-title');
  let summary = 'Incorrect';
  if (outcome.correctness) summary = 'Correct';
  if (outcome.resolutionKind === 'timeout') summary = 'Time’s up';
  const feedback = element('div', null, 'feedback-panel');
  const correct = element('p', null, 'correct-answer');
  const answer = element('strong');
  questionText(answer, question.options[question.correctOptionIndex], question);
  correct.append('Correct answer: ', answer);
  const explanation = element('p', null, 'explanation');
  questionText(explanation, question.explanation, question);
  const prompt = element('p', null, 'review-question');
  questionText(prompt, question.prompt, question);
  feedback.append(
    element('p', summary, outcome.correctness ? 'verdict correct' : 'verdict'),
    correct,
    explanation,
  );
  const advance = button(index + 1 === QUESTION_COUNT ? 'View results' : 'Next question', () => {
    if (!quiz.advance(token, performance.now())) return;
    if (quiz.snapshot().phase === 'answering') showQuestion();
    else showResults();
  });
  screen.className = 'feedback';
  screen.replaceChildren(makeProgress(index), heading, prompt, feedback, advance);
  focusHeading(heading);
  announcement.textContent = summary;
}

function showResults() {
  const { correct, percentage } = quiz.results();
  const view = resultsTemplate.content.cloneNode(true);
  const heading = view.querySelector('h1');
  view.querySelector('.score-percent').textContent = `${percentage}%`;
  view.querySelector('.score-count').textContent = `${correct} out of ${QUESTION_COUNT} correct`;
  view.querySelector('button').addEventListener('click', () => {
    if (!quiz.restart()) return;
    stopTimer();
    announcement.textContent = '';
    showReady(true);
  });
  screen.className = 'results';
  announcement.textContent = '';
  screen.replaceChildren(view);
  focusHeading(heading);
}

screen.addEventListener('keydown', event => {
  if (event.repeat && event.target instanceof HTMLButtonElement
    && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && quiz) refreshTimer(quiz.snapshot().token);
});

loadQuestions();
