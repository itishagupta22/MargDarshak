const screens = document.querySelectorAll(".screen");
const mainProgress = document.getElementById("mainProgress");
const authForm = document.getElementById("authForm");
const guidanceCards = document.querySelectorAll(".choice-card");
const questionDots = document.getElementById("questionDots");
const questionCount = document.getElementById("questionCount");
const questionLabel = document.getElementById("questionLabel");
const questionText = document.getElementById("questionText");
const answerList = document.getElementById("answerList");
const questionBack = document.getElementById("questionBack");
const assessmentBack = document.getElementById("assessmentBack");
const questionNext = document.getElementById("questionNext");
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

const state = {
  screen: 0,
  email: "",
  guidance: "Career Guidance",
  questionIndex: 0,
  answers: Array(5).fill(""),
  chats: []
};

const questions = [
  {
    text: "Which subjects do you enjoy the most?",
    answers: ["Science & Maths", "Arts & Literature", "Commerce & Economics", "Computers & Tech", "Sports & Fitness", "Music & Performing Arts"]
  },
  {
    text: "What kind of activities excite you?",
    answers: ["Solving problems", "Creating designs or content", "Helping people", "Managing money or business", "Building things", "Performing or competing"]
  },
  {
    text: "How do you prefer to learn?",
    answers: ["Experiments", "Projects", "Reading", "Practice tests", "Group discussion", "Real-world work"]
  },
  {
    text: "What matters most to you in a career?",
    answers: ["High salary", "Social impact", "Creative freedom", "Job stability", "Fame & recognition", "Passion alignment"]
  },
  {
    text: "Any certifications, awards or skills you have?",
    type: "text"
  }
];

const recommendations = [
  ["Career Match", "Creative Technology", "Explore UX design, product design, data storytelling, content technology, and AI-enabled creative careers."],
  ["Exam Path", "Aptitude + Portfolio", "Prepare for relevant entrance tests while building a project portfolio that shows your strengths clearly."],
  ["College Search", "Program-first shortlist", "Compare colleges by course quality, eligibility, fees, location, internships, and placement support."],
  ["Weekly Plan", "3 focused blocks", "Spend time each week on skill learning, exam practice, and one practical project or career research task."]
];

function showScreen(index) {
  state.screen = Math.max(0, Math.min(index, screens.length - 1));
  screens.forEach((screen, screenIndex) => {
    screen.classList.toggle("active", screenIndex === state.screen);
  });
  mainProgress.style.width = `${Math.round(((state.screen + 1) / screens.length) * 100)}%`;

  if (state.screen === 3) renderQuestion();
  if (state.screen === 4) renderProfile();
  if (state.screen === 5) renderChat();
  if (state.screen === 6) renderRecommendations();
}

function nextScreen() {
  showScreen(state.screen + 1);
}

function previousScreen() {
  showScreen(state.screen - 1);
}

function renderQuestion() {
  const current = questions[state.questionIndex];
  questionDots.innerHTML = "";
  questions.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.toggle("active", index <= state.questionIndex);
    questionDots.appendChild(dot);
  });

  questionCount.textContent = `${state.questionIndex + 1} / ${questions.length}`;
  questionLabel.textContent = `Question ${state.questionIndex + 1}`;
  questionText.textContent = current.text;
  answerList.innerHTML = "";

  if (current.type === "text") {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Example: dance certification";
    input.value = state.answers[state.questionIndex];
    input.addEventListener("input", () => {
      state.answers[state.questionIndex] = input.value.trim();
    });
    answerList.appendChild(input);
    questionNext.textContent = "Build My Profile →";
  } else {
    current.answers.forEach(answer => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.classList.toggle("selected", state.answers[state.questionIndex] === answer);
      button.addEventListener("click", () => {
        state.answers[state.questionIndex] = answer;
        renderQuestion();
      });
      answerList.appendChild(button);
    });
    questionNext.textContent = "Next →";
  }

  questionBack.style.visibility = state.questionIndex === 0 ? "hidden" : "visible";
}

function profileName() {
  if (!state.email) return "friend";
  return state.email.split("@")[0] || "friend";
}

