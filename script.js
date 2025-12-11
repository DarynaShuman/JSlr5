// ===== Завдання 1 — Конвертер температури =====
const fahrenheitInput = document.getElementById('fahrenheitInput');
const celsiusInput = document.getElementById('celsiusInput');

let isUpdating = false;

function fToC(f) {
  return (5 / 9) * (f - 32);
}

function cToF(c) {
  return (9 / 5) * c + 32;
}

if (fahrenheitInput && celsiusInput) {
  fahrenheitInput.addEventListener('input', () => {
    if (isUpdating) return;
    isUpdating = true;
    const f = Number(fahrenheitInput.value);
    if (!Number.isNaN(f)) {
      celsiusInput.value = fToC(f).toFixed(2);
    } else {
      celsiusInput.value = '';
    }
    isUpdating = false;
  });

  celsiusInput.addEventListener('input', () => {
    if (isUpdating) return;
    isUpdating = true;
    const c = Number(celsiusInput.value);
    if (!Number.isNaN(c)) {
      fahrenheitInput.value = cToF(c).toFixed(2);
    } else {
      fahrenheitInput.value = '';
    }
    isUpdating = false;
  });
}

// ===== Завдання 2 — Таблиця множення (ввід числа) =====
const score2Span = document.getElementById('score2');
const nextTask2Btn = document.getElementById('nextTask2');
const question2Div = document.getElementById('question2');
const answer2Input = document.getElementById('answer2');
const check2Btn = document.getElementById('check2');
const result2Div = document.getElementById('result2');

let currentA2 = null;
let currentB2 = null;
let correct2 = 0;
let total2 = 0;

function updateScore2() {
  if (score2Span) {
    score2Span.textContent = `${correct2} / ${total2}`;
  }
}

function generateTask2() {
  currentA2 = Math.floor(2 + Math.random() * 8); // 2..9
  currentB2 = Math.floor(2 + Math.random() * 8);
  if (question2Div) {
    question2Div.textContent = `${currentA2} × ${currentB2} = ?`;
  }
  if (answer2Input) {
    answer2Input.value = '';
    answer2Input.focus();
  }
  result2Div.textContent = '';
}

if (nextTask2Btn) {
  nextTask2Btn.addEventListener('click', generateTask2);
}

if (check2Btn) {
  check2Btn.addEventListener('click', () => {
    if (currentA2 === null || currentB2 === null) {
      result2Div.textContent = 'Спочатку натисніть «Наступне завдання».';
      return;
    }
    const userAnswer = Number(answer2Input.value);
    const correctAnswer = currentA2 * currentB2;
    total2 += 1;
    if (userAnswer === correctAnswer) {
      correct2 += 1;
      result2Div.textContent = 'Правильно!';
    } else {
      result2Div.textContent = `Неправильно. Правильна відповідь: ${correctAnswer}`;
    }
    updateScore2();
  });
}

updateScore2();

// ===== Завдання 3 — Таблиця множення (радіокнопки) =====
const score3Span = document.getElementById('score3');
const nextTask3Btn = document.getElementById('nextTask3');
const question3Div = document.getElementById('question3');
const optionsForm = document.getElementById('optionsForm');
const result3Div = document.getElementById('result3');

let currentA3 = null;
let currentB3 = null;
let correctValue3 = null;
let correct3 = 0;
let total3 = 0;
let answered3 = false;

function updateScore3() {
  if (score3Span) {
    score3Span.textContent = `${correct3} / ${total3}`;
  }
}

function generateOptions(correctValue) {
  const options = new Set();
  options.add(correctValue);

  while (options.size < 4) {
    const delta = Math.floor(1 + Math.random() * 10);
    const sign = Math.random() < 0.5 ? -1 : 1;
    let candidate = correctValue + sign * delta;
    if (candidate <= 0) candidate = correctValue + delta;
    options.add(candidate);
  }

  const optionsArr = Array.from(options);
  for (let i = optionsArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [optionsArr[i], optionsArr[j]] = [optionsArr[j], optionsArr[i]];
  }
  return optionsArr;
}

function generateTask3() {
  currentA3 = Math.floor(2 + Math.random() * 8);
  currentB3 = Math.floor(2 + Math.random() * 8);
  correctValue3 = currentA3 * currentB3;
  answered3 = false;
  result3Div.textContent = '';

  if (question3Div) {
    question3Div.textContent = `${currentA3} × ${currentB3} = ?`;
  }

  if (optionsForm) {
    optionsForm.innerHTML = '';
    const opts = generateOptions(correctValue3);
    opts.forEach((value, index) => {
      const id = `opt_${index}`;
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer3';
      input.value = String(value);
      input.id = id;

      input.addEventListener('change', () => {
        if (answered3) return;
        answered3 = true;
        total3 += 1;
        const chosen = Number(input.value);
        if (chosen === correctValue3) {
          correct3 += 1;
          result3Div.textContent = 'Правильно!';
        } else {
          result3Div.textContent = `Неправильно. Правильна відповідь: ${correctValue3}`;
        }
        updateScore3();
      });

      label.htmlFor = id;
      label.textContent = value;
      optionsForm.appendChild(input);
      optionsForm.appendChild(label);
      optionsForm.appendChild(document.createElement('br'));
    });
  }
}

if (nextTask3Btn) {
  nextTask3Btn.addEventListener('click', generateTask3);
}

updateScore3();

// ===== Завдання 4 — Ротатор зображень =====

const imagesArray = [
  { path: 'images/001.jpg', title: 'ауд. 108', description: 'Викладацька аудиторія' },
  { path: 'images/002.jpg', title: 'ауд. 103-а', description: 'Лабораторія для студентів' },
  { path: 'images/003.jpg', title: 'ауд. 104', description: 'Лабораторія для студентів' }
];

function initPhotoRotator(containerId, images) {
  const container = document.getElementById(containerId);
  if (!container || !images || !images.length) return;

  let currentIndex = 0;

  const counterDiv = document.createElement('div');
  counterDiv.id = 'rotator-counter';
  counterDiv.style.textAlign = 'center';
  counterDiv.style.marginBottom = '5px';

  const img = document.createElement('img');
  const navDiv = document.createElement('div');
  navDiv.id = 'rotator-nav';

  const backLink = document.createElement('a');
  backLink.textContent = 'Назад';

  const nextLink = document.createElement('a');
  nextLink.textContent = 'Вперед';

  const titleDiv = document.createElement('div');
  titleDiv.id = 'rotator-title';

  const descDiv = document.createElement('div');
  descDiv.id = 'rotator-desc';

  backLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentIndex > 0) {
      currentIndex -= 1;
      updateView();
    }
  });

  nextLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentIndex < images.length - 1) {
      currentIndex += 1;
      updateView();
    }
  });

  navDiv.appendChild(backLink);
  navDiv.appendChild(nextLink);

  container.appendChild(counterDiv);
  container.appendChild(img);
  container.appendChild(navDiv);
  container.appendChild(titleDiv);
  container.appendChild(descDiv);

  function updateView() {
    const item = images[currentIndex];
    img.src = item.path;
    img.alt = item.title;
    counterDiv.textContent = `${currentIndex + 1} / ${images.length}`;
    titleDiv.textContent = item.title;
    descDiv.textContent = item.description;

    backLink.style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
    nextLink.style.visibility = currentIndex === images.length - 1 ? 'hidden' : 'visible';
  }

  updateView();
}

document.addEventListener('DOMContentLoaded', () => {
  initPhotoRotator('rotator', imagesArray);
});
