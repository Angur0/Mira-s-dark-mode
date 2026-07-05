// A lightweight content script to add a class to the body for our CSS scoping if needed,
// and to dynamically observe and apply changes if Docs rewrites the DOM.

document.body.classList.add('mira-dark-mode-active');

console.log("Mira's dark mode loaded.");

// Example of a mutation observer if we need to dynamically revert filters on images
// that Google Docs loads asynchronously:
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.addedNodes.length) {
      // Find new images and apply the inversion revert class if needed
      // (Handled mostly by CSS, but here as a placeholder for complex logic)
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });
