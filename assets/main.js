/* ============================================================
   EDIT THESE SETTINGS
   ------------------------------------------------------------
   SQUARE_SIGNUP_URL  – Square sign-up link for Tier 1 (Sydney).
   SQUARE_GLOBAL_URL  – Square sign-up link for Global (digital).
   WAITLIST_ENDPOINT  – where waitlist emails are sent. Free option:
                        create a form at https://formspree.io and paste
                        its endpoint (looks like https://formspree.io/f/abcdwxyz).
   ============================================================ */
const SQUARE_SIGNUP_URL = "https://square.link/REPLACE-WITH-YOUR-LINK";
const SQUARE_GLOBAL_URL = "https://square.link/REPLACE-WITH-GLOBAL-LINK";
const WAITLIST_ENDPOINT = "https://formspree.io/f/REPLACE-ME";

// Point every "Join the Summer Club" button at Square
document.querySelectorAll("[data-square-link]").forEach((a) => {
  a.href = SQUARE_SIGNUP_URL;
  a.target = "_blank";
  a.rel = "noopener";
});

document.querySelectorAll("[data-square-global]").forEach((a) => {
  a.href = SQUARE_GLOBAL_URL;
  a.target = "_blank";
  a.rel = "noopener";
});

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Sign-up forms (waitlist + free recipe). Both post to the same Formspree form;
// the hidden "list" field shows which one someone filled in.
document.querySelectorAll(".signup-form").forEach((form) => {
  const status = form.querySelector(".form-status");
  const isRecipe = form.classList.contains("recipe-form");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.querySelector('[name="_gotcha"]').value) return; // bot trap
    const button = form.querySelector("button");
    if (WAITLIST_ENDPOINT.includes("REPLACE-ME")) {
      status.textContent = "Sign-ups aren't connected yet. Add your form endpoint in assets/main.js.";
      return;
    }
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = isRecipe
        ? "Done! Your recipe is on its way ☕"
        : "You're on the list, babe. We'll be in touch ☀️";
    } catch {
      status.textContent = "Something went wrong. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
});
