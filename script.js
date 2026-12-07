"use strict";

/* EDIT LETTER 1 HERE
   Replace these paragraphs with Dolapo's opening note about when they first met.
*/
const firstLetter = [
  "Sweetheart, six months ago, life quietly introduced me to someone who would become one of my favourite people. I still think about the first time we met and how an ordinary moment became the beginning of a story I now hold so close.",
  "Since then, you have made me laugh, made me feel cared for, and given the little everyday moments a warmth of their own. I love the way being with you feels like finding a familiar place in the middle of a busy world.",
  "Thank you for these first six months—for every conversation, every smile, every bit of patience, and every memory we have made. This is only our beginning, and I am so glad it is ours."
];

/* EDIT PHOTO MEMORIES HERE
   Put us-1.png, us-2.png, and us-3.png beside index.html.
   The included 16.png photo is used as a fallback until you add those files.
*/
const photoMemories = [
  { src: "us-1.png", fallback: "13.png", alt: "A favorite photo from the first six months together", title: "One of my favorite moments", memory: "This photo takes me right back to a day I was so happy to be by your side. Every little moment with you is worth keeping." },
  { src: "us-2.png", fallback: "5.png", alt: "A sweet shared memory of Dolapo and her teddy bear", title: "Just us being us", memory: "I love how easy it is to be myself with you. This is one of those small moments that somehow means a whole lot." },
  { src: "us-3.png", fallback: "14.png", alt: "A keepsake photo from Dolapo and her darling's story", title: "A moment worth keeping", memory: "Whenever I see this, I feel grateful that our paths crossed and that I get to share this story with you." }
];

/* EDIT 6 THINGS HERE
   Keep six items; each one becomes a tile Hubby can flip over.
*/
const reasons = [
  "You make me laugh, even when I am trying to be serious.",
  "You care in ways that make me feel safe and understood.",
  "Your smile can turn an ordinary day around.",
  "I love how wonderfully, completely yourself you are.",
  "You listen, you show up, and you make the little things matter.",
  "Most of all, I love the person you are and the way you love me."
];

/* EDIT LETTER 2 HERE
   This is Dolapo's warmer, more personal note to her Ololufe mi.
*/
const secondLetter = [
  "My love, loving you has made the last six months feel softer and brighter. I am grateful for your heart, your humour, your honesty, and the way you make room for me to be fully myself.",
  "I hope you know how proud I am of you—not only for the big things you do, but for the thoughtful, lovely person you are in all the quiet moments. I see you, I appreciate you, and I choose you with a happy heart.",
  "Thank you for being my person through this chapter. Whatever the next months bring, I want to keep learning you, laughing with you, and building a story that feels like us."
];

/* EDIT FINALE POEM HERE
   Use line breaks (\n) to control the poem's appearance.
*/
const finalePoem = `Six months of little things—
your laugh, your voice, your hand in mine;
ordinary days made golden
by the simple fact that you are there.

Six months of learning, choosing,
of growing closer, day by day;
of finding in your heart a home
I never knew I needed this way.

And if these first six months are only
the opening lines of what we'll be,
then let the next pages find us
still choosing you and me.

Happy six months, my love.
Here's to all the story still to come.`;

const secretMessages = {
  SIX: {
    symbol: "⌛",
    eyebrow: "For six months from now",
    title: "A note for future us",
    paragraphs: [
      "Hello, six-months-from-now Dolapo and sammy. I hope you opened this together, smiling at how far you have come since this little anniversary.",
      "Whatever has changed, I hope you still make time for the small things: asking about each other's day, laughing at the silly bits, and reminding one another that you are on the same team.",
      "Keep choosing kindness, keep making memories, and keep being proud of the love you are growing. With love from the you who are celebrating today. ♡"
    ]
  },
  SAMUEL: {
    symbol: "😄",
    eyebrow: "A note from Tobi",
    title: "Official relationship report",
    paragraphs: [
      "Tobi's very serious six-month report: Dolapo and Hubby are still being suspiciously cute, and teddy bear still has not figured out that Dolapo is right even when she says, “I'm not arguing.” 😂",
      "Congratulations, you two. Keep making each other laugh!"
    ]
  }
};

