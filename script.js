let currentQuestion = 0;
let score = 0;

// Perguntas e respostas (Matemática e Português)
const questions = [
  // Matemática
  {
    question: "Quanto é 5 + 7?",
    answers: ["10", "11", "12", "13"],
    correctAnswer: "12",
  },
  {
    question: "Quanto é 15 x 3?",
    answers: ["45", "30", "35", "40"],
    correctAnswer: "45",
  },
  {
    question: "Qual é a raiz quadrada de 81?",
    answers: ["7", "8", "9", "10"],
    correctAnswer: "9",
  },
  {
    question: "Quanto é 100 ÷ 25?",
    answers: ["4", "5", "6", "7"],
    correctAnswer: "4",
  },
  {
    question: "Quanto é 9 + 8?",
    answers: ["15", "16", "17", "18"],
    correctAnswer: "17",
  },
  // Português
  {
    question: "Qual é a forma correta da palavra?",
    answers: ["Exceção", "Exessão", "Exessão", "Exessão"],
    correctAnswer: "Exceção",
  },
  {
    question: "O que significa a palavra 'antônimo'?",
    answers: ["Palavra com o mesmo significado", "Palavra com significado oposto", "Palavra com significado semelhante", "Palavra com o mesmo som"],
    correctAnswer: "Palavra com significado oposto",
  },
  {
    question: "Qual dessas palavras é um verbo?",
    answers: ["Correr", "Rápido", "Rapidez", "Corrida"],
    correctAnswer: "Correr",
  },
  {
    question: "Complete a frase: Ela _____ ao mercado.",
    answers: ["vai", "foi", "ir", "vai"],
    correctAnswer: "foi",
  },
  {
    question: "Qual é a forma correta?",
    answers: ["A gente vai na festa", "A gente vai na festa", "A gente vai na festa", "A gente vai na festa"],
    correctAnswer: "A gente vai na festa",
  },
];

// Função para mostrar a pergunta atual e as alternativas
function loadQuestion() {
  const question = questions[currentQuestion];
  document.getElementById("question").textContent = question.question;

  const answersContainer = document.getElementById("answers-container");
  answersContainer.innerHTML = ""; // Limpa as alternativas antigas

  question.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = () => checkAnswer(answer);
    answersContainer.appendChild(button);
  });
}

// Função para verificar se a resposta está correta
function checkAnswer(answer) {
  const question = questions[currentQuestion];
  if (answer === question.correctAnswer) {
    score++;
  }

  // Atualiza a pontuação
  document.getElementById("score").textContent = `Pontuação: ${score}`;

  // Desabilita os botões de resposta
  const buttons = document.querySelectorAll("#answers-container button");
  buttons.forEach(button => {
    button.disabled = true;
  });

  // Habilita o botão "Próxima Pergunta"
  document.getElementById("next-btn").disabled = false;
}

// Função para ir para a próxima pergunta
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
    document.getElementById("next-btn").disabled = true;
  } else {
    document.getElementById("question").textContent = "Você completou o quiz!";
    document.getElementById("answers-container").innerHTML = "";
    document.getElementById("next-btn").style.display = "none"; // Esconde o botão
  }
}

// Inicia o quiz
loadQuestion();
document.getElementById("next-btn").disabled = true;
