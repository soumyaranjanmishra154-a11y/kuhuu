// 1. Countdown Timer to New Year 2027
function updateCountdown() {
  const target = new Date("January 1, 2027 00:00:00").getTime();
  const now = new Date().getTime();
  const diff = target - now;

  const el = document.getElementById("countdown");
  if (diff <= 0) {
    el.textContent = "Happy New Year 2027! 🎆";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  el.textContent = `${d}d ${h}h ${m}m ${s}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// 2. Virtual Hug Button
document.getElementById("love-btn").addEventListener("click", () => {
  document.getElementById("hug-msg").textContent = "Sending you the tightest hug & all my love! 💗🎄";
});

// 3. Lightweight Snow & Floating Pink Hearts
const snowContainer = document.getElementById("snow-container");
const heartsContainer = document.getElementById("hearts-container");

for (let i = 0; i < 25; i++) {
  const snow = document.createElement("div");
  snow.className = "snowflake";
  const size = Math.random() * 4 + 2 + "px";
  snow.style.width = size;
  snow.style.height = size;
  snow.style.left = Math.random() * 100 + "vw";
  snow.style.animationDuration = Math.random() * 5 + 5 + "s";
  snow.style.animationDelay = Math.random() * 4 + "s";
  snowContainer.appendChild(snow);
}

for (let i = 0; i < 12; i++) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 14 + 14 + "px";
  heart.style.animationDuration = Math.random() * 5 + 6 + "s";
  heart.style.animationDelay = Math.random() * 4 + "s";
  heartsContainer.appendChild(heart);
}

