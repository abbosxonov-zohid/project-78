const questions = [
  {
    question: "JavaScript qaysi yil yaratilgan?",
    answers: ["1995", "2001", "1989", "2010"],
    correct: 0
  },
  {
    question: "HTML nimani anglatadi?",
    answers: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Management"
    ],
    correct: 0
  },
  {
    question: "CSS nima uchun ishlatiladi?",
    answers: [
      "Style berish uchun",
      "Database uchun",
      "Server uchun",
      "Backend yozish uchun"
    ],
    correct: 0
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function showQuestion() {
  answered = false;
  nextBtn.style.display = "none";

  const currentQuestion = questions[currentIndex];

  questionEl.textContent = currentQuestion.question;
  answersEl.innerHTML = "";

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      if (index === currentQuestion.correct) {
        button.classList.add("correct");
        score++;
      } else {
        button.classList.add("wrong");
      }

      nextBtn.style.display = "block";
    });

    answersEl.appendChild(button);
  });
}

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "Quiz tugadi!";
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
    resultEl.textContent = `Natija: ${score} / ${questions.length}`;
  }
});

showQuestion();