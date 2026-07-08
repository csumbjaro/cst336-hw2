// event listener for the submit button
document.querySelector("#submitBtn").addEventListener("click", gradeQuiz);
// check if the form is valid before grading the quiz
function isFormValid() {
  let isValid = true;
  let q1Response = document.querySelector("#q1").value;
  let validationFdbk = document.querySelector("#validationFdbk");

  if (q1Response === "") {
    isValid = false;
    validationFdbk.textContent = "Question 1 was not answered";
  }

  return isValid;
}

// Function to grade the quiz
function gradeQuiz() {
  document.querySelector("#validationFdbk").textContent = "";

  if (!isFormValid()) {
    return;
  }

  // Reset score for each attempt
  // question 1
  score = 0;
  let q1Response = document.querySelector("#q1").value.toLowerCase();

  if (q1Response === "sacramento") {
    rightAnswer(1);
  } else {
    wrongAnswer(1);
  }

  // question 2
  let q2Response = document.querySelector("#q2").value;

  if (q2Response === "mo") {
    rightAnswer(2);
  } else {
    wrongAnswer(2);
  }
  // question 3 Multiple correct answers
  if (document.querySelector("#Jefferson").checked &&
      document.querySelector("#Roosevelt").checked &&
      !document.querySelector("#Jackson").checked &&
      !document.querySelector("#Franklin").checked) {
    rightAnswer(3);
  } else {
    wrongAnswer(3);
  }
  // question 4
  let selectedQ4 = document.querySelector("input[name=q4]:checked");

  if (selectedQ4 !== null && selectedQ4.value === "Rhode Island") {
    rightAnswer(4);
  } else {
    wrongAnswer(4);
  }

  // question 5
  let q5Response = document.querySelector("#q5").value;

  if (q5Response === "50") {
    rightAnswer(5);
  } else {
    wrongAnswer(5);
  }

  // question 6
  let selectedQ6 = document.querySelector("input[name=q6]:checked");

  if (selectedQ6 !== null && selectedQ6.value === "Pacific") {
    rightAnswer(6);
  } else {
    wrongAnswer(6);
  }

  // question 7 Multiple correct answers
  if (document.querySelector("#Oregon").checked &&
      document.querySelector("#Nevada").checked &&
      !document.querySelector("#Arizona").checked &&
      !document.querySelector("#Washington").checked) {
    rightAnswer(7);
  } else {
    wrongAnswer(7);
  }

  // question 8
  let q8Response = document.querySelector("#q8").value;

  if (q8Response === "2026-07-04") {
    rightAnswer(8);
  } else {
    wrongAnswer(8);
  }

  // question 9
  let q9Response = document.querySelector("#q9").value;

  if (q9Response === "Alaska") {
    rightAnswer(9);
  } else {
    wrongAnswer(9);
  }

  let q10Response = document.querySelector("#q10").value;
  
  if (q10Response === "west") { 
    rightAnswer(10);
  } else {
    wrongAnswer(10);
  }

  // calculate total score and display it
  document.querySelector("#totalScore").textContent = `Total Score: ${score}/100`;

  if (score < 80) {
    document.querySelector("#totalScore").style.color = "red";
  } else {
    document.querySelector("#totalScore").style.color = "green";
  }

  if (score >= 80) {
    document.querySelector("#congratsMessage").textContent = "Congratulations! You passed with an excellent score!";
  } else {
    document.querySelector("#congratsMessage").textContent = "";
  }

  // Update total attempts
  attempts++;
  document.querySelector("#totalAttempts").textContent = `Total Attempts: ${attempts}`;
  localStorage.setItem("total_attempts", attempts); // stores the total attempts in local storage

}


let score = 0;
// Function to set the mark image for each question
function setMarkImage(index, imageName, altText) {
  let markContainer = document.querySelector(`#markImg${index}`);
  markContainer.textContent = "";

  let img = document.createElement("img");
  img.src = `img/${imageName}`;
  img.alt = altText;
  markContainer.appendChild(img);
}

// Function to handle correct answer
function rightAnswer(index) {
  let feedback = document.querySelector(`#q${index}Feedback`);
  feedback.textContent = "Correct!";
  feedback.className = "bg-success text-white";
  setMarkImage(index, "checkmark.png", "Checkmark");
  score += 10;
}
//function to handle incorrect answer 
function wrongAnswer(index) {
  let feedback = document.querySelector(`#q${index}Feedback`);
  feedback.textContent = "Incorrect!";
  feedback.className = "bg-danger text-white";
  setMarkImage(index, "xmark.png", "X mark");
}

displayQ4Choices();

// Function to shuffle an array in place
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
}

// Function to display the choices for question 4 in random order
function displayQ4Choices() {
  let q4ChoicesArray = ["Maine", "Rhode Island", "Maryland", "Delaware"];
  shuffleArray(q4ChoicesArray);

  let choicesContainer = document.querySelector("#q4Choices");
  choicesContainer.textContent = "";

  for (let choice of q4ChoicesArray) {
    let input = document.createElement("input");
    input.type = "radio";
    input.name = "q4";
    input.id = choice;
    input.value = choice;

    let label = document.createElement("label");
    label.htmlFor = choice;
    label.textContent = choice;

    choicesContainer.appendChild(input);
    choicesContainer.appendChild(label);
    choicesContainer.appendChild(document.createTextNode(" "));
  }
}

let attempts = localStorage.getItem("total_attempts");

if (attempts === null) {
  attempts = 0;
} else {
  attempts = Number(attempts);
}