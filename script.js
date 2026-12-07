/* ===== EDIT YOUR NOTES HERE =====
   All of Dolapo's editable copy lives in this section.
   - Add or replace paragraphs in the letter arrays.
   - Edit a gallery note beside its matching .png filename.
   - Timeline captions follow the exact order requested; edit the caption text.
*/
const birthdayLetter = [
  "Today is a very special day because it's marks the birth of someone special, a great addition to humanity as a whole and to my life. I'm so grateful to have you in my life as my boyfriend.",
  "You are the smartest and funniest person I know. I love the way your face gets when u are jealous , and other little things like how you smile lights up the room(or call)  Your personality, the your heart and crazy things you do that makes me speechless. I know life isn't always going to be perfect for us, but through it all, I hope you always remember that you're someone I genuinely cherish and I always love.",
  "As you begin this as an old man. I pray God blesses you, beyond your expectatios, may He grant you good health, wisdom, peace, happiness, favor, and success in everything you set your mind to. May doors open for you in places you never imagined (positive doors). I pray that all your silent prayers are answered.",
  "I hope you never doubt your worth. You deserve to be celebrated because you are special. And you deserve all good thing in the world. I hope this year brings you countless reasons to be proud of yourself because I'm already so proud of you.",
  "Happy birthday teddy bear🧸. I love you and I'm so happy the world got you on thus  day.",
  "Forever wishing you happiness.",
  "Your princess👸",
  "Dolapo.",
  "Ps I apologise in advance for the bad punctuation and grammatical errors i wrote this all by myself and I didnt want any AI to edit it i love you and I hope u have fun officially being old"
];

const dolapoLetter = [
  "My love, if I could wrap up the way you make me feel and give it to you today, I would. You make me feel safe to be myself, make me laugh when I need it most, and turn the smallest moments into my favourites.",
  "Thank you for being patient with me, for caring in all the quiet ways, and for letting me be part of your story. I hope you always remember that someone is very proud of you—and that someone is completely, wonderfully me.",
  "Here's to your seventeenth year, to all the memories still waiting for us, and to choosing each other through every chapter."
];

