// Ganti URL ini dengan URL Web App Google Apps Script setelah deployment.
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzV1yp4-CwwnR2TMTJIWW8pen3ajseEjdXlljpLpYOWF3K0pKnIKdH5vhQopjTkzDxJfA/exec";

const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("to");
  if (name) document.getElementById("guestName").textContent = name.replace(/[<>]/g, "").slice(0, 80);
}

function isMusicPlaying() {
  return !music.paused && !music.ended && music.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
}

function syncMusicToggle() {
  const isPlaying = isMusicPlaying();
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Jeda musik" : "Putar musik");
}

const MUSIC_START_TIME = 20;
let musicStarted = false;

function seekToMusicStart() {
  const applySeek = () => {
    if (Number.isFinite(music.duration) && music.duration > MUSIC_START_TIME) {
      music.currentTime = MUSIC_START_TIME;
    }
  };
  if (music.readyState >= HTMLMediaElement.HAVE_METADATA) {
    applySeek();
  } else {
    music.addEventListener("loadedmetadata", applySeek, { once: true });
  }
}

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Fall back to execCommand for restricted webviews / file://.
    }
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.cssText = "position:fixed;left:-9999px;opacity:0";
  document.body.append(helper);
  helper.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } finally {
    helper.remove();
  }
  return ok;
}

async function playMusic() {
  // Some browsers ignore seeking before the first user-initiated play.
  if (!musicStarted && music.currentTime < MUSIC_START_TIME) {
    seekToMusicStart();
  }
  try {
    await music.play();
    musicStarted = true;
    if (music.currentTime < MUSIC_START_TIME) seekToMusicStart();
  } catch (error) {
    if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
      console.error("Musik undangan tidak dapat diputar.", error);
    }
  }
  syncMusicToggle();
}

function requestInvitationMusic() {
  if (!isMusicPlaying()) return playMusic();
}

music.addEventListener("ended", () => {
  seekToMusicStart();
  playMusic();
});
music.addEventListener("playing", syncMusicToggle);
music.addEventListener("pause", syncMusicToggle);
music.addEventListener("waiting", syncMusicToggle);
music.addEventListener("error", () => {
  syncMusicToggle();
  if (music.error) console.error("Musik undangan tidak dapat dimuat.", music.error);
});

seekToMusicStart();
requestInvitationMusic();

// Unlock audio on the first tap, click, or keypress anywhere on the opening screen.
const unlockMusicOnGesture = (event) => {
  if (musicToggle.contains(event.target)) return;
  document.removeEventListener("pointerdown", unlockMusicOnGesture);
  document.removeEventListener("keydown", unlockMusicOnGesture);
  if (!isMusicPlaying()) requestInvitationMusic();
};
document.addEventListener("pointerdown", unlockMusicOnGesture);
document.addEventListener("keydown", unlockMusicOnGesture);

