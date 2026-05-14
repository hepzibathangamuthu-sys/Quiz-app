const questions = [
  {
    question: "What is HTML?",
    answers: ["Programming Language", "Markup Language", "Database", "Server"],
    correct: 1
  },
  {
    question: "What is CSS used for?",
    answers: ["Structure", "Styling", "Logic", "Database"],
    correct: 1
  },
  {
    question: "JavaScript is?",
    answers: ["Frontend", "Backend", "Both", "None"],
    correct: 2
  },
  {
    question: "Which is not a JS framework?",
    answers: ["React", "Angular", "Vue", "Django"],
    correct: 3
  }
];

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 10;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

const timerEl = document.createElement("h3");
document.querySelector(".quiz-container").appendChild(timerEl);

const progressBar = document.createElement("div");
progressBar.style.height = "10px";
progressBar.style.background = "green";
progressBar.style.marginBottom = "10px";
document.querySelector(".quiz-container").prepend(progressBar);

function startTimer() {
  timeLeft = 10;
  timerEl.innerText = "Time: " + timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = "Time: " + timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      lockAnswer();
    }
  }, 1000);
}

function loadQuestion() {
  answered = false;
  nextBtn.style.display = "none";
  answersEl.innerHTML = "";

  updateProgress();
  startTimer();

  let q = questions[currentQ];
  questionEl.innerText = q.question;

  q.answers.forEach((ans, index) => {
    let btn = document.createElement("button");
    btn.innerText = ans;

    btn.onclick = () => selectAnswer(index, btn);

    answersEl.appendChild(btn);
  });
}

function selectAnswer(index, btn) {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  let correct = questions[currentQ].correct;

  const buttons = answersEl.querySelectorAll("button");

  buttons.forEach((b, i) => {
    b.disabled = true;

    if (i === correct) {
      b.style.background = "green";
    } else if (b === btn) {
      b.style.background = "red";
    }
  });

  if (index === correct) score++;

  nextBtn.style.display = "block";
}

function lockAnswer() {
  answered = true;

  const buttons = answersEl.querySelectorAll("button");
  let correct = questions[currentQ].correct;

  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === correct) {
      b.style.background = "green";
    }
  });

  nextBtn.style.display = "block";
}

function updateProgress() {
  let percent = ((currentQ) / questions.length) * 100;
  progressBar.style.width = percent + "%";
}

nextBtn.onclick = () => {
  currentQ++;

  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz").classList.add("hide");

  let percent = Math.round((score / questions.length) * 100);

  let best = localStorage.getItem("bestScore") || 0;
  if (percent > best) {
    localStorage.setItem("bestScore", percent);
    best = percent;
  }

  document.getElementById("result").classList.remove("hide");
  document.getElementById("score").innerText =
    `${score}/${questions.length} (${percent}%) | Best: ${best}%`;
}

function restartQuiz() {
  currentQ = 0;
  score = 0;
  document.getElementById("quiz").classList.remove("hide");
  document.getElementById("result").classList.add("hide");
  loadQuestion();
}

loadQuestion();