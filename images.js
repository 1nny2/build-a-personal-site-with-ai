const viewer = document.getElementById("image-viewer");
const image = viewer.querySelector("img");
const closeButton = viewer.querySelector("button");
const previews = new Map();
let activePreview;

function syncPreview() {
  const selection = history.state?.tutorialImage;
  const link = previews.get(selection?.source);
  if (!link) {
    if (viewer.open) {
      const previous = activePreview;
      viewer.close();
      previous.link.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        if (!viewer.open) window.scrollTo(previous.x, previous.y);
      });
    }
    return;
  }

  activePreview = { ...selection, link };
  image.alt = link.querySelector("img").alt;
  image.src = link.href;
  if (!viewer.open) viewer.showModal();
}

function closePreview() {
  if (viewer.open && previews.has(history.state?.tutorialImage?.source)) history.back();
}

if (typeof viewer.showModal === "function") {
  for (const link of document.querySelectorAll("[data-image-preview]")) {
    const source = link.getAttribute("href");
    previews.set(source, link);
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const tutorialImage = { source, x: window.scrollX, y: window.scrollY };
      history.pushState({ ...history.state, tutorialImage }, "");
      syncPreview();
    });
  }

  closeButton.addEventListener("click", closePreview);
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    closePreview();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closePreview();
  });
  window.addEventListener("popstate", syncPreview);
  syncPreview();
}
