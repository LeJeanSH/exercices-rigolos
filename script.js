// Tableau des questions et réponses
let questions = [
  {
    question: "Qui est le plus beau entre Philippe Etchebest et Norbert ?",
    reponse: "philippe etchebest",
  },
  {
    question: "Gordon Ramsay est-il le GOAT ?",
    reponse: "oui"
  },
  {
    question: "Quel sera le score de Newcastle United - Manchester United ce soir ?",
    reponse: "4-0"
  },
];

let score = 0;

// On pose chaque question
for (let i = 0; i < questions.length; i++) {
  let reponseJoueur = prompt(questions[i].question);

  // On compare en ignorant les majuscules / minuscules
  if (reponseJoueur.toLowerCase() === questions[i].reponse) {
    alert("Bonne réponse !");
    score = score + 1;
  } else {
    alert("Mauvaise réponse. La bonne réponse était : " + questions[i].reponse);
  }
}

// Affichage du score final
alert("Partie terminée !\nTon score est de : " + score + " / " + questions.length);

if (score === questions.length) {
  alert("Félicitations ! Tu as tout trouvé !");
} else if (score >= questions.length / 2) {
  alert("Bien joué ! Tu as un bon score.");
} else {
  alert("Continue à t'entraîner, tu vas progresser !");
}