document.body.classList.add('mira-dark-mode-active');

console.log("Mira's dark mode loaded.");

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.addedNodes.length) {
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });
