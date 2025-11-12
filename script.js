// ✅ Prevent multiple triggers
let hasRevealed = false;
let musicInitialized = false;
let slideshowStarted = false;

function revealMessage() {
  if (hasRevealed) return; // 🚫 stop retrigger
  hasRevealed = true;

  const message = document.querySelector(".message");
  const hidden = document.querySelector(".hidden-message");
  const wishText = document.querySelector(".wish-text");

  // 🌸 Hide the click message smoothly
  message.style.transition = "opacity 0.8s ease";
  message.style.opacity = "0";

  setTimeout(() => {
    message.style.display = "none";

    // 🌈 Show the hidden content smoothly
    hidden.style.display = "flex";
    hidden.style.flexDirection = "column";
    hidden.style.alignItems = "center";
    hidden.style.opacity = "0";
    hidden.style.transition = "opacity 1s ease";
    setTimeout(() => (hidden.style.opacity = "1"), 100);

    // 🩷 Start typing animation
    typeWriter(wishText);

    // 🎵 Setup music after typing starts
    setupMusic();
  }, 500);
}

// ✍️ Typewriter Effect
function typeWriter(wishText) {
  const fullText = wishText.innerHTML.trim();
  wishText.innerHTML = "";
  let i = 0;

  function typing() {
    if (i <= fullText.length) {
      wishText.innerHTML = fullText.substring(0, i);
      i++;
      setTimeout(typing, 50);
    } else {
      const playMusicBtn = document.getElementById("playMusicBtn");
      if (playMusicBtn) playMusicBtn.classList.add("show");
    }
  }

  setTimeout(typing, 400);
}

// 🎵 Setup Music Controls
function setupMusic() {
  if (musicInitialized) return;
  musicInitialized = true;

  const song = document.getElementById("birthdaySong");
  const btn = document.getElementById("playMusicBtn");
  if (!song || !btn) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent re-click on box

    if (song.paused) {
      song
        .play()
        .then(() => {
          btn.textContent = "⏸️ Pause Music";

          // 🌸 Start slideshow only ONCE
          if (!slideshowStarted) {
            slideshowStarted = true;
            startSlideshow();
          }
        })
        .catch(() => {
          alert("🎵 Please click the button again to start the song!");
        });
    } else {
      song.pause();
      btn.textContent = "🎵 Play Birthday Song";
    }
  });
}

// 🎞 Slideshow Function
function startSlideshow() {
  const slides = document.querySelectorAll(".slide");
  let currentSlide = 0;

  if (slides.length === 0) return;

  slides[currentSlide].classList.add("active");
  slides[currentSlide].style.opacity = 1;

  const slideInterval = setInterval(() => {
    slides[currentSlide].style.opacity = 0;
    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].style.opacity = 1;
    slides[currentSlide].classList.add("active");
  }, 4000);

  // 🌟 After slideshow → show Make a Wish (only once)
  setTimeout(() => {
    clearInterval(slideInterval);
    showMakeWish();
  }, slides.length * 4000 + 1000);
}

// 💫 Show “Make a Wish” (no duplicate)
function showMakeWish() {
  const hidden = document.querySelector(".hidden-message");

  // 🚫 Prevent adding multiple times
  if (document.querySelector(".make-wish")) return;

  const makeWish = document.createElement("div");
  makeWish.classList.add("make-wish");
  makeWish.innerHTML = `
    <h2>💫 Make a Wish 💖</h2>
    <p>Your wish will come true soon...</p>
  `;
  hidden.appendChild(makeWish);

  // Fade-in animation
  makeWish.style.opacity = "0";
  makeWish.style.transition = "opacity 1.5s ease, transform 1.5s ease";
  makeWish.style.transform = "translateY(20px)";
  setTimeout(() => {
    makeWish.style.opacity = "1";
    makeWish.style.transform = "translateY(0)";
  }, 100);

  // 💖 Floating hearts
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = 2 + Math.random() * 2 + "s";
    heart.style.fontSize = 1 + Math.random() * 1.5 + "rem";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }

  // 💌 Show ending message after hearts
  setTimeout(showEndingMessage, 2500);
}

// 💌 Final message (“From: Nyi Khine Soe”)
function showEndingMessage() {
  const ending = document.getElementById("endingMessage");
  if (!ending) return;

  ending.style.display = "block";
  ending.style.opacity = "0";
  ending.style.transition = "opacity 2s ease";
  setTimeout(() => (ending.style.opacity = "1"), 200);
}





