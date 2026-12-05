const status = document.getElementById("copy-status");
let dismissStatus;

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    const prompt = document.getElementById(button.dataset.copy);

    try {
      await navigator.clipboard.writeText(prompt.textContent.trim());
      status.textContent = "提示词已复制";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(prompt);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "已选中提示词，请按 Ctrl+C 或 Command+C 复制";
    }

    status.hidden = false;
    clearTimeout(dismissStatus);
    dismissStatus = setTimeout(() => { status.hidden = true; }, 4500);
  });
}
