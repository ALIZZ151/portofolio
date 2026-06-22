const loader = document.getElementById("loader");
const site = document.getElementById("site");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const year = document.getElementById("year");
const profileVideo = document.querySelector(".profile-video");
const profileFrame = document.querySelector(".profile-frame");
const animeStage = document.getElementById("animeStage");
const animeMood = document.getElementById("animeMood");
const animeLine = document.getElementById("animeLine");
const animeParticles = document.getElementById("animeParticles");
const animeVideos = {
  idle: document.getElementById("animeVideoIdle"),
  happy: document.getElementById("animeVideoHappy"),
  angry: document.getElementById("animeVideoAngry"),
};
const contactForm = document.getElementById("contactForm");
const sendButton = document.getElementById("sendButton");
const formStatus = document.getElementById("formStatus");

const emailConfig = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};

let entered = false;
let startTouchY = 0;
let lastTouchY = 0;
let loaderDistance = 0;
let moodTimer = null;
let holdTimer = null;
let tapTimer = null;
let lastTapTime = 0;
let pointerDownAt = 0;
let lastMoveAt = 0;
let strokeDistance = 0;
let lastPointer = null;

document.body.classList.add("no-scroll");

const clamp = (value, min, max) => {
  return Math.max(min, Math.min(value, max));
};

const setLoaderProgress = (distance) => {
  if (!loader || entered) return;

  const maxDistance = Math.min(window.innerHeight * 0.42, 320);
  const progress = clamp(distance / maxDistance, 0, 1);
  const move = progress * -window.innerHeight * 0.72;
  const opacity = 1 - progress * 0.82;

  loader.classList.add("dragging");
  loader.style.transform = `translateY(${move}px)`;
  loader.style.opacity = opacity;

  if (progress > 0.62) {
    enterSite();
  }
};

const resetLoaderProgress = () => {
  if (!loader || entered) return;

  loader.classList.remove("dragging");
  loader.style.transform = "";
  loader.style.opacity = "";
};

const enterSite = () => {
  if (entered) return;

  entered = true;

  if (loader) {
    loader.classList.remove("dragging");
    loader.style.transform = "";
    loader.style.opacity = "";
    loader.classList.add("unlock");
  }

  if (site) {
    site.classList.add("show");
  }

  document.body.classList.remove("no-scroll");
  document.body.classList.add("entered");

  setTimeout(() => {
    if (loader) {
      loader.style.display = "none";
    }
  }, 950);
};

window.addEventListener("wheel", (event) => {
  if (entered) return;

  if (event.deltaY > 0) {
    loaderDistance += event.deltaY * 1.8;
    setLoaderProgress(loaderDistance);
  }

  clearTimeout(window.loaderWheelTimer);

  window.loaderWheelTimer = setTimeout(() => {
    if (!entered) {
      loaderDistance = 0;
      resetLoaderProgress();
    }
  }, 220);
}, { passive: true });

window.addEventListener("touchstart", (event) => {
  if (entered) return;

  startTouchY = event.touches[0].clientY;
  lastTouchY = startTouchY;
  loaderDistance = 0;
}, { passive: true });

window.addEventListener("touchmove", (event) => {
  if (entered) return;

  const currentY = event.touches[0].clientY;
  const distance = startTouchY - currentY;

  lastTouchY = currentY;

  if (distance > 0) {
    loaderDistance = distance;
    setLoaderProgress(distance);
  }
}, { passive: true });

window.addEventListener("touchend", () => {
  if (entered) return;

  if (loaderDistance < 90) {
    loaderDistance = 0;
    resetLoaderProgress();
  }
}, { passive: true });

window.addEventListener("keydown", (event) => {
  if (entered) return;

  if (event.key === "Enter" || event.key === " " || event.key === "ArrowUp") {
    enterSite();
  }
});

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuBtn) {
      menuBtn.classList.remove("active");
    }

    if (navMenu) {
      navMenu.classList.remove("active");
    }
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 820) {
    if (menuBtn) {
      menuBtn.classList.remove("active");
    }

    if (navMenu) {
      navMenu.classList.remove("active");
    }
  }
});