function bestMatch() {
  const joined = state.answers.join(" ").toLowerCase();
  if (joined.includes("computer") || joined.includes("problem") || joined.includes("science")) return "Data & AI";
  if (joined.includes("commerce") || joined.includes("business") || joined.includes("salary")) return "Business Analytics";
  if (joined.includes("help") || joined.includes("social")) return "Psychology & Counseling";
  if (joined.includes("sport") || joined.includes("fitness")) return "Sports Management";
  return "Creative Technology";
}

function renderProfile() {
  const match = bestMatch();
  document.getElementById("profileGoal").textContent = state.guidance;
  document.getElementById("profileFit").textContent = match;
  document.getElementById("profileStyle").textContent = state.answers[2] || "Project based";
  document.getElementById("profileSummary").textContent =
    `Hi ${profileName()}! Based on your interest in ${state.answers[0] || "your selected subjects"} and your preference for ${state.answers[3] || "passion alignment"}, your strongest direction is ${match}.`;
}

function firstMentorMessage() {
  return `Hi ${profileName()} 👋 I've reviewed your profile. Based on your interest in ${state.answers[0] || "your selected subjects"} and your love for ${state.answers[3] || "growth"}, I found some excellent matches for you. Want me to walk you through them?`;
}

function renderChat() {
  if (state.chats.length === 0) {
    state.chats.push({ sender: "bot", text: firstMentorMessage() });
  }
  chatWindow.innerHTML = "";
  state.chats.forEach(chat => {
    const row = document.createElement("div");
    row.className = `message-row ${chat.sender}`;
    row.innerHTML = chat.sender === "bot"
      ? `<div class="avatar">MD</div><div class="bubble">${chat.text}</div>`
      : `<div class="bubble">${chat.text}</div><div class="avatar">${profileName().slice(0, 1).toUpperCase()}</div>`;
    chatWindow.appendChild(row);
  });
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function mentorReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("salary")) {
    return "Salary depends on the field and skill level. For your profile, start by comparing beginner roles, internships, and portfolio-based opportunities before choosing a path only for income.";
  }
  if (lower.includes("subject")) {
    return "Choose subjects that keep your best-fit path open. For your current profile, combine core academics with practical projects and communication skills.";
  }
  if (lower.includes("career") || lower.includes("match")) {
    return `Your strongest match is ${bestMatch()}. I suggest exploring 3 roles, watching day-in-the-life videos, and building one small project for each option.`;
  }
  if (lower.includes("result")) {
    return "Open the Results page for your roadmap. It includes career matches, exam direction, college search, and weekly action steps.";
  }
  return "Great question! Based on your guidance profile, I suggest exploring further. You can check your Results page for detailed recommendations, or ask me something specific about exams, colleges, or career paths.";
}

function renderRecommendations() {
  const grid = document.getElementById("recommendationGrid");
  grid.innerHTML = "";
  recommendations.forEach(item => {
    const card = document.createElement("article");
    card.className = "roadmap-card";
    card.innerHTML = `<span>${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p>`;
    grid.appendChild(card);
  });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", nextScreen);
});

document.querySelectorAll("[data-jump]").forEach(button => {
  button.addEventListener("click", () => showScreen(Number(button.dataset.jump)));
});

authForm.addEventListener("submit", event => {
  event.preventDefault();
  state.email = document.getElementById("studentEmail").value.trim();
  nextScreen();
});

guidanceCards.forEach(card => {
  card.addEventListener("click", () => {
    guidanceCards.forEach(item => item.classList.remove("selected"));
    card.classList.add("selected");
    state.guidance = card.dataset.value;
  });
});

assessmentBack.addEventListener("click", previousScreen);

questionBack.addEventListener("click", () => {
  if (state.questionIndex > 0) {
    state.questionIndex -= 1;
    renderQuestion();
  }
});

questionNext.addEventListener("click", () => {
  if (!state.answers[state.questionIndex]) return;
  if (state.questionIndex < questions.length - 1) {
    state.questionIndex += 1;
    renderQuestion();
  } else {
    showScreen(4);
  }
});

chatForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  state.chats.push({ sender: "user", text });
  state.chats.push({ sender: "bot", text: mentorReply(text) });
  chatInput.value = "";
  renderChat();
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.prompt;
    chatForm.requestSubmit();
  });
});

showScreen(0);