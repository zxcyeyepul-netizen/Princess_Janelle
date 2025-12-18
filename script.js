const sweetMessage = `Hi Janelle 🌸
I made this little page just to be honest with my feelings.
You make my days brighter 💖`;

const questions = [
  "Diba gusto mo ng cute confession?",
  "Do you enjoy spending time with me?",
  "Can you be my girlfriend?"
];

let currentQuestion = 0;

document.body.addEventListener("click", () => {
  document.getElementById("bgMusic").play();
}, { once: true });

function answerYes() {
  const question = document.getElementById("question");
  const answer = document.getElementById("answer");

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    question.innerText = questions[currentQuestion];
    question.classList.add("pop");
  } else {
    answer.innerText = sweetMessage + "\n\nYou said YES 💖";
    answer.classList.add("pop");
  }
}

const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "vw";
  noBtn.style.top = Math.random() * 80 + "vh";
});
