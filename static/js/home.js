const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const INTERVIEW_EXAMPLES = [
  {
    answer: "a new big fall sale",
    question: "What should the reader understand most clearly about this sale?",
    title: "Fall sale announcement",
    type: "Marketing",
    hints: [
      "what the sale is",
      "who it’s for",
      "why it matters",
      "what makes it worth acting on",
    ],
  },
  {
    answer: "an opinion piece on hiring juniors",
    question: "Let’s establish your stance: what position are you taking?",
    title: "Hiring juniors",
    type: "Opinion",
    hints: [],
  },
  {
    answer: "a new bookkeeping package for founders",
    question: "Let’s begin with your offering: what are you presenting?",
    title: "Founder bookkeeping package",
    type: "Offer",
    hints: [],
  },
  {
    answer: "telling my old network I’ve gone out on my own",
    question:
      "Let’s start with the core message. What update or decision are you sharing?",
    title: "Going independent",
    type: "Update",
    hints: [],
  },
];

const demo = {
  answer: document.getElementById("otYou"),
  question: document.getElementById("otQ"),
  caret: document.querySelector(".ot-demo__caret"),
  hints: document.getElementById("otEg"),
  hintList: document.getElementById("otEgList"),
  title: document.getElementById("otDocTitle"),
  type: document.getElementById("otTypeChip"),
};

const createElements = (tag, texts, className = "") =>
  texts.map((text) => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  });

const renderExample = (example) => {
  // Every character is laid out up front and only revealed, so typing never reflows the page.
  const characters = createElements("span", [...example.question], "ot-c");
  demo.question.replaceChildren(demo.caret, ...characters);
  demo.answer.textContent = example.answer;
  demo.title.textContent = example.title;
  demo.type.textContent = example.type;
  demo.hintList.replaceChildren(...createElements("li", example.hints));
  demo.hints.style.display = example.hints.length ? "" : "none";
  return characters;
};

const typeCharacters = async (characters) => {
  for (const character of characters) {
    character.classList.add("on");
    character.after(demo.caret);
    await wait(26 + Math.random() * 26);
  }
};

const playExample = async (example) => {
  demo.answer.classList.remove("show");
  demo.hints.classList.remove("show");
  const characters = renderExample(example);
  await wait(260);
  demo.answer.classList.add("show");
  await wait(840);
  await typeCharacters(characters);
  await wait(420);
  demo.hints.classList.add("show");
  await wait(4180);
};

const showStaticExample = (example) => {
  renderExample(example).forEach((character) => character.classList.add("on"));
  demo.answer.classList.add("show");
  demo.hints.classList.add("show");
};

const startInterviewDemo = async () => {
  if (prefersReducedMotion) {
    showStaticExample(INTERVIEW_EXAMPLES[0]);
    return;
  }
  await wait(420);
  for (let index = 0; ; index = (index + 1) % INTERVIEW_EXAMPLES.length) {
    await playExample(INTERVIEW_EXAMPLES[index]);
  }
};

const COUNT_UP_DURATION = 1000;
const COUNT_UP_DELAYS = [620, 720, 820, 980];

const countUp = async (element, delay) => {
  const target = Number(element.dataset.count);
  const prefix = element.dataset.prefix ?? "";
  await wait(delay);
  const startedAt = performance.now();

  const drawFrame = (now) => {
    const progress = Math.min(Math.max(now - startedAt, 0) / COUNT_UP_DURATION, 1);
    const value = Math.round(target * (1 - (1 - progress) ** 3));
    element.textContent = prefix + value.toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(drawFrame);
  };
  requestAnimationFrame(drawFrame);
};

const startCountUps = (section) => {
  if (prefersReducedMotion) return;
  section
    .querySelectorAll("[data-count]")
    .forEach((element, index) => countUp(element, COUNT_UP_DELAYS[index]));
};

const REVEAL_EFFECTS = {
  "ot-demo": startInterviewDemo,
  "ot-alt": startCountUps,
};

const revealWhenVisible = (element) => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      element.classList.add("is-in");
      REVEAL_EFFECTS[element.classList[0]]?.(element);
    },
    { threshold: Number(element.dataset.reveal) },
  );
  observer.observe(element);
};

document.querySelectorAll("[data-reveal]").forEach(revealWhenVisible);
