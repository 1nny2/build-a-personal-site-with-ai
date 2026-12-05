const toc = document.getElementById("page-toc");
const toggle = document.querySelector(".toc-toggle");
const mobile = window.matchMedia("(max-width: 52rem)");
const links = [...toc.querySelectorAll("a")];
const branches = [...toc.querySelectorAll(".toc-branches")];
const beginner = links.find(link => link.hash === "#beginner");
const headings = links
  .filter(link => link !== beginner)
  .map(link => ({ link, target: document.querySelector(link.hash) }));
let current = null;
let frame;

function updateCurrent() {
  const line = mobile.matches ? document.querySelector(".site-header").offsetHeight + 32 : 36;
  let next;
  for (const { link, target } of headings) {
    if (target.getBoundingClientRect().top > line) break;
    next = link;
  }

  if (next === current) return;
  current?.removeAttribute("aria-current");
  current = next;
  current?.setAttribute("aria-current", "location");
  for (const branch of branches) {
    branch.hidden = !branch.parentElement.contains(current ?? beginner) &&
      !(branch.parentElement.contains(beginner) && current?.hash === "#why");
  }
}

function scheduleUpdate() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    updateCurrent();
  });
}

function setOpen(open) {
  toc.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => {
  const open = !toc.classList.contains("is-open");
  setOpen(open);
  if (open) (current ?? links[0]).focus();
});

toc.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const target = document.querySelector(link.hash);
  setOpen(false);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toc.classList.contains("is-open")) {
    setOpen(false);
    toggle.focus();
  }
});

for (const type of ["click", "focusin"]) {
  document.addEventListener(type, event => {
    if (!toc.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
}

mobile.addEventListener("change", () => setOpen(false));
window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("load", scheduleUpdate);
toggle.hidden = false;
document.documentElement.classList.add("toc-ready");
scheduleUpdate();
