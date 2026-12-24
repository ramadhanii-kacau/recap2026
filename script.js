"use strict";

const memoriesData = {
  // Header
  identity: "WyLQiss",
  profilePhoto: "assets/images/pertama_x.jpeg",

  // Background music (starts when the Start button is pressed)
  music: {
    src: "assets/music/dahlia_pendek.mpeg",
    volume: 0.6
  },

  // Opening screen
  opening: {
    eyebrow: "Wylqiss Memories · 2026",
    title: "Love Loading",
    startLabel: "Open Our Memories",
    hint: "best with the sound on"
  },

  // 01 — A little question
  quiz: {
    eyebrow: "A Little Question",
    question: "Berapa kali u bilang kangen ke i pas 2026?",
    options: [156, 347, 938, 455],
    correctAnswer: 347,
    correctMessage: "benar! u memang paling ngerti i.",
    wrongMessage: "yahhh, salahh... jawabannya yang hijau itu."
  },

  // 02 — How it all started
  beginning: {
    eyebrow: "Chapter One",
    heading: "Our <em>First Photo</em>",
    day: "29",                       // EDIT: the day, e.g. "14"
    month: "November",                  // EDIT: the month, e.g. "February"
    year: "2026",                    // EDIT: the year
    story: '"One little moment captured, a memory to last forever."',
    photo: "assets/images/pertama_x.jpeg" // optional: set to "" to hide the photo
  },

  // 03 — Wylqiss moments (add or remove photos freely)
  moments: {
    eyebrow: "Wylqiss Moments",
    heading: "Pieces of <em>Us</em>",
    photos: [
      { src: "assets/images/fb1.jpeg", date: " ", month: " ", caption: "A little piece of happiness captured in one frame." },
      { src: "assets/images/pertama_x.jpeg", date: " ", month: " ", caption: "Not just a photograph, but a moment I never want to forget." },
      { src: "assets/images/fb3.jpeg", date: " ", month: " ", caption: "Let this picture remind us of how beautiful this day was." },
      { src: "assets/images/fb4.jpeg", date: " ", month: " ", caption: "The most priceless moment." }
    ]
  },

  // 04 — Little things about us (EDIT every number: these are samples)
  statistics: {
    eyebrow: "In Numbers",
    heading: "Little Things <em>About Us</em>",
    kangenCount: 347,
    kangenLabel: "kali u bilang kangen",
    photoCount: 2,
    photoLabel: "photos together",
    memoryCount: 12,
    memoryLabel: "moments to remember",
    monthsTogether: 12,
    monthsLabel: "months together",
    memorableDateLabel: "Our most memorable date",
    memorableDate: "13 December 2026"
  },

  // 05 — Our 2026 timeline (photo is optional)
  timeline: {
    eyebrow: "January — December",
    heading: "Our 2026 <em>Timeline</em>",
    items: [
      { month: "January", date: " ", description: "Pas awal-awal panggilan 'adeee'.", photo: "" },
      { month: "February", date: " ", description: "Rambut ergibi yang sempat bikin i shock tp malah suka.", photo: "" },
      { month: "March", date: " ", description: "Jadi pas ini lagi bulan ramadhan pertengahan ya guys jadi kami sangat sibug.", photo: "" },
      { month: "April", date: " ", description: "Pada bulan ini si bilqis rajin banget absen ciput (gegara w suruh).", photo: "" },
      { month: "May", date: " ", description: "Pertama kali kita call pas masih rada grogi ngomongnya.", photo: "" },
      { month: "June", date: " ", description: "Pas udah rada sering call dan ngomongnya udah lumayan lancar.", photo: "" },
      { month: "July", date: " ", description: "Moment ulang tahun bilqis.", photo: "" },
      { month: "August", date: " ", description: "Pada bulan ini kita pertama kali break.", photo: "" },
      { month: "September", date: " ", description: "Moment ulang tahun wildan.", photo: "" },
      { month: "October", date: " ", description: "Moment dimana kita sama sama takut kehilangan.", photo: "" },
      { month: "November", date: " ", description: "Dan di bulan ini kita break kedua kalinya.", photo: "" },
      { month: "December", date: " ", description: "Pada bulan ini kita olahraga bareng pada pagi hari.", photo: "" }
    ]
  },

  // 06 — Things I want to tell you
  letter: {
    eyebrow: "A Letter",
    heading: "Things I Want To <em>Tell You</em>",
    hint: "tap the envelope",
    greeting: "For you,",
    body: "Happy New Yearr sayannkkk.\n\nTerimaa kasii sudah menjadi bagian dari cerita indah di tahun ini. semoga di tahun yang baru, kita bisa menciptakan lebih banyak kenangan, saling memahami, dan terus tumbuh bersama. semogaa semua hal baik selalu menyertai u dan semua impian u bisa tercapai.",
    signature: "—— wildan"
  },

  // 07 — Our favorite photo
  favorite: {
    eyebrow: "Our Favorite Photo",
    src: "assets/images/fb2.jpeg",
    date: "13 December 2026",
    caption: "Not just a picture, but a piece of our story.", 
    message: "One little moment, another beautiful memory for us to keep."
  },

  // 08 — Welcome 2027
  newYear: {
    eyebrow: "Welcome",
    heading: "Happy New Year",
    year: "2027",
    message: "Another year has passed, and these memories will always have a special place in my heart.",
    photo: "assets/images/fb3.jpeg",
    replayLabel: "Replay Our Memories",
    resetQuizOnReplay: true
  }
};

