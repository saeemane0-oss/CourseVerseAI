const pageName = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === pageName) {
    link.classList.add("active");
  }
});

const quizData = [
  {
    question: "Which language is commonly used for web page structure?",
    options: ["HTML", "Python", "Java", "C++"],
    answer: "HTML"
  },
  {
    question: "Which keyword creates a function in JavaScript?",
    options: ["method", "function", "define", "func"],
    answer: "function"
  },
  {
    question: "Which language is famous for beginner-friendly syntax?",
    options: ["C", "Python", "Assembly", "CSS"],
    answer: "Python"
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuiz() {
  const questionBox = document.getElementById("quiz-question");
  const optionsBox = document.getElementById("quiz-options");
  const resultBox = document.getElementById("quiz-result");
  if (!questionBox || !optionsBox || !resultBox) return;

  const item = quizData[currentQuestion];
  questionBox.textContent = item.question;
  optionsBox.innerHTML = "";
  resultBox.textContent = "";

  item.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;
    button.onclick = () => {
      if (option === item.answer) score += 1;
      currentQuestion += 1;
      if (currentQuestion < quizData.length) {
        loadQuiz();
      } else {
        questionBox.textContent = "Quiz complete";
        optionsBox.innerHTML = "";
        resultBox.textContent = `Your score is ${score} out of ${quizData.length}.`;
      }
    };
    optionsBox.appendChild(button);
  });
}

function sendChat() {
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");
  if (!input || !messages || !input.value.trim()) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = input.value;
  messages.appendChild(userMessage);

  const botMessage = document.createElement("div");
  botMessage.className = "message";
  botMessage.textContent = "CourseVerseAI suggests: break this topic into one concept, one example, and one practice question. Try the related course lesson next.";
  messages.appendChild(botMessage);

  input.value = "";
  messages.scrollTop = messages.scrollHeight;
}

loadQuiz();
