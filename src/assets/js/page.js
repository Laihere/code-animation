// Page controls. The animations themselves live in each sketch.js.

// Play / pause: sketches check canvas.dataset.paused every frame.
const canvas = document.querySelector("canvas.art");
const playButton = document.querySelector("[data-play]");

if (canvas && playButton) {
  const setPaused = (paused) => {
    canvas.dataset.paused = String(paused);
    playButton.textContent = paused ? "Play" : "Pause";
  };
  // Respect the device's "reduce motion" setting: start paused.
  setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  playButton.addEventListener("click", () => setPaused(canvas.dataset.paused !== "true"));
}

// Copy buttons: data-copy holds the id of the element whose text to copy.
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const text = document.getElementById(button.dataset.copy).textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed: select the code instead";
    }
    setTimeout(() => (button.textContent = "Copy code"), 2000);
  });
}
