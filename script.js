const nameMale = [
    "James",
    "Michael",
    "William",
    "Daniel",
    "David",
    "Christopher",
    "Matthew",
    "Joshua",
    "Andrew",
    "Joseph"
];

const nameFemale = [
  "Emma",
  "Olivia",
  "Sophia",
  "Isabella",
  "Ava",
  "Mia",
  "Charlotte",
  "Amelia",
  "Harper",
  "Evelyn"
];


const buttonMale = document.getElementById("GenerateMale");
const resultMale = document.getElementById("resultMale");

buttonMale.addEventListener("click", () => {
    const randomIndexMale = Math.floor(Math.random() * nameMale.length)
    resultMale.textContent = nameMale[randomIndexMale];
});

const buttonFemale = document.getElementById("GenerateFemale");
const resultFemale = document.getElementById("resultFemale");

buttonFemale.addEventListener("click", () => {
  const randomIndexFemale = Math.floor(Math.random() * nameFemale.length);
  resultFemale.textContent = nameFemale[randomIndexFemale];
});