const playVideo = async (video) => {
  if (!video) return;

  video.muted = true;
  video.loop = true;
  video.playsInline = true;

  try {
    await video.play();
  } catch (error) {
    console.log("Autoplay menunggu interaksi user.");
  }
};

playVideo(profileVideo);
Object.values(animeVideos).forEach(playVideo);

document.addEventListener("click", () => {
  playVideo(profileVideo);
  Object.values(animeVideos).forEach(playVideo);
}, { once: true });

document.addEventListener("touchstart", () => {
  playVideo(profileVideo);
  Object.values(animeVideos).forEach(playVideo);
}, { once: true });

const createProfileTouch = (event) => {
  if (!profileFrame) return;

  const rect = profileFrame.getBoundingClientRect();
  const clientX = event.clientX || event.touches?.[0]?.clientX || rect.left + rect.width / 2;
  const clientY = event.clientY || event.touches?.[0]?.clientY || rect.top + rect.height / 2;
  const x = clientX - rect.left;
  const y = clientY - rect.top;

  profileFrame.classList.remove("profile-touch", "profile-happy");
  void profileFrame.offsetWidth;
  profileFrame.classList.add("profile-touch", "profile-happy");

  const ripple = document.createElement("span");
  ripple.className = "profile-ripple";
  ripple.style.setProperty("--x", `${x}px`);
  ripple.style.setProperty("--y", `${y}px`);
  profileFrame.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 760);

  for (let index = 0; index < 18; index += 1) {
    const spark = document.createElement("i");
    const size = Math.floor(Math.random() * 7) + 5;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.floor(Math.random() * 80) + 35;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const color = index % 3 === 0 ? "#ffffff" : index % 3 === 1 ? "#ff2b2b" : "#7c4dff";

    spark.className = "profile-spark";
    spark.style.setProperty("--x", `${x}px`);
    spark.style.setProperty("--y", `${y}px`);
    spark.style.setProperty("--s", `${size}px`);
    spark.style.setProperty("--dx", `${dx}px`);
    spark.style.setProperty("--dy", `${dy}px`);
    spark.style.setProperty("--c", color);

    profileFrame.appendChild(spark);

    setTimeout(() => {
      spark.remove();
    }, 900);
  }

  setTimeout(() => {
    profileFrame.classList.remove("profile-happy");
  }, 850);
};

if (profileFrame) {
  profileFrame.addEventListener("pointerdown", createProfileTouch);
}

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

const sections = document.querySelectorAll("section[id]");

const activeMenuObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const activeId = entry.target.getAttribute("id");

      navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("active");
        }
      });
    });
  },
  {
    rootMargin: "-30% 0px -55% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => {
  activeMenuObserver.observe(section);
});

const setActiveAnimeVideo = (mode) => {
  Object.entries(animeVideos).forEach(([name, video]) => {
    if (!video) return;

    if (name === mode) {
      video.classList.add("active");
      playVideo(video);
      return;
    }

    video.classList.remove("active");
  });
};

const spawnParticles = (color, amount) => {
  if (!animeParticles) return;

  for (let index = 0; index < amount; index += 1) {
    const particle = document.createElement("i");
    const size = Math.floor(Math.random() * 8) + 5;
    const x = Math.floor(Math.random() * 90) + 5;
    const y = Math.floor(Math.random() * 60) + 25;

    particle.style.setProperty("--x", `${x}%`);
    particle.style.setProperty("--y", `${y}%`);
    particle.style.setProperty("--s", `${size}px`);
    particle.style.setProperty("--c", color);

    animeParticles.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 950);
  }
};

const setAnimeMood = (mode) => {
  if (!animeStage || !animeMood || !animeLine) return;

  clearTimeout(moodTimer);
  animeStage.classList.remove("is-happy", "is-angry");

  if (mode === "idle") {
    animeMood.textContent = "Idle Mode";
    animeLine.textContent = "Gerakin mouse atau usap pelan karakternya.";
    setActiveAnimeVideo("idle");
    return;
  }

  if (mode === "happy") {
    animeStage.classList.add("is-happy");
    animeMood.textContent = "Happy Mode";
    animeLine.textContent = "Dia seneng kalau dielus pelan.";
    setActiveAnimeVideo("happy");
    spawnParticles("#ff6b9d", 22);
  }

  if (mode === "angry") {
    animeStage.classList.add("is-angry");
    animeMood.textContent = "Angry Mode";
    animeLine.textContent = "Jangan ditekan lama, nanti dia marah.";
    setActiveAnimeVideo("angry");
    spawnParticles("#ff2b2b", 28);
  }

  moodTimer = setTimeout(() => {
    animeStage.classList.remove("is-happy", "is-angry");
    setAnimeMood("idle");
  }, 2600);
};

