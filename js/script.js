// Attach one handler for all read-more buttons using a shared class + data-target.

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".read-more");

  buttons.forEach((btn) => {
    const targetId = btn.dataset.target;
    if (!targetId) return;
    const content = document.getElementById(targetId);
    if (!content) return;

    btn.addEventListener("click", () => {
      const isClamped = content.classList.toggle("line-clamp-6");
      // Update button label and aria attribute
      btn.textContent = isClamped ? "Read More" : "Show Less";
      btn.setAttribute("aria-expanded", String(!isClamped));
    });
  });
});