const galleryPhotos = [
  { src: "1.png", alt: "Birthday memory screenshot 1", title: "Memory 01", note: "The beginning of a very lovely story. I wish I could go back and tell little you that one day you'd mean so much to me." }, // EDIT NOTE HERE
  { src: "2.png", alt: "Birthday memory screenshot 2", title: "Caught eating without me", note: "Always eating without me? I see how it is, hubby! Next time save me a bite—or at least send an invitation. Still love you, even if your snacks get more dates than I do. 😂" }, // EDIT NOTE HERE
  { src: "3.png", alt: "Birthday memory screenshot 3", title: "Memory 03", note: "I love seeing you happy. This is one of those pictures that makes me smile before I even realise it." }, // EDIT NOTE HERE
  { src: "4.png", alt: "Birthday memory screenshot 4", title: "Memory 04", note: "A small moment, kept close. I hope we make so many more memories that feel this special." }, // EDIT NOTE HERE
  { src: "5.png", alt: "Birthday memory screenshot 5", title: "Memory 05", note: "Whenever I look at this, I remember how lucky I am to have you in my life. Happy birthday, my love." }, // EDIT NOTE HERE
  { src: "6.png", alt: "Birthday memory screenshot 6", title: "Memory 06", note: "Every version of you has something special in it. I'm grateful I get to know the sammy you are today." }, // EDIT NOTE HERE
  { src: "7.png", alt: "Birthday memory screenshot 7", title: "Memory 07", note: "A little reminder that the best memories don't have to be grand. Having you around is already a good day." }, // EDIT NOTE HERE
  { src: "8.png", alt: "Birthday memory screenshot 8", title: "Memory 08", note: "I hope this picture brings back a happy feeling. You deserve a year full of moments worth saving." }, // EDIT NOTE HERE
  { src: "9.png", alt: "Birthday memory screenshot 9", title: "Memory 09", note: "You have a way of making a moment feel like it belongs just to us. I keep this one close to my heart." }, // EDIT NOTE HERE
  { src: "10.png", alt: "Birthday memory screenshot 10", title: "Memory 10", note: "A snapshot from your story that I'm glad I get to be part of. Here's to all the memories still ahead." }, // EDIT NOTE HERE
  { src: "11.png", alt: "Birthday memory screenshot 11", title: "Memory 11", note: "I love the little details that make a memory ours. This one is staying in my heart for a long time." }, // EDIT NOTE HERE
  { src: "12.png", alt: "Birthday memory screenshot 12", title: "Memory 12", note: "You make ordinary days feel brighter. I hope your seventeenth year gives you that feeling again and again." }, // EDIT NOTE HERE
  { src: "13.png", alt: "Birthday memory screenshot 13", title: "Memory 13", note: "A lovely reminder of you, and of how grateful I am for every chance to laugh and spend time together." }, // EDIT NOTE HERE
  { src: "14.png", alt: "Birthday memory screenshot 14", title: "Memory 14", note: "Sending you a little piece of my heart with this one. Thank you for making my own story sweeter." }, // EDIT NOTE HERE
  { src: "15.png", alt: "Birthday memory screenshot 15", title: "Memory 15", note: "This frame holds a feeling I want to keep: warmth, happiness, and the comfort of having you near." }, // EDIT NOTE HERE
  { src: "16.png", alt: "Birthday memory screenshot 16", title: "Memory 16", note: "A favourite page in a story that is still being written. I can't wait to see what the next chapter brings." }, // EDIT NOTE HERE
  { src: "17.png", alt: "Birthday memory screenshot 17", title: "Memory 17", note: "A reminder to celebrate all the things that make you you. I hope you feel extra loved today." }, // EDIT NOTE HERE
  { src: "18.png", alt: "Birthday memory screenshot 18", title: "Memory 18", note: "Some moments deserve their own little place in the album. This is one I'll always be glad to revisit." }, // EDIT NOTE HERE
  { src: "19.png", alt: "Birthday memory screenshot 19", title: "Memory 19", note: "This photo feels like you: warm, genuine, and impossible not to love. Happy birthday, my sweet boy." }, // EDIT NOTE HERE
  { src: "20.png", alt: "Birthday memory screenshot 20", title: "Memory 20", note: "I hope we collect so many more little memories like this. One day we'll look back and have a whole album full." }, // EDIT NOTE HERE
  { src: "21.png", alt: "Birthday memory screenshot 21", title: "Memory 21", note: "From every chapter to this one, you've kept becoming someone I admire. I'm lucky to be part of the story." }, // EDIT NOTE HERE
  { src: "22.png", alt: "Birthday memory screenshot 22", title: "Memory 22", note: "Saving this here because you deserve to be celebrated, today and on all the regular days too." } // EDIT NOTE HERE
];

const timelineSteps = [
  { src: "1.png", alt: "A childhood photo of my love", title: "The very beginning", caption: "A tiny first chapter. Add a favourite detail about you as a little boy here." },
  { src: "21.png", alt: "A photo of hubby growing up", title: "Finding his feet", caption: "Growing, learning, and becoming more yourself every year." },
  { src: "22.png", alt: "A childhood memory of Ololufe mi", title: "Little adventures", caption: "Add a story or something you love about this moment." },
  { src: "19.png", alt: "A photo of darling in a later childhood memory", title: "A little taller", caption: "More laughs, more memories, and a heart that kept getting bigger." },
  { src: "20.png", alt: "A photo of sweetheart growing up", title: "His own kind of magic", caption: "A little note about the person you were becoming." },
  { src: "6.png", alt: "A photo of my love growing into himself", title: "Growing into you", caption: "Every year bringing more of the wonderful person I love." },
  { src: "7.png", alt: "A favourite memory of hubby", title: "Almost seventeen", caption: "Look at you now. I'm so proud of everything you're becoming." },
  { src: "3.png", alt: "A photo from darling's present-day story", title: "Seventeen!", caption: "Today we celebrate you: the laughter, the kindness, all of it." },
  { src: "9.png", alt: "A recent photo of my love", title: "Right here, right now", caption: "My favourite chapter so far is the one where I get to know you." },
  { src: "16.png", alt: "A bright photo looking toward teddy bear's future", title: "To be continued…", caption: "The best parts are still ahead. I can't wait to see where life takes you—and to cheer you on along the way.", future: true }
];

// Change this value to choose the code that unlocks Tobi's surprise.
const SECRET_CODE = "TOBI17";

