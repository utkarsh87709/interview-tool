const form = document.getElementById("interview-form");
const submitBtn = document.getElementById("submit-btn");
const btnLabel = document.getElementById("btn-label");
const btnSpinner = document.getElementById("btn-spinner");
const output = document.getElementById("output");
const questionsText = document.getElementById("questions-text");
const researchText = document.getElementById("research-text");
const errorBox = document.getElementById("error-box");
const toggleResearch = document.getElementById("toggle-research");

toggleResearch.addEventListener("click", () => {
  const hidden = researchText.classList.toggle("hidden");
  toggleResearch.textContent = hidden ? "Show Research" : "Hide Research";
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    const text = document.getElementById(targetId).textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = "Copy";
        btn.classList.remove("copied");
      }, 2000);
    });
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  setLoading(true);
  hideError();
  output.classList.add("hidden");

  const payload = {
    name: form.name.value.trim(),
    title: form.title.value.trim(),
    company: form.company.value.trim(),
    country: form.country.value.trim(),
    publication: form.publication.value.trim(),
    media_country: form.media_country.value.trim(),
    interviewee_type: form.interviewee_type.value,
  };

  try {
    const res = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      showError(data.error || "Something went wrong. Please try again.");
      return;
    }

    questionsText.textContent = data.questions;
    researchText.textContent = data.research;
    researchText.classList.add("hidden");
    toggleResearch.textContent = "Show Research";
    output.classList.remove("hidden");
    output.scrollIntoView({ behavior: "smooth", block: "start" });

  } catch (err) {
    showError("Network error. Is the server running?");
  } finally {
    setLoading(false);
  }
});

function setLoading(loading) {
  submitBtn.disabled = loading;
  btnLabel.textContent = loading ? "Generating…" : "Generate Questions";
  btnSpinner.classList.toggle("hidden", !loading);
}

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.classList.add("hidden");
  errorBox.textContent = "";
}
