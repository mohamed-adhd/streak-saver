import "./style.css";

const root = document.documentElement;
const themeSwitch = document.querySelector(".theme-switch");
const themeLabel = document.querySelector(".theme-label");
const themeMeta = document.querySelector('meta[name="theme-color"]');
let preferredTheme = "day";

try {
  preferredTheme = localStorage.getItem("streak-saver-theme") || "day";
} catch {
  // Keep the default colors if browser storage is unavailable.
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  const night = theme === "night";
  themeSwitch?.setAttribute("aria-pressed", String(night));
  themeSwitch?.setAttribute("aria-label", night ? "Switch to daytime colors" : "Switch to after-hours colors");
  if (themeLabel) themeLabel.textContent = night ? "Day shift" : "After hours";
  if (themeMeta) themeMeta.content = night ? "#211239" : "#472174";
}

applyTheme(preferredTheme === "night" ? "night" : "day");
themeSwitch?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "day" ? "night" : "day";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("streak-saver-theme", nextTheme);
  } catch {
    // Theme selection still works for this visit without storage.
  }
});

const toast = document.querySelector(".toast");
let toastTimer;
document.querySelector(".copy-discord")?.addEventListener("click", async (event) => {
  const handle = event.currentTarget.dataset.copy;
  try {
    await navigator.clipboard.writeText(handle);
    if (toast) toast.textContent = `Discord username copied: ${handle}`;
  } catch {
    if (toast) toast.textContent = `Discord: ${handle}`;
  }
  toast?.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast?.classList.remove("show"), 2300);
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
}
