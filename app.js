(() => {
  "use strict";

  const PHOTOS = [
    { src: "media/photos/photo-01.jpeg", caption: "The smile that started everything" },
    { src: "media/photos/photo-02.jpeg", caption: "Pure sunshine energy" },
    { src: "media/photos/photo-03.jpeg", caption: "My favorite view in the world" },
    { src: "media/photos/photo-04.jpeg", caption: "Always making me laugh" },
    { src: "media/photos/photo-05.jpeg", caption: "Golden hour cutie" },
    { src: "media/photos/photo-06.jpeg", caption: "Meri pyaari Kuchupuchu" },
    { src: "media/photos/photo-07.jpeg", caption: "Little moments, big love" },
    { src: "media/photos/photo-08.jpeg", caption: "Sabse adorable" },
    { src: "media/photos/photo-09.jpeg", caption: "You & me, my favorite team" },
    { src: "media/photos/photo-10.jpeg", caption: "Effortlessly gorgeous" },
    { src: "media/photos/photo-11.jpeg", caption: "Memories I replay forever" },
    { src: "media/photos/photo-12.jpeg", caption: "With you feels like home" },
    { src: "media/photos/photo-13.jpeg", caption: "100% certified cutie" },
    { src: "media/photos/photo-14.jpeg", caption: "My happy place" },
    { src: "media/photos/photo-15.jpeg", caption: "Always glowing" },
    { src: "media/photos/photo-16.jpeg", caption: "Dil se pyaari" },
    { src: "media/photos/photo-17.jpeg", caption: "Too cute for words" },
    { src: "media/photos/photo-18.jpeg", caption: "Every second counts with you" },
    { src: "media/photos/photo-19.jpeg", caption: "Forever my favorite person" },
    { src: "media/photos/photo-20.jpeg", caption: "Still falling for you" },
    { src: "media/photos/photo-21.jpeg", caption: "Pure magic" },
    { src: "media/photos/photo-22.jpeg", caption: "Here’s to many more birthdays" },
  ];

  const CLIPS = [
    { src: "media/videos/clip-01.mp4", label: "Clip I — Little Laughs" },
    { src: "media/videos/clip-02.mp4", label: "Clip II — Cute Moments" },
    { src: "media/videos/clip-03.mp4", label: "Clip III — Together" },
    { src: "media/videos/clip-04.mp4", label: "Clip IV — My Favorite" },
    { src: "media/videos/clip-05.mp4", label: "Clip V — Pure Joy" },
    { src: "media/videos/clip-06.mp4", label: "Clip VI — Always Us" },
    { src: "media/videos/clip-07.mp4", label: "Clip VII — Forever Replay" },
  ];

  const COMPLIMENTS = [
    "“You are 100% certified the cutest human on this planet.”",
    "“Tumhari ek smile mera poora kharab din theek kar deti hai.”",
    "“Even in a room full of people, my eyes always look for you first.”",
    "“You make ordinary days feel like my favorite movie.”",
    "“Your laugh is literally my favorite sound in the universe.”",
    "“Tum itni pyaari ho ki har photo mein dil jeet leti ho.”",
    "“Thank you for being so gentle, funny, and wonderfully you.”",
    "“No matter how many birthdays come, you’ll always be my Kuchupuchu.”",
    "“You deserve every ounce of happiness in this world and more.”",
    "“My favorite notification will always be your name on my screen.”",
  ];

  // -------------------------------------------------------
  // Confetti Engine
  // -------------------------------------------------------
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti(count = 110) {
    const colors = ["#8B2246", "#D4A373", "#E587A2", "#F7B2BD", "#FFD166", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        w: 7 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 2.5 + Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.16,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
      });
    }
    if (!animId) tickConfetti();
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.alpha > 0.04 && p.y < canvas.height + 40);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rot += p.vr;
      if (p.y > canvas.height * 0.78) {
        p.alpha -= 0.02;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (particles.length > 0) {
      animId = requestAnimationFrame(tickConfetti);
    } else {
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // -------------------------------------------------------
  // Envelope Gate
  // -------------------------------------------------------
  const gate = document.getElementById("envelope-gate");
  const openBtn = document.getElementById("open-envelope-btn");
  const mainSite = document.getElementById("main-site");
  const bgMusic = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");

  function updateMusicUI(playing) {
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing ? "Pause Music" : "Play Music";
  }

  openBtn.addEventListener("click", () => {
    gate.classList.add("is-hidden");
    mainSite.classList.remove("is-locked");
    launchConfetti(140);
    bgMusic.volume = 0.45;
    bgMusic
      .play()
      .then(() => updateMusicUI(true))
      .catch(() => updateMusicUI(false));
  });

  musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.volume = 0.45;
      bgMusic.play().then(() => updateMusicUI(true));
    } else {
      bgMusic.pause();
      updateMusicUI(false);
    }
  });

  // Pause background music automatically when watching the birthday film
  const filmVideo = document.getElementById("birthday-film-video");
  filmVideo.addEventListener("play", () => {
    if (!bgMusic.paused) {
      bgMusic.pause();
      updateMusicUI(false);
    }
  });

  // -------------------------------------------------------
  // Compliment Jar
  // -------------------------------------------------------
  const jarQuote = document.getElementById("jar-quote");
  const jarBtn = document.getElementById("jar-btn");
  let quoteIdx = 0;

  jarBtn.addEventListener("click", () => {
    quoteIdx = (quoteIdx + 1) % COMPLIMENTS.length;
    jarQuote.style.opacity = "0";
    setTimeout(() => {
      jarQuote.textContent = COMPLIMENTS[quoteIdx];
      jarQuote.style.opacity = "1";
    }, 180);
  });

  // -------------------------------------------------------
  // Polaroid Photo Grid & Lightbox
  // -------------------------------------------------------
  const photoGrid = document.getElementById("photo-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let currentPhotoIdx = 0;

  function openLightbox(idx) {
    currentPhotoIdx = (idx + PHOTOS.length) % PHOTOS.length;
    const item = PHOTOS[currentPhotoIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  PHOTOS.forEach((photo, idx) => {
    const figure = document.createElement("figure");
    figure.className = "photo-card";
    figure.tabIndex = 0;
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", `View photo: ${photo.caption}`);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";

    const cap = document.createElement("figcaption");
    cap.textContent = photo.caption;

    figure.appendChild(img);
    figure.appendChild(cap);
    figure.addEventListener("click", () => openLightbox(idx));
    figure.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
    photoGrid.appendChild(figure);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => openLightbox(currentPhotoIdx - 1));
  lightboxNext.addEventListener("click", () => openLightbox(currentPhotoIdx + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentPhotoIdx - 1);
    if (e.key === "ArrowRight") openLightbox(currentPhotoIdx + 1);
  });

  // -------------------------------------------------------
  // Video Clips Grid
  // -------------------------------------------------------
  const videoGrid = document.getElementById("video-grid");
  CLIPS.forEach((clip) => {
    const card = document.createElement("div");
    card.className = "clip-card";

    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";

    const source = document.createElement("source");
    source.src = clip.src;
    source.type = "video/mp4";
    video.appendChild(source);

    const label = document.createElement("p");
    label.className = "clip-label";
    label.textContent = clip.label;

    card.appendChild(video);
    card.appendChild(label);
    videoGrid.appendChild(card);
  });

  // -------------------------------------------------------
  // Interactive Birthday Cake
  // -------------------------------------------------------
  const candles = Array.from(document.querySelectorAll("#candles-row .candle"));
  const wishReveal = document.getElementById("wish-reveal");
  const relightBtn = document.getElementById("relight-btn");
  const cakeInstruction = document.getElementById("cake-instruction");

  function checkAllCandlesOut() {
    const allOut = candles.every((c) => c.classList.contains("is-out"));
    if (allOut) {
      wishReveal.hidden = false;
      cakeInstruction.textContent = "All candles blown out! Happy Birthday, Kuchupuchu!";
      launchConfetti(160);
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      if (!candle.classList.contains("is-out")) {
        candle.classList.add("is-out");
        checkAllCandlesOut();
      }
    });
  });

  relightBtn.addEventListener("click", () => {
    candles.forEach((c) => c.classList.remove("is-out"));
    wishReveal.hidden = true;
    cakeInstruction.textContent =
      "Tap all 5 glowing candles to blow them out and unlock your final birthday wish!";
  });
})();