/* ==========================================================================
   APPLICATION LOGIC — no personal content below this line.
   ========================================================================== */

(function () {
  const data = memoriesData;
  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    current: 0,
    quizAnswered: false,
    statsCounted: false,
    letterOpened: false,
    photoIndex: 0,
    typeTimer: null,
    letterTimer: null
  };

  const slides = $$(".slide");
  const audio = $("#bgm");
  const nextBtn = $("#nextBtn");
  const prevBtn = $("#prevBtn");

  /* ---------- Small helpers ---------- */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function setText(selector, text) {
    $(selector).textContent = text === undefined || text === null ? "" : String(text);
  }

  // Headings may use <em> for the italic accent word; everything else is plain text.
  function setHeading(selector, html) {
    const target = $(selector);
    target.textContent = "";
    String(html).split(/(<em>.*?<\/em>)/).forEach((part) => {
      const match = part.match(/^<em>(.*)<\/em>$/);
      target.appendChild(match ? el("em", "", match[1]) : document.createTextNode(part));
    });
  }

  function setPhoto(img, src, alt) {
    const holder = img.closest("[data-photo]");
    img.alt = alt || "";
    img.addEventListener("error", () => holder && holder.classList.add("is-missing"), { once: true });
    if (src) img.src = src;
    else if (holder) holder.classList.add("is-missing");
  }

  function sprig(className) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    svg.setAttribute("class", "sprig " + className);
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#sprig");
    svg.appendChild(use);
    return svg;
  }

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  /* ---------- Render: fill every slide from memoriesData ---------- */

  function renderShell() {
    setText("#loaderEyebrow", data.opening.eyebrow);
    setText("#loaderTitle", data.opening.title);
    setText("#startBtn", data.opening.startLabel);
    setText("#loaderHint", data.opening.hint);
    setText("#identityName", data.identity);
    setPhoto($("#avatar"), data.profilePhoto, data.identity);
    audio.src = data.music.src;
    audio.volume = data.music.volume;

    const progress = $("#progress");
    slides.forEach(() => {
      const bar = el("span", "progress__bar");
      bar.appendChild(el("i"));
      progress.appendChild(bar);
    });
  }

  function renderQuiz() {
    const quiz = data.quiz;
    setText("#quizEyebrow", quiz.eyebrow);
    setText("#quizQuestion", quiz.question);
    const list = $("#quizOptions");
    list.textContent = "";
    quiz.options.forEach((option) => {
      const button = el("button", "quiz__option", option);
      button.type = "button";
      button.dataset.value = String(option);
      list.appendChild(button);
    });
    const feedback = $("#quizFeedback");
    feedback.textContent = "";
    feedback.classList.remove("is-shown");
    state.quizAnswered = false;
  }

  function renderBeginning() {
    const start = data.beginning;
    setText("#startEyebrow", start.eyebrow);
    setHeading("#startHeading", start.heading);
    setText("#startDay", start.day);
    setText("#startMonth", start.month);
    setText("#startYear", start.year);
    setText("#startStory", start.story);
    if (start.photo) setPhoto($("#startPhoto"), start.photo, "The beginning of our story");
    else $("#startPhotoWrap").hidden = true;
  }

  function renderMoments() {
    const moments = data.moments;
    setText("#momentsEyebrow", moments.eyebrow);
    setHeading("#momentsHeading", moments.heading);
    const deck = $("#deck");
    moments.photos.forEach((photo, index) => {
      const card = el("figure", "polaroid");
      const holder = el("span", "polaroid__img");
      const img = el("img");
      const text = el("figcaption", "polaroid__text");
      holder.setAttribute("data-photo", "");
      holder.appendChild(img);
      text.appendChild(el("span", "polaroid__date", photo.date + " · " + photo.month));
      text.appendChild(el("span", "polaroid__caption", photo.caption));
      if (index % 2 === 0) card.appendChild(el("span", "tape"));
      card.appendChild(holder);
      card.appendChild(sprig(index % 2 === 0 ? "sprig--br" : "sprig--tl"));
      card.appendChild(text);
      deck.appendChild(card);
      setPhoto(img, photo.src, photo.caption);
    });
    updateDeck();
  }

  function updateDeck() {
    const cards = $$(".polaroid");
    const total = cards.length;
    cards.forEach((card, index) => {
      const position = (index - state.photoIndex + total) % total;
      card.dataset.pos = String(position);
      card.setAttribute("aria-hidden", position === 0 ? "false" : "true");
    });
    setText("#deckCount", total ? pad(state.photoIndex + 1) + " / " + pad(total) : "");
  }

  function shiftDeck(step) {
    const total = data.moments.photos.length;
    if (total < 2) return;
    state.photoIndex = (state.photoIndex + step + total) % total;
    updateDeck();
  }

  function renderStats() {
    const stats = data.statistics;
    setText("#statsEyebrow", stats.eyebrow);
    setHeading("#statsHeading", stats.heading);
    $("#statHeroNum").dataset.count = String(stats.kangenCount);
    setText("#statHeroLabel", stats.kangenLabel);
    const row = $("#statRow");
    [
      [stats.photoCount, stats.photoLabel],
      [stats.memoryCount, stats.memoryLabel],
      [stats.monthsTogether, stats.monthsLabel]
    ].forEach(([value, label]) => {
      const item = el("div", "stat");
      const number = el("span", "stat__num");
      number.dataset.count = String(value);
      item.appendChild(number);
      item.appendChild(el("span", "stat__label", label));
      row.appendChild(item);
    });
    setText("#statDateLabel", stats.memorableDateLabel);
    setText("#statDateValue", stats.memorableDate);
    resetStats();
  }

  function resetStats() {
    state.statsCounted = false;
    $$("[data-count]").forEach((node) => {
      node.textContent = "0";
    });
  }

  // Count from zero to the configured value — once per viewing of the story.
  function countStats() {
    if (state.statsCounted) return;
    state.statsCounted = true;
    $$("[data-count]").forEach((node) => {
      const target = Number(node.dataset.count);
      if (!Number.isFinite(target)) {
        node.textContent = node.dataset.count;
        return;
      }
      if (reduceMotion || target === 0) {
        node.textContent = String(target);
        return;
      }
      const duration = 1600;
      const startTime = performance.now() + 500;
      function tick(now) {
        if (!state.statsCounted) return;
        const progress = Math.min(Math.max((now - startTime) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function renderTimeline() {
    const timeline = data.timeline;
    setText("#timelineEyebrow", timeline.eyebrow);
    setHeading("#timelineHeading", timeline.heading);
    const list = $("#timelineList");
    timeline.items.forEach((entry, index) => {
      const item = el("li", "moment");
      const when = el("div", "moment__when");
      const body = el("div", "moment__body");
      item.style.setProperty("--i", String(index));
      when.appendChild(el("span", "moment__month", entry.month));
      if (entry.date) when.appendChild(el("span", "moment__date", entry.date));
      body.appendChild(el("p", "moment__text", entry.description));
      if (entry.photo) {
        const holder = el("span", "moment__photo");
        const img = el("img");
        holder.setAttribute("data-photo", "");
        holder.appendChild(img);
        body.appendChild(holder);
        item.classList.add("has-photo");
        setPhoto(img, entry.photo, entry.month);
      }
      item.appendChild(when);
      item.appendChild(body);
      list.appendChild(item);
    });
  }

  function renderLetter() {
    const letter = data.letter;
    setText("#letterEyebrow", letter.eyebrow);
    setHeading("#letterHeading", letter.heading);
    setText("#letterHint", letter.hint);
    setText("#envelopeLabel", "Open the letter");
    setText("#sheetGreeting", letter.greeting);
    setText("#sheetSign", letter.signature);
  }

  function openLetter() {
    if (state.letterOpened) return;
    state.letterOpened = true;
    $("#envelope").classList.add("is-open");
    $("#envelope").disabled = true;
    state.letterTimer = window.setTimeout(() => {
      $("#letterSlide").classList.add("is-reading");
      $("#sheet").setAttribute("aria-hidden", "false");
      typeLetter();
    }, reduceMotion ? 0 : 1900);
  }

  function typeLetter() {
    const body = $("#sheetBody");
    const sheet = $("#sheet");
    const text = data.letter.body;
    window.clearInterval(state.typeTimer);
    if (reduceMotion) {
      body.textContent = text;
      sheet.classList.add("is-done");
      return;
    }
    let count = 0;
    body.textContent = "";
    body.classList.add("is-typing");
    state.typeTimer = window.setInterval(() => {
      count += 1;
      body.textContent = text.slice(0, count);
      sheet.scrollTop = sheet.scrollHeight;
      if (count >= text.length) {
        window.clearInterval(state.typeTimer);
        body.classList.remove("is-typing");
        sheet.classList.add("is-done");
      }
    }, 38);
  }

  function resetLetter() {
    window.clearTimeout(state.letterTimer);
    window.clearInterval(state.typeTimer);
    state.letterOpened = false;
    $("#envelope").classList.remove("is-open");
    $("#envelope").disabled = false;
    $("#letterSlide").classList.remove("is-reading");
    $("#sheet").classList.remove("is-done");
    $("#sheet").setAttribute("aria-hidden", "true");
    $("#sheetBody").classList.remove("is-typing");
    $("#sheetBody").textContent = "";
  }

  function renderFavorite() {
    const favorite = data.favorite;
    setText("#favoriteEyebrow", favorite.eyebrow);
    setText("#favoriteHeading", favorite.eyebrow);
    setPhoto($("#favoritePhoto"), favorite.src, favorite.caption);
    setText("#favoriteDate", favorite.date);
    setText("#favoriteCaption", favorite.caption);
    setText("#favoriteMessage", favorite.message);
  }

  function renderNewYear() {
    const newYear = data.newYear;
    setText("#newyearEyebrow", newYear.eyebrow);
    setText("#newyearTitle", newYear.heading);
    setText("#newyearYear", newYear.year);
    setText("#newyearMessage", newYear.message);
    setText("#replayBtn", newYear.replayLabel);
    setPhoto($("#newyearPhoto"), newYear.photo, "Us");

    // A restrained celebration: a few petals, a little confetti, a few hearts.
    const layer = $("#celebration");
    const pieces = [
      ["petal", 9, 11, 16],
      ["confetti", 8, 8, 12],
      ["floater", 4, 9, 13]
    ];
    pieces.forEach(([type, amount, minDuration, maxDuration]) => {
      for (let index = 0; index < amount; index += 1) {
        const piece = el("i", type);
        const duration = minDuration + Math.random() * (maxDuration - minDuration);
        piece.style.setProperty("--x", (4 + Math.random() * 90).toFixed(1) + "%");
        piece.style.setProperty("--s", (0.7 + Math.random() * 0.6).toFixed(2));
        piece.style.setProperty("--dur", duration.toFixed(1) + "s");
        piece.style.setProperty("--delay", (Math.random() * duration).toFixed(1) + "s");
        piece.style.setProperty("--drift", (Math.random() * 6 - 3).toFixed(1) + "em");
        piece.style.setProperty("--spin", Math.round(Math.random() * 540 - 270) + "deg");
        if (type === "floater") {
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
          use.setAttribute("href", "#heart");
          svg.appendChild(use);
          piece.appendChild(svg);
        }
        layer.appendChild(piece);
      }
    });
  }

  /* ---------- Quiz ---------- */

  function answerQuiz(button) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    const correctValue = String(data.quiz.correctAnswer);
    const isCorrect = button.dataset.value === correctValue;
    $$(".quiz__option").forEach((option) => {
      option.disabled = true;
      if (option.dataset.value === correctValue) option.classList.add("is-correct");
    });
    if (!isCorrect) button.classList.add("is-wrong");
    const feedback = $("#quizFeedback");
    feedback.textContent = isCorrect ? data.quiz.correctMessage : data.quiz.wrongMessage;
    feedback.classList.add("is-shown");
    updateNav();
  }

  function nudgeQuiz() {
    const options = $("#quizOptions");
    options.classList.remove("is-nudged");
    void options.offsetWidth;
    options.classList.add("is-nudged");
  }

  /* ---------- Story navigation ---------- */

  function isQuizLocked() {
    return slides[state.current].dataset.slide === "quiz" && !state.quizAnswered;
  }

  function updateNav() {
    const isLast = state.current === slides.length - 1;
    prevBtn.classList.toggle("is-hidden", state.current === 0);
    nextBtn.classList.toggle("is-hidden", isLast || isQuizLocked());
    prevBtn.disabled = state.current === 0;
    nextBtn.disabled = isLast || isQuizLocked();
    setText("#slideCount", pad(state.current + 1) + " / " + pad(slides.length));
    $$(".progress__bar").forEach((bar, index) => {
      bar.classList.toggle("is-done", index < state.current);
      bar.classList.toggle("is-active", index === state.current);
    });
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length) return;
    state.current = index;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
      slide.classList.toggle("is-before", slideIndex < index);
      slide.setAttribute("aria-hidden", slideIndex === index ? "false" : "true");
    });
    updateNav();
    if (slides[index].dataset.slide === "stats") countStats();
  }

  function next() {
    if (isQuizLocked()) {
      nudgeQuiz();
      return;
    }
    goTo(state.current + 1);
  }

  function previous() {
    goTo(state.current - 1);
  }

  function replay() {
    if (data.newYear.resetQuizOnReplay) renderQuiz();
    resetStats();
    resetLetter();
    state.photoIndex = 0;
    updateDeck();
    $("#timelineList").scrollTop = 0;
    goTo(0);
  }

  /* ---------- Music ---------- */

  function updateMusic() {
    const playing = !audio.paused && !audio.muted;
    const button = $("#musicBtn");
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", playing ? "true" : "false");
    button.setAttribute("aria-label", playing ? "Mute music" : "Unmute music");
  }

  function playMusic() {
    const attempt = audio.play();
    if (attempt && attempt.catch) attempt.catch(updateMusic);
  }

  function toggleMusic() {
    if (audio.paused) {
      audio.muted = false;
      playMusic();
    } else {
      audio.muted = !audio.muted;
    }
    updateMusic();
  }

  /* ---------- Opening screen ---------- */

  function runLoader() {
    const sources = [data.profilePhoto, data.beginning.photo, data.favorite.src, data.newYear.photo]
      .concat(data.moments.photos.map((photo) => photo.src))
      .filter((src, index, all) => src && all.indexOf(src) === index);
    let loaded = 0;
    let shown = 0;
    sources.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded += 1;
      };
      img.src = src;
    });

    const fill = $("#loaderFill");
    const bar = $("#loaderBar");
    const timer = window.setInterval(() => {
      const target = sources.length ? (loaded / sources.length) * 100 : 100;
      shown = Math.min(target, shown + (reduceMotion ? 100 : 2));
      fill.style.width = shown + "%";
      bar.setAttribute("aria-valuenow", String(Math.round(shown)));
      setText("#loaderPct", Math.round(shown) + "%");
      if (shown >= 100) {
        window.clearInterval(timer);
        $("#startBtn").hidden = false;
      }
    }, 40);
  }

  function startStory() {
    $("#loader").classList.add("is-gone");
    playMusic();
    goTo(0);
  }

  /* ---------- Events (each listener is attached exactly once) ---------- */

  function bindEvents() {
    $("#startBtn").addEventListener("click", startStory);
    nextBtn.addEventListener("click", next);
    prevBtn.addEventListener("click", previous);
    $("#replayBtn").addEventListener("click", replay);
    $("#musicBtn").addEventListener("click", toggleMusic);
    $("#envelope").addEventListener("click", openLetter);
    $("#deck").addEventListener("click", () => shiftDeck(1));
    $("#deckNext").addEventListener("click", () => shiftDeck(1));
    $("#deckPrev").addEventListener("click", () => shiftDeck(-1));

    $("#quizOptions").addEventListener("click", (event) => {
      const button = event.target.closest(".quiz__option");
      if (button) answerQuiz(button);
    });

    ["play", "pause", "volumechange"].forEach((name) => audio.addEventListener(name, updateMusic));

    document.addEventListener("keydown", (event) => {
      if (!$("#loader").classList.contains("is-gone")) return;
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    });

    // Swipe left / right to move through the story
    const area = $("#slides");
    let startX = 0;
    let startY = 0;
    area.addEventListener("touchstart", (event) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    }, { passive: true });
    area.addEventListener("touchend", (event) => {
      const deltaX = event.changedTouches[0].clientX - startX;
      const deltaY = event.changedTouches[0].clientY - startY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.5) return;
      if (deltaX < 0) next();
      else previous();
    }, { passive: true });
  }

  /* ---------- Start ---------- */

  renderShell();
  renderQuiz();
  renderBeginning();
  renderMoments();
  renderStats();
  renderTimeline();
  renderLetter();
  renderFavorite();
  renderNewYear();
  bindEvents();
  updateNav();
  runLoader();
})();
