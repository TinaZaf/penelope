/* ============================================================
   EDIT THESE SETTINGS
   ------------------------------------------------------------
   SQUARE_LINKS       – the Square subscription sign-up link for each club.
                        (Founders Club is by application: send accepted
                        members their Square link directly.)
   WAITLIST_ENDPOINT  – where waitlist / free recipe emails are sent. Free option:
                        create a form at https://formspree.io and paste
                        its endpoint (looks like https://formspree.io/f/abcdwxyz).
   ============================================================ */
const SQUARE_LINKS = {
  social:   "https://checkout.square.site/merchant/MLEHAQ35EVVGC/checkout/YQUORTHQHQFIEVFCZKCFMBVR",
  recipe:   "https://square.link/REPLACE-WITH-RECIPE-CLUB-LINK",
  beans:    "https://square.link/REPLACE-WITH-RECIPE-PLUS-BEANS-LINK",
  workspace:"https://square.link/REPLACE-WITH-SOCIAL-PLUS-WORKSPACE-LINK", // $49/month plan
};
const WAITLIST_ENDPOINT = "https://formspree.io/f/xzegpagy";

// FOUNDING SPOTS COUNTER (home page)
// Change SPOTS_TAKEN to the number of founding members who have signed up.
const SPOTS_TOTAL = 50;
const SPOTS_TAKEN = 0;

// Founding spots counter
(function () {
  const box = document.querySelector("[data-spots]");
  if (!box) return;
  const taken = Math.min(Math.max(SPOTS_TAKEN, 0), SPOTS_TOTAL);
  const left = SPOTS_TOTAL - taken;
  box.querySelector("[data-spots-left]").textContent = left;
  box.querySelector("[data-spots-fill]").style.width = Math.max(taken / SPOTS_TOTAL * 100, 3) + "%";
  box.querySelector(".spots-bar").setAttribute("aria-valuenow", taken);
  const note = box.querySelector("[data-spots-note]");
  const btn = document.querySelector("[data-spots-btn]");
  if (taken === 0) {
    box.classList.add("is-open");
    box.querySelector(".spots-head").innerHTML = "<span class=\"spots-live\">Now open</span><span><strong>Only 50</strong> spots</span>";
  } else if (left === 0) {
    box.classList.add("is-full");
    box.querySelector(".spots-head").innerHTML = "<span class=\"spots-live\">Founding spots</span><span><strong>Sold out</strong></span>";
    note.textContent = "All 50 founding spots are taken. Get on the list for the second drop.";
    if (btn) { btn.removeAttribute("data-square"); btn.href = "join.html#waitlist"; btn.textContent = "Join the waitlist"; }
  } else if (left <= 10) {
    note.textContent = "Only " + left + " founding " + (left === 1 ? "spot" : "spots") + " left at $39/month. Then sign-ups close until the second drop.";
  }
})();

// Point every Join button at the right Square plan
document.querySelectorAll("[data-square]").forEach((a) => {
  const url = SQUARE_LINKS[a.dataset.square];
  if (!url || url.includes("REPLACE")) {
    if (a.hasAttribute("data-hide-until-linked")) a.hidden = true;
    return;
  }
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
});

// Membership page: on phones, show one club at a time
const switcher = document.querySelector(".tier-switch");
if (switcher) {
  document.documentElement.classList.add("has-tier-switch");
  const show = (name) => {
    switcher.querySelectorAll("button").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.tier === name)));
    document.querySelectorAll(".tiers-3 .tier").forEach((t) =>
      t.classList.toggle("is-active", t.id === "tier-" + name));
  };
  switcher.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tier]");
    if (b) show(b.dataset.tier);
  });
  const fromHash = location.hash.replace("#tier-", "");
  show(["social", "business", "recipe"].includes(fromHash) ? fromHash : "social");
}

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

// Sign-up forms (first access, free recipe, applications). All post to one Formspree form;
// the hidden "list" field shows which one someone filled in.
document.querySelectorAll(".signup-form").forEach((form) => {
  const status = form.querySelector(".form-status");
  const isRecipe = form.classList.contains("recipe-form");
  const custom = form.dataset.success;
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
      if (!res.ok) {
        // Show Formspree's own message when it gives one (e.g. an invalid email)
        let msg = "Something went wrong. Please try again.";
        try {
          const data = await res.json();
          if (data.errors && data.errors.length) msg = data.errors.map((er) => er.message).join(" ");
        } catch {}
        status.textContent = msg;
        return;
      }
      form.reset();
      status.textContent = custom ? custom : isRecipe
        ? "Thanks! We'll email you a Penelope cold foam recipe soon ☕"
        : "You're on the list, babe. We'll be in touch ☀️";
    } catch {
      status.textContent = "Something went wrong. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
});
