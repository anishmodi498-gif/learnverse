const searchInput = document.getElementById("courseSearch");
const courseCards = document.querySelectorAll(".course-card");
const emptyMessage = document.getElementById("emptyMessage");
const toast = document.getElementById("toast");
const themeToggle = document.getElementById("themeToggle");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// Search courses
searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  courseCards.forEach(function (card) {
    const searchableText =
      (card.innerText + " " + card.dataset.search).toLowerCase();

    const matches = searchableText.includes(searchText);
    card.hidden = !matches;

    if (matches) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
});

// Course buttons
document.querySelectorAll(".course-button").forEach(function (button) {
  button.addEventListener("click", function () {
    showToast(button.dataset.course + " is coming soon!");
  });
});

// Dark mode
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  const darkModeOn = document.body.classList.contains("dark");
  themeToggle.textContent = darkModeOn ? "☀" : "☾";
});

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();
/* ===== Learnverse AI & Google Quiz ===== */
const aiQuestions = [
  {
    q: "What is the best first step if an AI gives you a citation or statistic you've never seen before?",
    options: [
      "Copy it straight into your report",
      "Verify it using a trusted primary source",
      "Ask the same AI if it is true",
      "Trust it if the tone sounds confident"
    ],
    correct: 1
  },
  {
    q: "Why can an AI model sometimes produce biased hiring or recommendation results?",
    options: [
      "Because it learns patterns from historical data that may contain bias",
      "Because the screen brightness is too high",
      "Because it runs without an internet connection",
      "Because all AI models randomly guess every answer"
    ],
    correct: 0
  },
  {
    q: "Before pasting a class spreadsheet into an AI tool for analysis, what should you remove?",
    options: [
      "The column headings",
      "All numbers and percentages",
      "Classmates' names, phone numbers, and personal IDs",
      "The date of the assignment"
    ],
    correct: 2
  }
];

let aiIndex = 0;
const aiQText = document.getElementById("aiQuestionText");
const aiQCount = document.getElementById("aiQuestionCount");
const aiAnsBox = document.getElementById("aiAnswers");
const aiFeedback = document.getElementById("aiFeedback");
const aiNextBtn = document.getElementById("aiNextBtn");
const aiResetBtn = document.getElementById("aiResetBtn");

function renderAiQuestion() {
  if (!aiQText) return;
  const item = aiQuestions[aiIndex];
  aiQCount.textContent = `QUESTION ${aiIndex + 1} / ${aiQuestions.length}`;
  aiQText.textContent = item.q;
  aiFeedback.textContent = "Choose an answer to check your understanding.";
  aiNextBtn.style.display = "none";
  aiAnsBox.innerHTML = "";

  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const allBtns = aiAnsBox.querySelectorAll(".answer");
      allBtns.forEach(b => { b.disabled = true; b.classList.add("disabled"); });
      if (i === item.correct) {
        btn.classList.add("correct");
        aiFeedback.textContent = "Correct! Nice work.";
      } else {
        btn.classList.add("incorrect");
        allBtns[item.correct].classList.add("correct");
        aiFeedback.textContent = "Not quite — the right answer is highlighted in green.";
      }
      if (aiIndex < aiQuestions.length - 1) {
        aiNextBtn.style.display = "inline-block";
      }
    });
    aiAnsBox.appendChild(btn);
  });
}



if (aiNextBtn) {
  aiNextBtn.addEventListener("click", () => {
    aiIndex++;
    renderAiQuestion();
  });
}

if (aiResetBtn) {
  aiResetBtn.addEventListener("click", () => {
    aiIndex = 0;
    renderAiQuestion();
  });
}

renderAiQuestion();
/* ===== Learnverse AI Doubt Solver ===== */
const chatBox = document.getElementById("chatBox");
const doubtInput = document.getElementById("doubtInput");
const sendDoubtBtn = document.getElementById("sendDoubtBtn");

function addChatMessage(text, isUser = false) {
  const msg = document.createElement("div");
  msg.style.padding = "10px 14px";
  msg.style.borderRadius = "10px";
  msg.style.fontSize = "0.92rem";
  msg.style.maxWidth = "85%";
  msg.style.alignSelf = isUser ? "flex-end" : "flex-start";
  msg.style.background = isUser ? "#1d4d3e" : "#ffffff";
  msg.style.color = isUser ? "#ffffff" : "#1b2420";
  msg.style.border = isUser ? "none" : "1px solid #e4ddd2";
  msg.innerHTML = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getSmartReply(q) {
  const text = q.toLowerCase();

  // Percentage calculator: e.g. "15% of 200"
  const pctMatch = text.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/);
  if (pctMatch) {
    const p = parseFloat(pctMatch[1]);
    const n = parseFloat(pctMatch[2]);
    const ans = (p / 100) * n;
    return `<b>Formula:</b> (${p} ÷ 100) × ${n}<br><b>Answer:</b> ${ans}`;
  }

  // Basic math expression: e.g. "25 * 4 + 10"
  if (/^[\d\s+\-*/().]+$/.test(text.trim())) {
    try {
      const result = Function(`"use strict"; return (${text})`)();
      return `<b>Calculation:</b> ${text}<br><b>Answer:</b> ${result}`;
    } catch {}
  }

  if (text.includes("armstrong")) {
    return "<b>Armstrong number</b> wo number hota hai jiske har digit ko total digits ki power se raise karke sum karein to wahi number wapas aaye. Example: 153 = 1³ + 5³ + 3³.";
  }
  if (text.includes("prime")) {
    return "<b>Prime number</b> sirf 1 aur apne aap se divide hota hai (e.g., 2, 3, 5, 7, 11). C mein loop 2 se n/2 tak chala kar `%` check karte hain.";
  }
  if (text.includes("ai") || text.includes("artificial intelligence")) {
    return "<b>AI (Artificial Intelligence)</b> machines ko data se patterns seekhne, reasoning karne, aur human-like decisions lene ki capability deta hai. Always verify AI facts from trusted sources!";
  }
  if (text.includes("gate")) {
    return "<b>GATE</b> exam ke liye CS/DA/Maths fundamentals strong rakho: Discrete Maths, C/DSA, Probability, aur Linear Algebra sabse high-weightage topics hain.";
  }

  return "Good question! Filhaal main Maths (jaise <i>15% of 200</i>), basic calculations, aur C/AI/GATE doubts solve kar sakta hoon. Koi specific topic ya equation likho!";
}

if (sendDoubtBtn && doubtInput && chatBox) {
  const handleSend = () => {
    const query = doubtInput.value.trim();
    if (!query) return;
    addChatMessage(query, true);
    doubtInput.value = "";
    setTimeout(() => {
      addChatMessage(getSmartReply(query), false);
    }, 300);
  };

  sendDoubtBtn.addEventListener("click", handleSend);
  doubtInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