const galleryGrid = document.querySelector("#gallery-grid");
const timeline = document.querySelector("#timeline");
const noteModal = document.querySelector("#note-modal");
const secretModal = document.querySelector("#secret-modal");
const surpriseModal = document.querySelector("#surprise-modal");
const modalPhoto = document.querySelector("#modal-photo");
const modalNoteText = document.querySelector("#modal-note-text");
const modalTitle = document.querySelector("#modal-title");
let lastFocusedElement = null;

function renderParagraphs(container, paragraphs) {
  paragraphs.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.append(paragraph);
  });
}

function renderGallery() {
  galleryPhotos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "photo-card reveal";
    button.type = "button";
    button.setAttribute("aria-label", `Read Dolapo's note for ${photo.title}`);
    button.dataset.photoIndex = String(index);

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";

    const caption = document.createElement("span");
    caption.className = "photo-caption";
    const title = document.createElement("strong");
    title.textContent = photo.title;
    const hint = document.createElement("span");
    hint.textContent = "tap to read 💌";
    caption.append(title, hint);
    button.append(image, caption);
    galleryGrid.append(button);
  });
}

function renderTimeline() {
  timelineSteps.forEach((step, index) => {
    const item = document.createElement("article");
    item.className = `timeline-step reveal${step.future ? " is-future" : ""}`;
    item.setAttribute("aria-label", `Memory ${index + 1}: ${step.title}`);

    const node = document.createElement("span");
    node.className = "timeline-node";
    node.setAttribute("aria-hidden", "true");

    const card = document.createElement("div");
    card.className = "timeline-card";
    const image = document.createElement("img");
    image.src = step.src;
    image.alt = step.alt;
    image.loading = "lazy";
    const copy = document.createElement("div");
    copy.className = "timeline-copy";
    const heading = document.createElement("h3");
    heading.textContent = step.title;
    const caption = document.createElement("p");
    caption.textContent = step.caption;
    copy.append(heading, caption);
    card.append(image, copy);
    item.append(node, card);
    timeline.append(item);
  });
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
  dialog.addEventListener("cancel", () => closeDialog(dialog));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      closeDialog(dialog);
    }
  }, true);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target.closest(".modal-close")) closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  });
}

function showPhotoNote(photo, trigger) {
  modalPhoto.src = photo.src;
  modalPhoto.alt = photo.alt;
  modalTitle.textContent = photo.title;
  modalNoteText.textContent = photo.note;
  openDialog(noteModal, trigger);
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

function createConfetti() {
  const layer = document.querySelector("#confetti-layer");
  const colors = ["#ffd6da", "#e7b66a", "#a9bdfa", "#fffaf5", "#e77c8b"];
  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 1.1}s`;
    piece.style.animationDuration = `${2.5 + Math.random() * 1.4}s`;
    layer.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function setupAccentToggle() {
  const toggle = document.querySelector("#accent-toggle");
  const icon = toggle.querySelector(".toggle-icon");
  toggle.addEventListener("click", () => {
    const useWhite = document.documentElement.dataset.accent !== "white";
    if (useWhite) document.documentElement.dataset.accent = "white";
    else delete document.documentElement.dataset.accent;
    icon.textContent = useWhite ? "☀" : "☾";
    toggle.setAttribute("aria-label", useWhite ? "Switch to black accent" : "Switch to white accent");
  });
}

function setupSecret() {
  const secretForm = document.querySelector("#secret-form");
  const feedback = document.querySelector("#secret-feedback");
  document.querySelector("#secret-trigger").addEventListener("click", (event) => {
    feedback.textContent = "";
    document.querySelector("#secret-code-input").value = "";
    openDialog(secretModal, event.currentTarget);
  });

  secretForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.querySelector("#secret-code-input");
    if (input.value.trim().toUpperCase() !== SECRET_CODE) {
      feedback.textContent = "Not quite—try another little code.";
      input.focus();
      return;
    }
    closeDialog(secretModal);
    openDialog(surpriseModal, document.querySelector("#secret-trigger"));
  });
}

renderParagraphs(document.querySelector("#birthday-letter-copy"), birthdayLetter);
renderParagraphs(document.querySelector("#dolapo-letter-copy"), dolapoLetter);
renderGallery();
renderTimeline();
setupReveal();
setupAccentToggle();
[noteModal, secretModal, surpriseModal].forEach(setupDialog);

galleryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  showPhotoNote(galleryPhotos[Number(button.dataset.photoIndex)], button);
});

document.querySelector("#celebrate-button").addEventListener("click", createConfetti);
setupSecret();
