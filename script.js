const images = [
  "images/pic1.jpg",
  "images/pic2.jpg",
  "images/pic3.jpg",
  "images/pic4.jpg",
  "images/pic5.jpg",
  "images/pic6.jpg",
  "images/pic7.jpg",
  "images/pic8.jpg",
  "images/pic9.jpg",
  "images/pic10.jpg",
  "images/pic11.jpg",
  "images/pic12.jpg",
  "images/pic13.jpg",
  "images/pic14.jpg",
  "images/pic15.jpg",
  "images/pic16.jpg",
  "images/pic17.jpg",
  "images/pic18.jpg",
  "images/pic19.jpg",
  "images/pic20.jpg",
  "images/pic21.jpg",
  "images/pic22.jpg",
  "images/pic23.jpg",
  "images/pic24.jpg",
  "images/pic25.jpg",
  "images/pic26.jpg"
];

const messages = [
  "You changed my life ❤️",
  "Every moment with you matters 💕",
  "You are my peace 🌹",
  "My favorite memories are with you ❤️",
  "Thank you for loving me 💖",
  "I still choose you every day ❤️",
  "Happy Birthday Beautiful 🎂"
];

let index = 0;

const slide = document.getElementById("slideshow");
const message = document.getElementById("message");

function changeSlide() {

  index++;

  if (index >= images.length) {
    index = 0;
  }

  slide.style.opacity = 0;

  setTimeout(() => {

    slide.src = images[index];

    message.innerText =
      messages[index % messages.length];

    slide.style.opacity = 1;

  }, 500);
}

setInterval(changeSlide, 6000);

// FIREWORKS + FINAL MESSAGE

function showFireworks() {

  document
    .getElementById("finalMessage")
    .classList.remove("hidden");

  startFireworks();
}

// COUNTDOWN

const birthdayDate =
new Date("May 20, 2026 00:00:00").getTime();

const countdown =
document.getElementById("countdown");

setInterval(() => {

  const now = new Date().getTime();

  const distance = birthdayDate - now;

  const days =
    Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours =
    Math.floor(
      (distance % (1000 * 60 * 60 * 24))
      / (1000 * 60 * 60)
    );

  const minutes =
    Math.floor(
      (distance % (1000 * 60 * 60))
      / (1000 * 60)
    );

  const seconds =
    Math.floor(
      (distance % (1000 * 60))
      / 1000
    );

  if (distance > 0) {

    countdown.innerHTML =
      `⏳ ${days}d ${hours}h ${minutes}m ${seconds}s until your special day ❤️`;

  } else {

    countdown.innerHTML =
      "🎉 HAPPY BIRTHDAY MY LOVE ❤️ 🎂";
  }

}, 1000);

// SIMPLE FIREWORKS

const canvas =
document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function startFireworks() {

  setInterval(() => {

    const x =
      Math.random() * canvas.width;

    const y =
      Math.random() * canvas.height;

    drawFirework(x, y);

  }, 500);
}

function drawFirework(x, y) {

  for (let i = 0; i < 50; i++) {

    const angle =
      Math.random() * 2 * Math.PI;

    const radius =
      Math.random() * 100;

    const fx =
      x + radius * Math.cos(angle);

    const fy =
      y + radius * Math.sin(angle);

    ctx.beginPath();

    ctx.arc(fx, fy, 3, 0, Math.PI * 2);

    ctx.fillStyle =
      `hsl(${Math.random() * 360}, 100%, 50%)`;

    ctx.fill();
  }
}