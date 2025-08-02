// Typing effect for #typing-text

const roles = [
  "Aspiring Web Developer",
  "Python Programmer",
  "Tech Enthusiast",
  "Problem Solver"
];

let i = 0;
let j = 0;
let isDeleting = false;
let currentRole = "";
let typingSpeed = 100;

function typeEffect() {
  currentRole = roles[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.getElementById("typing-text").textContent = currentRole.substring(0, j);

  if (!isDeleting && j === currentRole.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000); // pause at end
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % roles.length;
    setTimeout(typeEffect, 300); // pause before typing next word
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : typingSpeed);
  }
}

window.onload = typeEffect;