const stageNames = [
  "The Quiet Beginning",
  "The First Note",
  "The Us Gallery",
  "Six Things I Love",
  "My Favorite Person",
  "A Letter from Dolapo",
  "Blow Out the Candle",
  "Six Months of Us"
];
const nextLabels = [
  "Open Our Story",
  "Keep Our Story Going",
  "There Is More, My Love",
  "One More Little Surprise",
  "Read My Letter",
  "Save a Wish for Us",
  "Make a Wish & Keep Going",
  "Celebrate Us Again"
];
const navigationHints = [
  "A little story, made just for us.",
  "A few words from my heart to yours.",
  "Tap a photograph to open its memory.",
  "Tap each little tile to turn it over.",
  "A favorite face, in a favorite story.",
  "A little more of my heart, just for you.",
  "Tap the candle flame to make a wish.",
  "Our story is still being written."
];
const secretCodes = ["SIX", "SAMUEL", "TOBI"];
const SPECIAL_TIMES = ["00:00"]; // Add your anniversary time in 24-hour HH:MM format.

const card = document.querySelector("#story-card");
const content = document.querySelector("#stage-content");
const nextButton = document.querySelector("#next-button");
const nextLabel = document.querySelector("#next-label");
const navigationHint = document.querySelector("#navigation-hint");
const counter = document.querySelector("#stage-counter");
const progressTrack = document.querySelector("#progress-track");
const announcement = document.querySelector("#announcement");
const memoryModal = document.querySelector("#memory-modal");
const secretModal = document.querySelector("#secret-modal");
const messageModal = document.querySelector("#message-modal");
const confettiLayer = document.querySelector("#confetti-layer");
let currentStage = 0;
let candleIsOut = false;
let lastFocusedElement = null;
let audioContext;
let keyboardBuffer = "";
let keyboardBufferTimer;
let toastTimer;
const foundHearts = new Set();

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function appendParagraphs(parent, paragraphs, className) {
  const wrapper = className ? makeElement("div", className) : parent;
  paragraphs.forEach((text) => wrapper.append(makeElement("p", "", text)));
  if (className) parent.append(wrapper);
  return wrapper;
}

function setImageWithFallback(image, src, fallback) {
  image.dataset.fallbackUsed = "false";
  image.onerror = () => {
    if (image.dataset.fallbackUsed === "true") {
      image.hidden = true;
      return;
    }
    image.dataset.fallbackUsed = "true";
    image.src = fallback;
  };
  image.src = src;
}

function createIntro(eyebrow, title, description) {
  const intro = makeElement("div", "stage-intro");
  intro.append(
    makeElement("p", "eyebrow", eyebrow),
    makeElement("h1", "serif-heading", title),
    makeElement("p", "stage-description", description)
  );
  intro.querySelector("h1").id = "stage-title";
  intro.querySelector("h1").tabIndex = -1;
  return intro;
}

function renderOpening() {
  content.append(createIntro(
    "For Dolapo & Sweetheart · six months",
    "Six months. Half a year.",
    "A whole lot of memories. Press to open."
  ));
  const envelope = makeElement("div", "envelope-art");
  envelope.setAttribute("aria-hidden", "true");
  const paper = makeElement("div", "envelope-paper");
  paper.append(makeElement("span", "", "For my love"), makeElement("small", "", "a little story from Dolapo"));
  envelope.append(paper, makeElement("div", "envelope-front"), makeElement("span", "envelope-seal", "♡"));
  content.append(envelope);
}

function renderFirstLetter() {
  content.append(createIntro("01 · words from my heart", "The First Note", "A letter from Dolapo to her darling, for the first six months of us."));
  const paper = makeElement("article", "letter-paper");
  paper.append(makeElement("p", "letter-date", "Six months of us · with all my love"));
  appendParagraphs(paper, firstLetter);
  paper.append(makeElement("p", "letter-signoff", "Yours, Dolapo ♡"));
  content.append(paper);
  const petals = makeElement("div", "petals");
  petals.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 7; index += 1) {
    const petal = makeElement("span", "petal");
    petal.style.left = `${8 + index * 14}%`;
    petal.style.animationDelay = `${index * -1.1}s`;
    petal.style.animationDuration = `${7 + (index % 3)}s`;
    petals.append(petal);
  }
  content.append(petals);
}

function renderGallery() {
  content.append(createIntro("02 · little moments, big feelings", "Our little gallery", "Tap each photo to open the memory tucked inside."));
  const grid = makeElement("div", "memory-grid");
  photoMemories.forEach((photo, index) => {
    const button = makeElement("button", "memory-photo");
    button.type = "button";
    button.dataset.photoIndex = String(index);
    button.setAttribute("aria-label", `Open memory: ${photo.title}`);
    const image = document.createElement("img");
    image.alt = photo.alt;
    image.loading = "lazy";
    setImageWithFallback(image, photo.src, photo.fallback);
    button.append(image, makeElement("span", "", photo.title));
    grid.append(button);
  });
  content.append(grid);
}

