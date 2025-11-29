// js/quiz.js
// Script pour le quiz CSS & JavaScript (extrait de quiz.html)

// Réponses correctes
const correctAnswers = {
  q1: "d", // linear-gradient
  q2: "b", // box-shadow
  q3: "b", // visibility: hidden
  q4: "c", // :hover
  q5: "c", // border-radius
  q6: "a", // text-align: center
  q7: "b", // getElementById()
  q8: "c", // addEventListener
  q9: "b", // opacity
  q10: "b" // preventDefault()
};

document.addEventListener("DOMContentLoaded", function () {
  const quizForm = document.getElementById("quiz-form");
  const resultsContainer = document.getElementById("results");
  const scoreSimple = document.getElementById("score-simple");
  const retryBtn = document.getElementById("retry-btn");

  if (!quizForm) return; // sécurité si la page n'a pas le formulaire

  // Gestion de la soumission du formulaire
  quizForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Vérifier si toutes les questions sont répondues
    let allAnswered = true;
    for (let i = 1; i <= 10; i++) {
      const questionName = "q" + i;
      const selectedOption = document.querySelector(
        `input[name="${questionName}"]:checked`
      );
      if (!selectedOption) {
        allAnswered = false;
        break;
      }
    }

    if (!allAnswered) {
      alert("Veuillez répondre à toutes les questions avant de valider le quiz.");
      return;
    }

    // Calcul du score et coloration des réponses
    let score = 0;

    for (let i = 1; i <= 10; i++) {
      const questionName = "q" + i;
      const selectedOption = document.querySelector(
        `input[name="${questionName}"]:checked`
      );

      if (selectedOption) {
        const optionLabel = selectedOption.closest(".option");

        if (selectedOption.value === correctAnswers[questionName]) {
          score++;
          optionLabel && optionLabel.classList.add("correct");
        } else {
          optionLabel && optionLabel.classList.add("incorrect");
        }

        // Colorer la bonne réponse en vert
        const correctOption = document.querySelector(
          `input[name="${questionName}"][value="${correctAnswers[questionName]}"]`
        );
        if (correctOption) {
          const correctLabel = correctOption.closest(".option");
          correctLabel && correctLabel.classList.add("correct-answer");
        }
      }
    }

    // Afficher le résultat simple
    displaySimpleResult(score);
  });

  // Gestion du bouton de réessai
  retryBtn && retryBtn.addEventListener("click", function () {
    // Réinitialiser le formulaire et les couleurs
    quizForm.reset();
    resetAnswerStyles();

    // Masquer les résultats
    resultsContainer.style.display = "none";

    // Remonter en haut de la page
    window.scrollTo(0, 0);
  });

  // Fonction pour réinitialiser les styles des réponses
  function resetAnswerStyles() {
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach((option) => {
      option.classList.remove("correct", "incorrect", "correct-answer");
    });
  }

  // Fonction pour afficher le résultat simple
  function displaySimpleResult(score) {
    scoreSimple.textContent = `Score : ${score}/10`;
    resultsContainer.style.display = "block";
    window.scrollTo(0, 0);
  }
});
