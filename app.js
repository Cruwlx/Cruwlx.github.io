(() => {
  const cfg = window.BIO_CONFIG || {};
  const profile = cfg.profile || {};
  const theme = cfg.theme || {};
  const music = cfg.music || {};

  const ICONS = {
    telegram:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.6a1.1 1.1 0 0 0-1.5-.8L2.9 10.6c-.9.35-.88 1.65.03 1.96l4.47 1.52 1.72 5.44c.24.75 1.18.96 1.71.39l2.47-2.66 4.78 3.5c.68.5 1.65.13 1.83-.7l3.01-14.2a1.1 1.1 0 0 0-.02-1.25ZM8.6 13.7l9.24-5.73c.17-.1.35.12.21.26l-7.61 7.06-.3 3.16-1.54-4.75Z"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.32 4.37A19.8 19.8 0 0 0 15.43 2.8a13.7 13.7 0 0 0-.62 1.28 18.2 18.2 0 0 0-5.62 0A12.6 12.6 0 0 0 8.56 2.8 19.7 19.7 0 0 0 3.67 4.38C.53 9.07-.32 13.64.1 18.14a19.9 19.9 0 0 0 6.02 3.04 14.5 14.5 0 0 0 1.29-2.09 12.9 12.9 0 0 1-2.03-.98c.17-.12.34-.25.5-.39a14.1 14.1 0 0 0 12.24 0c.17.14.33.27.5.39-.65.38-1.33.7-2.03.98.37.73.8 1.43 1.29 2.09a19.9 19.9 0 0 0 6.02-3.04c.5-5.22-.84-9.75-3.58-13.77ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.95-2.42 2.16-2.42 1.21 0 2.18 1.09 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Zm7.96 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.95-2.42 2.16-2.42 1.21 0 2.18 1.09 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    steam:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-9.95 9.04l5.35 2.21a2.84 2.84 0 0 1 1.6-.49l.25.01 2.4-3.48v-.05a3.78 3.78 0 1 1 3.78 3.78h-.09l-3.42 2.44v.12a2.84 2.84 0 0 1-5.62.58L2.5 14.57A10 10 0 1 0 12 2Zm-2.99 14.2a2.14 2.14 0 0 0 2.8-1.15 2.15 2.15 0 0 0-1.15-2.81 2.1 2.1 0 0 0-1.6-.01l1.29.53a1.57 1.57 0 0 1-1.2 2.9l-1.27-.52a2.14 2.14 0 0 0 1.13 1.06Zm6.42-9.48a2.52 2.52 0 1 0 0 5.04 2.52 2.52 0 0 0 0-5.04Zm0 4.2a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36Z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.53 3.58 12 3.58 12 3.58s-7.53 0-9.39.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.86.5 9.39.5 9.39.5s7.53 0 9.39-.5a3 3 0 0 0 2.11-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.23 3.6-6.23 3.6Z"/></svg>',
    spotify:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.42a.62.62 0 0 1-.86.2c-2.36-1.44-5.33-1.77-8.83-.97a.62.62 0 1 1-.28-1.21c3.83-.87 7.11-.5 9.77 1.12a.62.62 0 0 1 .2.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.02-1.17a.78.78 0 1 1-.45-1.5c3.65-1.1 8.19-.57 11.29 1.34a.78.78 0 0 1 .25 1.07Zm.1-2.83c-3.24-1.92-8.59-2.1-11.68-1.16a.94.94 0 1 1-.54-1.8c3.55-1.08 9.45-.87 13.18 1.34a.94.94 0 0 1-.96 1.62Z"/></svg>',
    vk:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.78 16.5h1.18s.36-.04.54-.24c.17-.18.16-.52.16-.52s-.02-1.58.71-1.81c.72-.23 1.65 1.52 2.63 2.19.74.51 1.31.4 1.31.4l2.63-.04s1.38-.09.72-1.17c-.05-.09-.38-.8-1.95-2.26-1.65-1.53-1.43-1.28.56-3.93 1.21-1.62 1.7-2.6 1.54-3.02-.14-.4-1.04-.29-1.04-.29l-2.96.02s-.22-.03-.38.07c-.16.1-.26.32-.26.32s-.47 1.25-1.1 2.31c-1.32 2.25-1.85 2.37-2.06 2.23-.5-.32-.37-1.3-.37-1.99 0-2.16.33-3.06-.64-3.29-.32-.08-.56-.13-1.38-.14-1.05-.01-1.94.01-2.44.26-.33.16-.59.53-.43.55.19.03.63.12.86.44.3.41.29 1.33.29 1.33s.17 2.55-.4 2.87c-.39.22-.93-.23-2.09-2.27-.59-1.04-1.04-2.19-1.04-2.19s-.09-.21-.24-.32c-.18-.14-.44-.18-.44-.18l-2.81.02s-.42.01-.58.19c-.14.16-.01.5-.01.5s2.2 5.15 4.7 7.75c2.28 2.38 4.88 2.22 4.88 2.22Z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.88-2.88c.26 0 .51.04.75.1V9.36a6.33 6.33 0 0 0-.75-.04A6.34 6.34 0 1 0 15.83 15.7V8.76a8.26 8.26 0 0 0 4.83 1.55V6.87a4.9 4.9 0 0 1-1.07-.18Z"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19"/><path d="M12 2.5a14.5 14.5 0 0 0 0 19"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  // Заголовок и анимация вкладки
  const baseTitle = cfg.pageTitle || profile.nickname || "Crudel";
  document.title = baseTitle;

  if (cfg.animateTitle && baseTitle.length > 1) {
    let idx = 1;
    let deleting = false;

    const tickTitle = () => {
      document.title = baseTitle.slice(0, idx);
      if (!deleting) {
        if (idx >= baseTitle.length) {
          deleting = true;
          setTimeout(tickTitle, 1800);
          return;
        }
        idx += 1;
        setTimeout(tickTitle, 380);
      } else {
        if (idx <= 1) {
          deleting = false;
          setTimeout(tickTitle, 650);
          return;
        }
        idx -= 1;
        setTimeout(tickTitle, 280);
      }
    };

    tickTitle();
  }

  // Профиль
  const stack = document.getElementById("card-stack");
  const card = document.getElementById("bio-card");
  const bannerWrap = document.getElementById("card-banner");
  const bannerImg = document.getElementById("banner-img");
  const avatarEl = document.getElementById("avatar-img");
  const nicknameEl = document.getElementById("nickname");
  const descriptionEl = document.getElementById("description");
  const linksEl = document.getElementById("links-grid");

  if (profile.banner && bannerImg && bannerWrap) {
    bannerImg.src = profile.banner;
  } else if (card && bannerWrap) {
    bannerWrap.style.display = "none";
    card.classList.add("no-banner");
  }

  if (avatarEl && profile.avatar) {
    avatarEl.src = profile.avatar;
    avatarEl.alt = `Аватар ${profile.nickname || "профиля"}`;
  }
  if (nicknameEl) nicknameEl.textContent = profile.nickname || "Crudel";

  // Описание: побуквенная анимация снизу вверх (стирание начинается с правой буквы, без мигания)
  if (descriptionEl) {
    const descText = profile.description || "";
    descriptionEl.setAttribute("aria-label", descText);
    descriptionEl.innerHTML = "";
    [...descText].forEach((ch) => {
      const span = document.createElement("span");
      span.className = "desc-char";
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.setAttribute("aria-hidden", "true");
      descriptionEl.appendChild(span);
    });
  }

  let descLoopTimer = null;
  function startDescriptionAnimation() {
    if (!descriptionEl) return;
    const chars = [...descriptionEl.querySelectorAll(".desc-char")];
    if (chars.length === 0) return;

    const inStagger = 95;
    const inDuration = 850;
    const holdMs = 3400;
    const outStagger = 85;
    const outDuration = 620;

    const runCycle = () => {
      // Появление слева направо (стартует из пустого состояния)
      chars.forEach((el, i) => {
        el.classList.remove("is-out", "is-in");
        el.style.animationDelay = `${i * inStagger}ms`;
      });
      void descriptionEl.offsetWidth;
      chars.forEach((el) => el.classList.add("is-in"));

      const inDone = (chars.length - 1) * inStagger + inDuration;
      const outDone = (chars.length - 1) * outStagger + outDuration;

      descLoopTimer = setTimeout(() => {
        // Стирание справа налево (с самой правой буквы), без исчезновения и повторного появления
        const last = chars.length - 1;
        chars.forEach((el, i) => {
          el.classList.remove("is-in");
          el.style.animationDelay = `${(last - i) * outStagger}ms`;
          el.classList.add("is-out");
        });

        descLoopTimer = setTimeout(runCycle, outDone + 480);
      }, inDone + holdMs);
    };

    clearTimeout(descLoopTimer);
    runCycle();
  }

  // Уведомление
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Скопировано: ${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`Скопировано: ${text}`);
    }
  }

  // 4 кнопки-ссылки
  if (linksEl && Array.isArray(cfg.links)) {
    linksEl.innerHTML = "";
    cfg.links.slice(0, 4).forEach((item) => {
      const isCopy = Boolean(item.copyValue);
      const el = document.createElement(isCopy ? "button" : "a");
      el.className = "link-btn";
      el.innerHTML = ICONS[item.icon] || ICONS.link;

      const label = document.createElement("span");
      label.textContent = item.name || "Link";
      el.appendChild(label);

      if (isCopy) {
        el.type = "button";
        el.addEventListener("click", () => copyText(item.copyValue));
      } else {
        el.href = item.url || "#";
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
      linksEl.appendChild(el);
    });
  }

  // Компактный музыкальный плеер (без паузы и перемотки)
  const audioEl = document.getElementById("audio-el");
  const playerEl = document.getElementById("music-player");
  const playerBanner = document.getElementById("player-banner");
  const playerCoverImg = document.getElementById("player-cover-img");
  const playerTitle = document.getElementById("player-title");
  const playerArtist = document.getElementById("player-artist");
  const playerProgressFill = document.getElementById("player-progress-fill");
  const btnMute = document.getElementById("btn-mute");
  const iconVol = document.getElementById("icon-vol");
  const iconMute = document.getElementById("icon-mute");
  const playerVolume = document.getElementById("player-volume");

  const musicReady = Boolean(music.enabled && music.src && audioEl && playerEl);
  let lastVolume = clamp(Number(music.volume ?? 0.35), 0, 1);

  function syncVolumeUI() {
    if (!audioEl || !playerVolume || !iconVol || !iconMute) return;
    const vol = audioEl.muted ? 0 : audioEl.volume;
    playerVolume.value = String(vol);
    playerVolume.style.setProperty("--fill", `${(vol * 100).toFixed(1)}%`);
    const isMuted = vol <= 0.001;
    iconVol.hidden = isMuted;
    iconMute.hidden = !isMuted;
  }

  function syncProgressUI() {
    if (!audioEl || !playerProgressFill) return;
    const cur = audioEl.currentTime || 0;
    const dur = Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    playerProgressFill.style.width = `${pct.toFixed(2)}%`;
  }

  if (musicReady) {
    playerEl.hidden = false;
    audioEl.src = music.src;
    audioEl.volume = lastVolume;

    if (playerTitle) playerTitle.textContent = music.title || "Track";
    if (playerArtist) {
      playerArtist.textContent = music.artist || "";
      playerArtist.hidden = !music.artist;
    }
    if (music.cover && playerCoverImg) {
      playerCoverImg.src = music.cover;
    } else if (playerBanner) {
      playerBanner.style.display = "none";
    }

    syncVolumeUI();
    syncProgressUI();

    btnMute?.addEventListener("click", () => {
      if (audioEl.muted || audioEl.volume <= 0.001) {
        audioEl.muted = false;
        audioEl.volume = lastVolume > 0.01 ? lastVolume : 0.35;
      } else {
        lastVolume = audioEl.volume;
        audioEl.muted = true;
      }
      syncVolumeUI();
    });

    playerVolume?.addEventListener("input", () => {
      const val = clamp(Number(playerVolume.value), 0, 1);
      audioEl.volume = val;
      audioEl.muted = val <= 0.001;
      if (val > 0.01) lastVolume = val;
      syncVolumeUI();
    });

    audioEl.addEventListener("timeupdate", syncProgressUI);
    audioEl.addEventListener("loadedmetadata", syncProgressUI);
  }

  // Состояние плавного появления и 3D-наклона всего стека
  const maxAngle = Number(theme.tiltMaxAngle) || 22;
  const perspective = Number(theme.tiltPerspective) || 700;
  let isRevealed = false;
  let targetRx = 0;
  let targetRy = 0;
  let currentRx = 0;
  let currentRy = 0;
  let entryScale = 0.9;
  let targetScale = 0.9;
  let entryOffsetY = 28;
  let targetOffsetY = 28;

  function revealBio() {
    if (isRevealed) return;
    isRevealed = true;
    targetScale = 1;
    targetOffsetY = 0;
    stack?.classList.add("is-visible");
    setTimeout(startDescriptionAnimation, 180);
  }

  // Входная страница "Click To Enter"
  const entryScreen = document.getElementById("entry-screen");
  const entryText = document.getElementById("entry-text");
  if (cfg.entry?.enabled !== false && entryScreen) {
    if (cfg.entry?.text && entryText) entryText.textContent = cfg.entry.text;
    entryScreen.classList.remove("is-hidden");

    const enter = () => {
      if (entryScreen.classList.contains("is-hidden")) return;
      entryScreen.classList.add("is-hidden");
      setTimeout(revealBio, 140);
      if (musicReady) {
        audioEl.play().catch(() => {});
      }
      window.removeEventListener("keydown", onKey);
    };

    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") enter();
    };

    entryScreen.addEventListener("click", enter);
    window.addEventListener("keydown", onKey);
  } else {
    entryScreen?.classList.add("is-hidden");
    requestAnimationFrame(() => requestAnimationFrame(revealBio));
  }

  function updateTilt(clientX, clientY) {
    if (!stack || !isRevealed) return;
    const rect = stack.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const rangeX = Math.max(rect.width * 0.72, 260);
    const rangeY = Math.max(rect.height * 0.65, 260);

    const nx = clamp((clientX - cx) / rangeX, -1, 1);
    const ny = clamp((clientY - cy) / rangeY, -1, 1);

    targetRy = nx * maxAngle;
    targetRx = -ny * maxAngle;
  }

  function resetTilt() {
    targetRx = 0;
    targetRy = 0;
  }

  document.addEventListener("pointermove", (e) => updateTilt(e.clientX, e.clientY));
  document.addEventListener("pointerleave", resetTilt);
  window.addEventListener("blur", resetTilt);
  window.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 0) updateTilt(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );
  window.addEventListener("touchend", resetTilt, { passive: true });

  function animateTilt() {
    if (stack) {
      currentRx += (targetRx - currentRx) * 0.14;
      currentRy += (targetRy - currentRy) * 0.14;
      entryScale += (targetScale - entryScale) * 0.085;
      entryOffsetY += (targetOffsetY - entryOffsetY) * 0.085;

      stack.style.transform = `perspective(${perspective}px) translateY(${entryOffsetY.toFixed(2)}px) scale(${entryScale.toFixed(4)}) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
    }
    requestAnimationFrame(animateTilt);
  }
  animateTilt();

  // Лёгкие минималистичные частицы на фоне
  const bgCanvas = document.getElementById("bg-canvas");
  if (bgCanvas && theme.particles !== false) {
    const ctx = bgCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function resizeBg() {
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
      const count = Math.min(46, Math.max(18, Math.floor((width * height) / 34000)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: 0.18 + Math.random() * 0.34,
        size: 0.8 + Math.random() * 1.6,
        alpha: 0.12 + Math.random() * 0.28,
      }));
    }

    function drawBg() {
      ctx.clearRect(0, 0, width, height);
      for (const p of flakes) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y > height + 8) {
          p.y = -8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(drawBg);
    }

    resizeBg();
    window.addEventListener("resize", resizeBg);
    drawBg();
  }
})();