function renderReasons() {
  content.append(createIntro("03 · six little reasons", "Six things I love about you", "Tap every card to turn it over. A few of my favorite things about my favorite person."));
  const grid = makeElement("div", "reasons-grid");
  reasons.forEach((reason, index) => {
    const button = makeElement("button", "reason-tile");
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `Reveal reason ${index + 1}`);
    const inner = makeElement("span", "reason-inner");
    const front = makeElement("span", "reason-front");
    front.append(makeElement("span", "", `♡ ${index + 1}`), makeElement("small", "", "tap to reveal"));
    inner.append(front, makeElement("span", "reason-back", reason));
    button.append(inner);
    button.addEventListener("click", () => {
      const isFlipped = button.classList.toggle("is-flipped");
      button.setAttribute("aria-pressed", String(isFlipped));
      button.setAttribute("aria-label", isFlipped ? `Reason ${index + 1}: ${reason}` : `Reveal reason ${index + 1}`);
      playChime(index);
    });
    grid.append(button);
  });
  content.append(grid);
}

function renderSamuel() {
  content.append(createIntro("04 · a favorite face", "My favorite person", "A little portrait of you, wrapped in all my love."));
  const section = makeElement("div", "samuel-reveal");
  const frame = makeElement("figure", "samuel-polaroid");
  const image = document.createElement("img");
  image.alt = "Hubby, Dolapo's favorite person";
  image.loading = "lazy";
  // Swap in samuel.png beside index.html; 6.png is the included project-photo fallback.
  setImageWithFallback(image, "samuel.png", "6.png");
  frame.append(image, makeElement("figcaption", "", "My favorite person ✨"));
  section.append(frame);
  content.append(section, makeElement("p", "photo-caption-note", "One lovely face. A thousand reasons to smile."));
}

function renderSecondLetter() {
  content.append(createIntro("05 · one from me to you", "My darling", "A warmer little note, from Dolapo to her Ololufe mi."));
  const layout = makeElement("div", "dolapo-layout");
  const frame = makeElement("figure", "dolapo-polaroid");
  const image = document.createElement("img");
  image.alt = "Dolapo, sending her sammy a loving smile";
  image.loading = "lazy";
  // Swap in dolapo.png beside index.html; 14.png is the included project-photo fallback.
  setImageWithFallback(image, "dolapo.png", "14.png");
  frame.append(image, makeElement("figcaption", "", "A little piece of my heart ♡"));
  const letter = makeElement("article", "dolapo-letter");
  letter.append(makeElement("p", "eyebrow", "just for you, my love"));
  appendParagraphs(letter, secondLetter, "letter-copy");
  letter.append(makeElement("p", "letter-signoff", "Yours, always ♡"));
  layout.append(frame, letter);
  content.append(layout);
  const hearts = makeElement("div", "floating-hearts");
  hearts.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 6; index += 1) {
    const heart = makeElement("span", "", "♡");
    heart.style.left = `${9 + index * 15}%`;
    heart.style.animationDelay = `${index * -1.3}s`;
    heart.style.animationDuration = `${7 + (index % 3)}s`;
    hearts.append(heart);
  }
  content.append(hearts);
}

function renderCandle() {
  content.append(createIntro("06 · one wish, just for us", "Make a little wish", "Tap the candle flame to blow it out. Then make a wish for the next chapter."));
  const scene = makeElement("div", "cake-scene");
  const cake = makeElement("div", "cake");
  const candleButton = makeElement("button", "candle-button");
  candleButton.type = "button";
  candleButton.setAttribute("aria-label", "Blow out the six-month candle");
  candleButton.append(
    makeElement("span", "flame"),
    makeElement("span", "smoke"),
    makeElement("span", "candle-wick"),
    makeElement("span", "candle-wax")
  );
  const cakeTop = makeElement("div", "cake-top");
  cakeTop.append(candleButton);
  cake.append(cakeTop, makeElement("div", "cake-body"), makeElement("div", "cake-plate"));
  scene.append(cake);
  const wishMessage = makeElement("p", "wish-message");
  wishMessage.id = "wish-message";
  content.append(scene, wishMessage, makeElement("p", "candle-hint", "A wish for more laughter, more memories, and more us."));
  candleButton.addEventListener("click", () => {
    if (candleIsOut) return;
    candleIsOut = true;
    candleButton.classList.add("is-out");
    candleButton.setAttribute("aria-label", "The candle is out");
    wishMessage.textContent = "Wish made? Keep it close. ✨";
    nextButton.disabled = false;
    navigationHint.textContent = "Your wish is safe with me. Ready for the finale?";
    playChime(0);
    announce("The candle is out. Your wish is made, and the finale is unlocked.");
  });
}

