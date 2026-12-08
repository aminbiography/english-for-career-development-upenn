document.addEventListener("DOMContentLoaded", () => {
  const options = [...document.querySelectorAll(".quiz-option")];
  const feedback = document.getElementById("quiz-feedback");
  const reset = document.getElementById("quiz-reset");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => {
        item.classList.remove("is-correct", "is-wrong");
        item.disabled = true;
      });
      const correct = option.dataset.answer === "correct";
      option.classList.add(correct ? "is-correct" : "is-wrong");
      feedback.textContent = correct
        ? "Correct. The simple present uses the base verb with I, you, we, and they."
        : "Not quite. Use the simple present: subject + base verb (for example, “I manage”).";
    });
  });

  reset?.addEventListener("click", () => {
    options.forEach((item) => {
      item.disabled = false;
      item.classList.remove("is-correct", "is-wrong");
    });
    feedback.textContent = "Choose an answer to check your understanding.";
  });

  const navLinks = [...document.querySelectorAll(".top-nav a[href^='#']")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
});
