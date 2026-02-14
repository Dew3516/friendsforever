const FRIEND_NAME = "My Sweet Friend"; // Change name here

document.getElementById("friendName").textContent = FRIEND_NAME;

const openBtn = document.getElementById("openBtn");
const messageBox = document.getElementById("messageBox");
const celebrateBtn = document.getElementById("celebrateBtn");

openBtn.addEventListener("click", () => {
  messageBox.style.display = "block";
  openBtn.style.display = "none";
});

// Floating hearts
const heartsContainer = document.querySelector(".hearts");
const hearts = ["💖", "💕", "💗", "🌸", "✨"];

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 500);

// Celebrate button = extra hearts
celebrateBtn.addEventListener("click", () => {
  for (let i = 0; i < 30; i++) {
    createHeart();
  }
});