function renderFinale() {
  const fireworks = makeElement("div", "fireworks");
  fireworks.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 3; index += 1) fireworks.append(makeElement("span", "firework"));
  const balloons = makeElement("div", "finale-balloons");
  balloons.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 3; index += 1) balloons.append(makeElement("span", "balloon"));
  const finale = makeElement("div", "finale-content");
  finale.append(makeElement("p", "eyebrow", "07 · our story, still unfolding"));
  const title = makeElement("h1", "serif-heading finale-title");
  title.id = "stage-title";
  title.tabIndex = -1;
  title.append(makeElement("span", "", ""), makeElement("span", "typing-cursor", ""));
  const poem = makeElement("p", "finale-poem", finalePoem);
  const signoff = makeElement("p", "finale-signoff", "Happy six months, my love. — Dolapo ♡");
  finale.append(title, poem, signoff);
  content.append(fireworks, balloons, finale);
  typeFinaleTitle(title.firstElementChild);
  createConfetti(100);
}

function typeFinaleTitle(target) {
  const title = "6 Months of Us";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    target.textContent = title;
    return;
  }
  let index = 0;
  const typeNext = () => {
    if (index >= title.length) return;
    target.textContent += title[index];
    index += 1;
    window.setTimeout(typeNext, 115);
  };
  typeNext();
}

function renderStage(stage) {
  currentStage = stage;
  candleIsOut = false;
  card.className = `story-card stage-${stage}`;
  content.replaceChildren();
  counter.textContent = `CHAPTER ${String(stage + 1).padStart(2, "0")} OF 08`;
  nextLabel.textContent = nextLabels[stage];
  navigationHint.textContent = navigationHints[stage];
  nextButton.disabled = stage === 6;

  const renderers = [
    renderOpening,
    renderFirstLetter,
    renderGallery,
    renderReasons,
    renderSamuel,
    renderSecondLetter,
    renderCandle,
    renderFinale
  ];
  renderers[stage]();
  updateProgress();
  announce(`Chapter ${stage + 1} of 8: ${stageNames[stage]}.`);
  if (stage === 7) {
    nextLabel.textContent = "Celebrate Us Again";
    navigationHint.textContent = "Our story is still being written.";
  }
}

function updateProgress() {
  progressTrack.replaceChildren();
  stageNames.forEach((name, index) => {
    const step = makeElement("li");
    step.setAttribute("aria-label", `Chapter ${index + 1}: ${name}`);
    if (index < currentStage) step.classList.add("is-complete");
    if (index === currentStage) {
      step.classList.add("is-current");
      step.setAttribute("aria-current", "step");
    }
    progressTrack.append(step);
  });
}

function announce(message) {
  announcement.textContent = "";
  window.setTimeout(() => { announcement.textContent = message; }, 25);
}

function playChime(offset) {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;
  if (!audioContext) audioContext = new AudioContextConstructor();
  const startAt = audioContext.currentTime;
  [523.25 + (offset % 3) * 55, 659.25 + (offset % 3) * 55].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, startAt + index * .11);
    gain.gain.exponentialRampToValueAtTime(.09, startAt + index * .11 + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, startAt + index * .11 + .42);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startAt + index * .11);
    oscillator.stop(startAt + index * .11 + .44);
  });
}

function createConfetti(count) {
  const colors = ["#f43f5e", "#eab308", "#fff4df", "#93c5fd", "#fda4af"];
  for (let index = 0; index < count; index += 1) {
    const piece = makeElement("span", "confetti-piece");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.animationDuration = `${2.8 + Math.random() * 1.6}s`;
    confettiLayer.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function openDialog(dialog, trigger) {
  lastFocusedElement = trigger || document.activeElement;
  dialog.showModal();
  const firstControl = dialog.querySelector("button, input");
  if (firstControl) firstControl.focus();
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

function setupDialog(dialog) {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".modal-close")) closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function" && lastFocusedElement.isConnected) {
      lastFocusedElement.focus();
    }
  });
}

function showMemory(memory, trigger) {
  const photo = document.querySelector("#modal-photo");
  photo.alt = memory.alt;
  setImageWithFallback(photo, memory.src, memory.fallback);
  document.querySelector("#memory-title").textContent = memory.title;
  document.querySelector("#memory-text").textContent = memory.memory;
  document.querySelector("#flash-overlay").classList.remove("is-flashing");
  void document.querySelector("#flash-overlay").offsetWidth;
  document.querySelector("#flash-overlay").classList.add("is-flashing");
  openDialog(memoryModal, trigger);
}

