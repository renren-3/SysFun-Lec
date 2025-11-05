(() => {
  const questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];

  const progressEl = document.getElementById('progress');
  const scoreEl = document.getElementById('score');
  const questionTextEl = document.getElementById('questionText');
  const choicesEl = document.getElementById('choices');
  const feedbackEl = document.getElementById('feedback');
  const nextBtn = document.getElementById('nextBtn');
  const restartBtn = document.getElementById('restartBtn');

  let currentIndex = 0;
  let score = 0;
  let hasAnswered = false;

  function sanitize(text) {
    return text == null ? '' : String(text);
  }

  function updateMeta() {
    progressEl.textContent = `Question ${Math.min(currentIndex + 1, questions.length)} of ${questions.length}`;
    scoreEl.textContent = `Score: ${score}`;
  }

  function setButtonsDisabled(disabled) {
    const buttons = choicesEl.querySelectorAll('button');
    buttons.forEach(btn => (btn.disabled = disabled));
  }

  function clearState() {
    choicesEl.innerHTML = '';
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    nextBtn.disabled = true;
    hasAnswered = false;
  }

  function showQuestion() {
    clearState();
    updateMeta();

    if (currentIndex >= questions.length) {
      showSummary();
      return;
    }

    const q = questions[currentIndex];
    questionTextEl.textContent = sanitize(q.text);

    q.choices.forEach((choice, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'choice';
      btn.type = 'button';
      btn.textContent = sanitize(choice);
      btn.dataset.index = String(idx);
      btn.addEventListener('click', onChoiceClick);
      li.appendChild(btn);
      choicesEl.appendChild(li);
    });
  }

  function onChoiceClick(e) {
    if (hasAnswered) return;
    hasAnswered = true;

    const selectedBtn = e.currentTarget;
    const selectedIdx = Number(selectedBtn.dataset.index);
    const q = questions[currentIndex];

    const correctIdx = q.correctIndex;
    const correctBtn = choicesEl.querySelector(`button[data-index="${correctIdx}"]`);

    // Mark selections
    if (selectedIdx === correctIdx) {
      score += 1;
      selectedBtn.classList.add('choice--correct');
      feedbackEl.textContent = 'Correct!';
      feedbackEl.classList.add('feedback--correct');
    } else {
      selectedBtn.classList.add('choice--wrong');
      if (correctBtn) correctBtn.classList.add('choice--correct');
      feedbackEl.innerHTML = `Incorrect. Correct answer: <strong>${sanitize(q.choices[correctIdx])}</strong>`;
      feedbackEl.classList.add('feedback--wrong');
    }

    setButtonsDisabled(true);
    updateMeta();
    nextBtn.disabled = false;
  }

  function showSummary() {
    questionTextEl.textContent = 'Quiz Complete!';
    choicesEl.innerHTML = '';

    const summary = document.createElement('div');
    summary.className = 'summary';
    const total = questions.length;
    summary.innerHTML = `You scored <strong>${score}</strong> out of <strong>${total}</strong>.`;
    choicesEl.appendChild(summary);

    feedbackEl.textContent = '';
    nextBtn.disabled = true;
    nextBtn.classList.add('hidden');
    restartBtn.classList.remove('hidden');
  }

  function onNext() {
    if (!hasAnswered) return;
    currentIndex += 1;
    showQuestion();
  }

  function onRestart() {
    currentIndex = 0;
    score = 0;
    hasAnswered = false;
    nextBtn.classList.remove('hidden');
    restartBtn.classList.add('hidden');
    showQuestion();
  }

  nextBtn.addEventListener('click', onNext);
  restartBtn.addEventListener('click', onRestart);

  // Kickoff
  showQuestion();
})();


