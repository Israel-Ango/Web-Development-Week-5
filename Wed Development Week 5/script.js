// ------------------- Part 1: Variables and Conditionals -------------------
let userName = "Israel";
let time = new Date().getHours();
let greetingMessage = "";

// Conditional logic
if (time < 12) {
  greetingMessage = "Good morning, " + userName + "!";
} else if (time < 18) {
  greetingMessage = "Good afternoon, " + userName + "!";
} else {
  greetingMessage = "Good evening, " + userName + "!";
}

// DOM interaction #1: Display greeting in <p>
document.getElementById("greeting").textContent = greetingMessage;


// ------------------- Part 2: Custom Functions -------------------
function changeBackgroundColor() {
  // Pick a random color
  const colors = ["#5E686D", "#fbbc04", "#B2A5FF", "#4285f4", "#9c27b0"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
}

function generateNumberList() {
  const list = document.getElementById("number-list");
  list.innerHTML = ""; // Clear list

  // Loop example #1: for loop
  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.textContent = "Number " + i;
    list.appendChild(li);
  }

  // Loop example #2: while loop
  let j = 6;
  while (j <= 10) {
    let li = document.createElement("li");
    li.textContent = "Number " + j;
    list.appendChild(li);
    j++;
  }
}


// ------------------- Part 3: Event Listeners (DOM interactions) -------------------
document.getElementById("color-btn").addEventListener("click", changeBackgroundColor);
document.getElementById("list-btn").addEventListener("click", generateNumberList);

// DOM interaction #2: update <h1> style
document.getElementById("main-title").style.color = "blue";

// DOM interaction #3: add hover effect dynamically
document.getElementById("main-title").addEventListener("mouseover", function() {
  document.getElementById("main-title").style.color = "red";
});