function showMessage(message, trigger) {
  document.querySelector("#message-symbol").textContent = message.symbol;
  document.querySelector("#message-eyebrow").textContent = message.eyebrow;
  document.querySelector("#message-title").textContent = message.title;
  const body = document.querySelector("#message-body");
  body.replaceChildren();
  appendParagraphs(body, message.paragraphs);
  openDialog(messageModal, trigger);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function triggerSecret(code, trigger) {
  if (code === "TOBI") {
    showToast("Tobi was here! 🎉");
    return;
  }
  const message = secretMessages[code];
  if (message) showMessage(message, trigger || document.activeElement);
}

function setupSecretCodes() {
  const form = document.querySelector("#secret-form");
  const input = document.querySelector("#secret-code-input");
  const feedback = document.querySelector("#secret-feedback");
  document.querySelector("#secret-trigger").addEventListener("click", (event) => {
    feedback.textContent = "";
    input.value = "";
    openDialog(secretModal, event.currentTarget);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = input.value.trim().toUpperCase();
    if (!secretCodes.includes(code)) {
      feedback.textContent = "Not quite. Try SIX, SAMUEL, or TOBI.";
      input.focus();
      return;
    }
    closeDialog(secretModal);
    triggerSecret(code, document.querySelector("#secret-trigger"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    if (event.target instanceof HTMLElement && (event.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName))) return;
    if (!/^[a-z]$/i.test(event.key)) return;
    keyboardBuffer = `${keyboardBuffer}${event.key}`.toUpperCase().slice(-6);
    window.clearTimeout(keyboardBufferTimer);
    keyboardBufferTimer = window.setTimeout(() => { keyboardBuffer = ""; }, 1400);
    const matchingCode = secretCodes.find((code) => keyboardBuffer.endsWith(code));
    if (matchingCode) {
      keyboardBuffer = "";
      triggerSecret(matchingCode, document.activeElement);
    }
  });
}

function setupHiddenHearts() {
  document.querySelectorAll(".hidden-heart").forEach((button) => {
    button.addEventListener("click", () => {
      const heartNumber = button.dataset.heart;
      if (foundHearts.has(heartNumber)) return;
      foundHearts.add(heartNumber);
      button.classList.add("is-found");
      button.setAttribute("aria-label", `Hidden heart ${heartNumber} found`);
      announce(`${foundHearts.size} of 5 hidden hearts found.`);
      if (foundHearts.size === 5) {
        createConfetti(120);
        showMessage({
          symbol: "♡",
          eyebrow: "You found every little heart",
          title: "A bonus, just for us",
          paragraphs: [
            "You found all five hidden hearts! Here is one more: no matter how many little surprises I tuck into this page, the best part of the story is still getting to share it with you.",
            "Six months loved, and so many more little moments to come. ♡"
          ]
        }, button);
      }
    });
  });
}

function setupAccentToggle() {
  const toggle = document.querySelector("#accent-toggle");
  const icon = toggle.querySelector(".toggle-icon");
  const defaultAccent = document.documentElement.dataset.defaultAccent === "white" ? "white" : "black";
  document.documentElement.dataset.accent = defaultAccent;
  icon.textContent = defaultAccent === "white" ? "☀" : "☾";
  toggle.setAttribute("aria-label", defaultAccent === "white" ? "Switch to black accent" : "Switch to white accent");
  toggle.addEventListener("click", () => {
    const useWhite = document.documentElement.dataset.accent !== "white";
    document.documentElement.dataset.accent = useWhite ? "white" : "black";
    icon.textContent = useWhite ? "☀" : "☾";
    toggle.setAttribute("aria-label", useWhite ? "Switch to black accent" : "Switch to white accent");
  });
}

function checkSpecialTime() {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  if (!SPECIAL_TIMES.includes(currentTime)) return;
  const flash = document.querySelector("#golden-flash");
  flash.classList.remove("is-active");
  void flash.offsetWidth;
  flash.classList.add("is-active");
  announce("A little golden anniversary wish, right on time.");
}

nextButton.addEventListener("click", () => {
  if (currentStage === 6 && !candleIsOut) return;
  if (currentStage < 7) {
    const nextStage = currentStage + 1;
    renderStage(nextStage);
    if (nextStage === 1) checkSpecialTime();
    if (nextStage === 7) playChime(1);
  } else {
    createConfetti(90);
    playChime(2);
  }
});

content.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  showMemory(photoMemories[Number(button.dataset.photoIndex)], button);
});

[memoryModal, secretModal, messageModal].forEach(setupDialog);
setupSecretCodes();
setupHiddenHearts();
setupAccentToggle();
renderStage(0);