const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ambientPetals = document.getElementById("ambientPetals");
if (ambientPetals && !prefersReducedMotion) {
  for (let i = 0; i < 12; i++) {
    const petal = document.createElement("span");
    petal.className = i % 3 === 0 ? "ambient-sparkle" : "ambient-petal";
    petal.style.left = `${(i * 8.3 + (i % 2) * 3.5) % 100}%`;
    petal.style.animationDuration = `${11 + (i % 5) * 2.4}s`;
    petal.style.animationDelay = `${-(i * 1.7)}s`;
    petal.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10)}px`);
    ambientPetals.append(petal);
  }
}

function spawnOpenBurst() {
  if (prefersReducedMotion) return;
  const burst = document.createElement("div");
  burst.className = "open-burst";
  burst.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 36; i++) {
    const p = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
    const distance = 110 + Math.random() * 210;
    p.className = i % 2 === 0 ? "burst-petal" : "burst-sparkle";
    p.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    p.style.setProperty("--ty", `${Math.sin(angle) * distance - 40}px`);
    p.style.setProperty("--rot", `${(Math.random() - 0.5) * 540}deg`);
    p.style.animationDelay = `${Math.random() * 0.12}s`;
    p.style.animationDuration = `${1.05 + Math.random() * 0.55}s`;
    burst.append(p);
  }
  document.body.append(burst);
  window.setTimeout(() => burst.remove(), 1750);
}

document.getElementById("openInvitation").addEventListener("click", async () => {
  spawnOpenBurst();
  opening.classList.add("fade-out");
  setTimeout(() => {
    opening.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo(0, 0);
    mainContent.querySelector(".skip-link").focus({ preventScroll: true });
  }, 650);
  await requestInvitationMusic();
});

musicToggle.addEventListener("click", async () => {
  if (isMusicPlaying()) {
    music.pause();
  } else {
    await playMusic();
  }
});


// Reveal animation saat bagian halaman mulai terlihat.
const revealTargets = document.querySelectorAll(
  ".section, .event-card, .person, .gift-card, .timeline article, .footer"
);
if (typeof IntersectionObserver === "function") {
  revealTargets.forEach((element) => element.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Countdown menuju waktu akad, 19 Maret 2027 pukul 10.00 WIB (UTC+7).
const weddingDate = new Date("2027-03-19T10:00:00+07:00").getTime();
function updateCountdown() {
  let distance = weddingDate - Date.now();
  if (distance < 0) distance = 0;
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

function showStatus(message, isError = false) {
  const status = document.getElementById("formStatus");
  status.textContent = message;
  status.style.color = isError ? "#ffb6a8" : "#d8c18f";
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
  if (typeof AbortController !== "function") return fetch(url, options);

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

const rsvpForm = document.getElementById("rsvpForm");
const rsvpPicker = document.getElementById("rsvpPicker");
const rsvpPickerTitle = document.getElementById("rsvpPickerTitle");
const rsvpPickerOptions = document.getElementById("rsvpPickerOptions");
const guestbookDialog = document.getElementById("guestbookDialog");
const guestbookMessages = document.getElementById("guestMessages");
const guestbookSummary = document.getElementById("guestbookSummary");
const guestbookCount = document.getElementById("guestbookCount");
const openGuestbookButton = document.getElementById("openGuestbook");
const pickerControls = new Map();
let activePickerTrigger = null;

if (rsvpPicker && typeof rsvpPicker.showModal === "function") {
  rsvpForm.classList.add("mobile-picker-ready");

  rsvpForm.querySelectorAll(".form-select-field").forEach((field) => {
    const select = field.querySelector("select");
    const label = field.querySelector("label");
    const trigger = field.querySelector(".mobile-picker-trigger");
    const value = trigger.querySelector(".mobile-picker-value");
    const labelText = label.textContent.trim();

    const updateTrigger = () => {
      const selectedOption = select.options[select.selectedIndex];
      value.textContent = selectedOption.value
        ? selectedOption.textContent.trim()
        : "Pilih konfirmasi";
      trigger.setAttribute("aria-label", `${labelText}: ${value.textContent}`);
    };

    select.addEventListener("change", updateTrigger);
    pickerControls.set(select, trigger);
    updateTrigger();

    trigger.addEventListener("click", () => {
      activePickerTrigger = trigger;
      rsvpPicker.classList.toggle("rsvp-picker--attendance", select.name === "attendance");
      rsvpPicker.classList.toggle("rsvp-picker--guests", select.name === "guests");
      rsvpPickerTitle.textContent = `Pilih ${labelText.toLowerCase()}`;
      rsvpPickerOptions.replaceChildren();

      [...select.options].filter((option) => option.value).forEach((option) => {
        const optionButton = document.createElement("button");
        optionButton.type = "button";
        optionButton.className = "rsvp-picker-option";
        optionButton.textContent = option.textContent.trim();
        optionButton.setAttribute("aria-pressed", String(option.selected));
        optionButton.addEventListener("click", () => {
          select.value = option.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
          rsvpPicker.close();
        });
        rsvpPickerOptions.append(optionButton);
      });

      trigger.setAttribute("aria-expanded", "true");
      rsvpPicker.showModal();
      const selectedOption = rsvpPickerOptions.querySelector('[aria-pressed="true"]');
      (selectedOption || rsvpPickerOptions.querySelector("button")).focus();
    });
  });

  rsvpPicker.querySelector("[data-rsvp-picker-close]").addEventListener("click", () => {
    rsvpPicker.close();
  });

  rsvpPicker.addEventListener("click", (event) => {
    if (event.target === rsvpPicker) rsvpPicker.close();
  });

  rsvpPicker.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      rsvpPicker.close();
    }
  });

  rsvpPicker.addEventListener("close", () => {
    if (!activePickerTrigger) return;
    activePickerTrigger.setAttribute("aria-expanded", "false");
    activePickerTrigger.focus();
    activePickerTrigger = null;
  });

  rsvpForm.addEventListener("reset", () => {
    window.setTimeout(() => {
      pickerControls.forEach((trigger, select) => {
        const selectedOption = select.options[select.selectedIndex];
        const value = trigger.querySelector(".mobile-picker-value");
        value.textContent = selectedOption.value
          ? selectedOption.textContent.trim()
          : "Pilih konfirmasi";
        const labelText = select.labels && select.labels[0] ? select.labels[0].textContent.trim() : select.name;
        trigger.setAttribute("aria-label", `${labelText}: ${value.textContent}`);
      });
    }, 0);
  });
}

rsvpForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const attendance = form.elements.namedItem("attendance");
  if (!attendance.value) {
    showStatus("Pilih konfirmasi kehadiran terlebih dahulu.", true);
    const attendanceTrigger = pickerControls.get(attendance);
    (attendanceTrigger || attendance).focus();
    return;
  }

  const submit = form.querySelector('button[type="submit"]');
  const data = Object.fromEntries(new FormData(form).entries());
  data.action = "submit";
  submit.disabled = true;
  showStatus("Mengirim ucapan...");
  try {
    if (SCRIPT_URL.startsWith("PASTE_")) throw new Error("URL Google Apps Script belum dipasang.");
    const response = await fetchWithTimeout(SCRIPT_URL, {
      method: "POST",
      body: new URLSearchParams(data)
    });
    if (!response.ok) throw new Error("Server RSVP sedang bermasalah. Silakan coba lagi.");
    const result = await response.json();
    if (!result.success) throw new Error(result.message || "Pengiriman gagal.");
    showStatus("Terima kasih! Konfirmasi dan ucapan berhasil dikirim.");
    form.reset();
    loadMessages();
  } catch (error) {
    const message = error.name === "AbortError"
      ? "Waktu tunggu habis. Periksa buku tamu sebelum mencoba mengirim ulang."
      : error.message || "Terjadi kesalahan. Coba lagi.";
    showStatus(message, true);
  } finally {
    submit.disabled = false;
  }
});

async function loadMessages() {
  if (SCRIPT_URL.startsWith("PASTE_")) {
    guestbookSummary.textContent = "Buku tamu belum diaktifkan.";
    guestbookCount.textContent = "Jumlah komentar belum tersedia.";
    guestbookMessages.replaceChildren();
    const setupState = document.createElement("p");
    setupState.className = "muted";
    setupState.textContent = "Buku tamu belum dapat dimuat.";
    guestbookMessages.append(setupState);
    return;
  }
  try {
    const response = await fetchWithTimeout(`${SCRIPT_URL}?action=list`);
    if (!response.ok) throw new Error(`Server buku tamu merespons ${response.status}.`);
    const result = await response.json();
    if (!result.success || !Array.isArray(result.messages)) {
      throw new Error("Respons buku tamu tidak valid.");
    }
    guestbookMessages.replaceChildren();
    guestbookCount.textContent = result.messages.length >= 100
      ? "100 komentar terbaru"
      : `${result.messages.length} komentar`;
    if (result.messages.length === 0) {
      guestbookSummary.textContent = "Belum ada ucapan. Jadilah yang pertama mengirim doa.";
      const emptyState = document.createElement("p");
      emptyState.className = "muted";
      emptyState.textContent = "Belum ada ucapan. Jadilah yang pertama mengirim doa.";
      guestbookMessages.append(emptyState);
      return;
    }
    guestbookSummary.textContent = result.messages.length >= 100
      ? "Menampilkan maksimal 100 ucapan terbaru."
      : "Ucapan dan doa yang dibagikan para tamu.";
    result.messages.slice().reverse().forEach(item => {
      const article = document.createElement("article");
      article.className = "guest-message";
      const name = document.createElement("strong");
      name.textContent = item.name || "Tamu";
      const attendance = document.createElement("small");
      attendance.textContent = ` · ${item.attendance || ""}`;
      const message = document.createElement("p");
      message.textContent = item.message || "";
      article.append(name, attendance, message);
      guestbookMessages.append(article);
    });
  } catch (error) {
    console.warn("Ucapan belum dapat dimuat:", error);
    guestbookSummary.textContent = "Ucapan belum dapat dimuat. Periksa koneksi.";
    guestbookCount.textContent = "Jumlah komentar tidak tersedia.";
    const errorState = document.createElement("p");
    errorState.className = "muted";
    errorState.textContent = error.name === "AbortError"
      ? "Waktu tunggu habis saat memuat ucapan. Muat ulang halaman untuk mencoba lagi."
      : "Ucapan belum dapat dimuat. Periksa koneksi lalu muat ulang halaman.";
    guestbookMessages.replaceChildren(errorState);
  }
}

function closeGuestbook() {
  if (typeof guestbookDialog.close === "function" && guestbookDialog.open) {
    guestbookDialog.close();
    return;
  }
  guestbookDialog.removeAttribute("open");
  openGuestbookButton.setAttribute("aria-expanded", "false");
  openGuestbookButton.focus();
}

openGuestbookButton.addEventListener("click", () => {
  if (typeof guestbookDialog.showModal === "function") {
    guestbookDialog.showModal();
  } else {
    guestbookDialog.setAttribute("open", "");
  }
  openGuestbookButton.setAttribute("aria-expanded", "true");
  guestbookMessages.scrollTop = 0;
  guestbookMessages.focus();
});

document.getElementById("closeGuestbook").addEventListener("click", closeGuestbook);
guestbookDialog.addEventListener("click", (event) => {
  if (event.target === guestbookDialog) closeGuestbook();
});
guestbookDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeGuestbook();
  }
});
guestbookDialog.addEventListener("close", () => {
  openGuestbookButton.setAttribute("aria-expanded", "false");
  openGuestbookButton.focus();
});

document.querySelectorAll(".copy-account").forEach(button => {
  button.addEventListener("click", async () => {
    const accountEl = document.getElementById(button.dataset.accountId);
    if (!accountEl) return;
    const copied = await copyText(accountEl.textContent.trim());
    button.textContent = copied ? "Berhasil disalin" : "Gagal menyalin";
  });
});

getGuestName();
loadMessages();

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 100;
  if (scrollProgress) scrollProgress.style.width = `${Math.min(100, progress)}%`;
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const shareInvitation = document.getElementById("shareInvitation");
const shareStatus = document.getElementById("shareStatus");
shareInvitation.addEventListener("click", async () => {
  if (window.location.protocol === "file:") {
    shareStatus.textContent = "Unggah undangan ke hosting terlebih dahulu agar tautannya dapat dibagikan.";
    return;
  }
  const shareData = {
    title: "The Wedding of Tasia & Arlen",
    text: "Dengan penuh kebahagiaan, kami mengundang Anda ke pernikahan Tasia & Arlen.",
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      const copied = await copyText(shareData.url);
      shareStatus.textContent = copied
        ? "Tautan undangan berhasil disalin."
        : "Tautan tidak dapat dibagikan. Coba salin alamat halaman.";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      shareStatus.textContent = "Tautan tidak dapat dibagikan. Coba salin alamat halaman.";
    }
  }
});

const navLinks = [...document.querySelectorAll(".nav-links a")];
const observedSections = [...document.querySelectorAll("main section[id]")];
if (typeof IntersectionObserver === "function") {
  const navObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-25% 0px -65%", threshold: [0.01, 0.2, 0.5] });
  observedSections.forEach(section => navObserver.observe(section));
}

const copyAddress = document.getElementById("copyAddress");
if (copyAddress) {
  copyAddress.addEventListener("click", async () => {
    const locationLink = "https://maps.app.goo.gl/uu6RKF1B4vPg8Bya6?g_st=aw";
    const copied = await copyText(locationLink);
    copyAddress.textContent = copied ? "Link lokasi berhasil disalin" : "Gagal menyalin link lokasi";
  });
}
