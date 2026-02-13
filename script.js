const steps = [
  {
    id: 0,
    lines: [
      "Hey…",
      "I wasn’t sure if you’d actually open this.",
      "This is a little dangerous… because once you continue, there’s no going back.",
    ],
    buttonLabel: "Continue… if you dare 😌",
    mode: "hover-first", // special hover tease step
  },
  {
    id: 1,
    lines: [
      "Don’t click yet.",
      "I wanted you to slow down for a second.",
      "You’re already more patient than most people.",
      "See? You listen… that’s <span class=\"highlight\">attractive</span>.",
    ],
    buttonLabel: "Keep going",
  },
  {
    id: 2,
    lines: [
      "There’s something about you I noticed.",
      "Not immediately.",
      "But slowly.",
      "Without trying… you became different.",
    ],
    buttonLabel: "Keep going",
  },
  {
    id: 3,
    lines: [
      "You didn’t force anything.",
      "You were just yourself.",
      "And somehow, that was enough.",
    ],
    buttonLabel: "Keep going",
  },
  {
    id: 4,
    lines: [
      "You probably don’t even realize it.",
      "But you affect people.",
      "Especially me.",
      "You made ordinary days feel less ordinary.",
      "You entered my mind without permission… and honestly, I didn’t stop you.",
    ],
    buttonLabel: "Keep going",
  },
  {
    id: 5,
    lines: [
      "What I’m about to say… I didn’t say randomly.",
      "I thought about it.",
      "More than once.",
    ],
    buttonLabel: "Reveal it",
  },
  {
    id: 6,
    // countdown, handled specially
    isCountdown: true,
  },
  {
    id: 7,
    lines: [
      "I made this because you matter more than you think.",
      "You became someone important to me without even trying.",
      "Your presence changed something.",
      "And I’m glad it did.",
    ],
    buttonLabel: "This isn’t everything…",
  },
  {
    id: 8,
    lines: [
      "The rest…",
      "I’ll tell you in person.",
    ],
    buttonLabel: null,
  },
];

const contentEl = document.getElementById("content");
const stepIndicatorEl = document.getElementById("step-indicator");
const hoverTeaseBtn = document.getElementById("hover-tease-btn");
const nextBtn = document.getElementById("next-btn");
const audio = document.getElementById("bg-music");

let currentStepIndex = 0;
let hoverTeaseActivated = false;

function renderStep(index) {
  const step = steps[index];
  currentStepIndex = index;

  // Update step indicator (max step shown as 7 for UX)
  const logicalStep = Math.min(step.id, 7);
  stepIndicatorEl.textContent = `Step ${logicalStep} / 7`;

  contentEl.innerHTML = "";

  if (step.isCountdown) {
    renderCountdown();
    hoverTeaseBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    return;
  }

  step.lines.forEach((line, i) => {
    const p = document.createElement("p");
    p.className = "line";
    p.style.animationDelay = `${i * 0.06}s`;
    p.innerHTML = line;
    contentEl.appendChild(p);
  });

  // Special hover tease UI
  if (step.mode === "hover-first") {
    renderHoverTease();
  }

  if (step.buttonLabel) {
    nextBtn.textContent = step.buttonLabel;
    nextBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.add("hidden");
  }
}

function renderHoverTease() {
  hoverTeaseBtn.classList.remove("hidden");
  nextBtn.classList.add("hidden");

  // Add little hover-only teasing line example
  const teaseBox = document.createElement("div");
  teaseBox.className = "hover-box";
  teaseBox.innerHTML = `
    Hover over the button…
    <span class="hidden-text">You’re curious… I like that.</span>
  `;
  contentEl.appendChild(teaseBox);

  hoverTeaseBtn.addEventListener("mouseenter", () => {
    if (hoverTeaseActivated) return;

    const tease = document.createElement("p");
    tease.className = "tease-hover-text";
    tease.innerHTML =
      "I wanted you to slow down for a second. <span>Don’t rush this.</span>";
    contentEl.appendChild(tease);
  });

  hoverTeaseBtn.addEventListener("mouseleave", () => {
    if (hoverTeaseActivated) return;
    const extra = document.createElement("p");
    extra.className = "tease-hover-text";
    extra.innerHTML = "See? You listened. That already makes you different.";
    contentEl.appendChild(extra);
    hoverTeaseActivated = true;
  });
}

function startMusicIfAllowed() {
  if (!audio) return;
  // Try to start music on first user click/interaction
  audio
    .play()
    .catch(() => {
      // Autoplay may be blocked; controls are visible anyway
    });
}

function nextStep() {
  const nextIndex = Math.min(currentStepIndex + 1, steps.length - 1);
  renderStep(nextIndex);
}

function renderCountdown() {
  let current = 5;
  const wrap = document.createElement("div");

  const number = document.createElement("div");
  number.className = "countdown";
  number.textContent = current;

  const sub = document.createElement("div");
  sub.className = "countdown-sub";
  sub.textContent = "Wait…";

  wrap.appendChild(number);
  wrap.appendChild(sub);
  contentEl.appendChild(wrap);

  const messages = {
    5: "Wait…",
    4: "Stay here…",
    3: "Don’t look away…",
    2: "This part matters…",
    1: "Now…",
  };

  const interval = setInterval(() => {
    current -= 1;
    if (current <= 0) {
      clearInterval(interval);
      renderStep(7);
      return;
    }
    number.textContent = current;
    sub.textContent = messages[current];
  }, 900);
}

// Event listeners
hoverTeaseBtn.addEventListener("click", () => {
  startMusicIfAllowed();
  renderStep(1);
});

nextBtn.addEventListener("click", () => {
  startMusicIfAllowed();
  if (currentStepIndex === 5) {
    // After "Reveal it" -> countdown step
    renderStep(6);
  } else {
    nextStep();
  }
});

// Initialize
renderStep(0);