if (animeStage) {
  animeStage.addEventListener("pointermove", (event) => {
    const rect = animeStage.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;
    const moveX = ((x - centerX) / centerX) * -18;
    const moveY = ((y - centerY) / centerY) * -14;

    animeStage.classList.add("is-following");
    animeStage.style.setProperty("--rx", `${rotateX}deg`);
    animeStage.style.setProperty("--ry", `${rotateY}deg`);
    animeStage.style.setProperty("--move-x", `${moveX}px`);
    animeStage.style.setProperty("--move-y", `${moveY}px`);

    if (lastPointer) {
      const dx = event.clientX - lastPointer.x;
      const dy = event.clientY - lastPointer.y;
      strokeDistance += Math.hypot(dx, dy);
    }

    lastPointer = {
      x: event.clientX,
      y: event.clientY,
    };

    const now = Date.now();

    if (strokeDistance > 140 && now - lastMoveAt > 900) {
      lastMoveAt = now;
      strokeDistance = 0;
      setAnimeMood("happy");
    }
  });

  animeStage.addEventListener("pointerleave", () => {
    animeStage.classList.remove("is-following");
    animeStage.style.setProperty("--rx", "0deg");
    animeStage.style.setProperty("--ry", "0deg");
    animeStage.style.setProperty("--move-x", "0px");
    animeStage.style.setProperty("--move-y", "0px");
    lastPointer = null;
    strokeDistance = 0;
  });

  animeStage.addEventListener("pointerdown", (event) => {
    pointerDownAt = Date.now();
    strokeDistance = 0;
    lastPointer = {
      x: event.clientX,
      y: event.clientY,
    };

    clearTimeout(holdTimer);

    holdTimer = setTimeout(() => {
      setAnimeMood("angry");
    }, 720);
  });

  animeStage.addEventListener("pointerup", () => {
    clearTimeout(holdTimer);

    const now = Date.now();
    const heldTime = now - pointerDownAt;

    if (heldTime > 680) {
      return;
    }

    if (now - lastTapTime < 320) {
      clearTimeout(tapTimer);
      setAnimeMood("angry");
      lastTapTime = 0;
      return;
    }

    lastTapTime = now;

    tapTimer = setTimeout(() => {
      setAnimeMood("happy");
    }, 330);
  });

  animeStage.addEventListener("pointercancel", () => {
    clearTimeout(holdTimer);
  });
}

if (window.emailjs && emailConfig.publicKey !== "YOUR_PUBLIC_KEY") {
  emailjs.init({
    publicKey: emailConfig.publicKey,
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    formStatus.textContent = "";
    formStatus.className = "form-status";

    if (
      emailConfig.serviceId === "YOUR_SERVICE_ID" ||
      emailConfig.templateId === "YOUR_TEMPLATE_ID" ||
      emailConfig.publicKey === "YOUR_PUBLIC_KEY"
    ) {
      formStatus.textContent = "EmailJS belum disetting. Isi serviceId, templateId, dan publicKey dulu.";
      formStatus.classList.add("error");
      return;
    }

    sendButton.disabled = true;
    sendButton.innerHTML = "Mengirim...";

    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        contactForm
      );

      formStatus.textContent = "Pesan berhasil dikirim ke email ALIZZ.";
      formStatus.classList.add("success");
      contactForm.reset();
    } catch (error) {
      formStatus.textContent = "Pesan gagal dikirim. Coba cek setting EmailJS.";
      formStatus.classList.add("error");
    } finally {
      sendButton.disabled = false;
      sendButton.innerHTML = "Kirim <span>→</span>";
    }
  });
}