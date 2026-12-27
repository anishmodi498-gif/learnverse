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
