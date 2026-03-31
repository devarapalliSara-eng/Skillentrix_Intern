
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.onclick = () => {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}


const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const error = document.getElementById("emailError");

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!email.match(emailPattern)) {
    error.textContent = "Enter valid email!";
    return;
  } else {
    error.textContent = "";
  }

  saveMessage();
});


function saveMessage() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const newEntry = {
    name,
    email,
    message,
    time: new Date().toLocaleString()
  };

  let messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push(newEntry);

  localStorage.setItem("messages", JSON.stringify(messages));

  alert("Message Saved!");
  document.getElementById("contactForm").reset();
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("responsesSection").classList.remove("hidden");

    showMessages();
  } else {
    alert("Invalid login");
  }
}


function showMessages() {
  const container = document.getElementById("responsesSection");
  const messages = JSON.parse(localStorage.getItem("messages")) || [];

  container.innerHTML = "";

  if (messages.length === 0) {
    container.innerHTML = "<p>No messages yet</p>";
    return;
  }

  messages.forEach(msg => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h3>${msg.name}</h3>
      <p><strong>Email:</strong> ${msg.email}</p>
      <p>${msg.message}</p>
      <small>${msg.time}</small>
    `;

    container.appendChild(card);
  });
}

const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < triggerBottom) {
      el.classList.add("show");
    }
  });
});
const text = "Frontend Developer";
let i = 0;

function typing() {
  if (i < text.length) {
    document.querySelector("#home p").textContent += text.charAt(i);
    i++;
    setTimeout(typing, 100);
  }
}

typing();
function logout() {
  location.reload();
}