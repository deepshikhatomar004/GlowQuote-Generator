const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const tweetBtn = document.getElementById("tweetBtn");
const statusBox = document.getElementById("status");

const fallbackQuotes = [
  {
    quote: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier"
  },
  {
    quote: "Dream big. Start small. Act now.",
    author: "Robin Sharma"
  },
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    quote: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
  }
];

function setStatus(message) {
  statusBox.textContent = message;
}

function renderQuote(data) {
  quoteText.textContent = `“${data.quote}”`;
  quoteAuthor.textContent = `— ${data.author}`;
}

function getFallbackQuote() {
  return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
}

async function fetchQuote() {
  setStatus("Loading...");
  newQuoteBtn.disabled = true;
  newQuoteBtn.textContent = "Loading...";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();
    renderQuote(data);
    setStatus("Live Quote Loaded");
  } catch (error) {
    renderQuote(getFallbackQuote());
    setStatus("Offline Fallback Quote");
  } finally {
    newQuoteBtn.disabled = false;
    newQuoteBtn.textContent = "✨ New Quote";
  }
}

function copyQuote() {
  const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  navigator.clipboard.writeText(text)
    .then(() => setStatus("Quote Copied"))
    .catch(() => setStatus("Copy Failed"));
}

function shareOnTwitter() {
  const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(twitterUrl, "_blank");
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("glowquote-theme", theme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

newQuoteBtn.addEventListener("click", fetchQuote);
copyBtn.addEventListener("click", copyQuote);
tweetBtn.addEventListener("click", shareOnTwitter);

const savedTheme = localStorage.getItem("glowquote-theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme("light");
}

fetchQuote();
