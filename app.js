(function () {
  const STORY_DURATION_MS = 15000;
  const TELEGRAM_URL = "https://t.me/victuallyiam";
  const STORIES = [
    "assets/1.png",
    "assets/2.png",
    "assets/3.png",
    "assets/4.png",
    "assets/5.png",
    "assets/6.png",
    "assets/7.png",
    "assets/8.png",
  ];

  const image = document.getElementById("story-image");
  const progress = document.getElementById("progress");
  const tapLeft = document.getElementById("tap-left");
  const tapRight = document.getElementById("tap-right");

  let index = 0;
  let timerId = null;
  let segments = [];

  function isLast() {
    return index === STORIES.length - 1;
  }

  function buildProgress() {
    progress.innerHTML = "";
    segments = STORIES.map(() => {
      const segment = document.createElement("div");
      segment.className = "progress__segment";
      const fill = document.createElement("span");
      fill.className = "progress__fill";
      segment.appendChild(fill);
      progress.appendChild(segment);
      return segment;
    });
  }

  function clearTimer() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  }

  function updateProgress() {
    segments.forEach((segment, i) => {
      segment.classList.remove("is-done", "is-active");
      const fill = segment.querySelector(".progress__fill");

      fill.style.animation = "none";
      void fill.offsetWidth;
      fill.style.animation = "";

      if (i < index) {
        segment.classList.add("is-done");
      } else if (i === index) {
        segment.classList.add("is-active");
      }
    });
  }

  function openTelegram() {
    window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
  }

  function preloadStories() {
    return Promise.all(
      STORIES.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
          })
      )
    );
  }

  function showStory(nextIndex) {
    index = Math.max(0, Math.min(nextIndex, STORIES.length - 1));
    clearTimer();
    image.src = STORIES[index];
    updateProgress();

    if (!isLast()) {
      timerId = setTimeout(() => {
        goNext();
      }, STORY_DURATION_MS);
    }
  }

  function goPrev() {
    if (index > 0) {
      showStory(index - 1);
    } else {
      showStory(0);
    }
  }

  function goNext() {
    if (isLast()) {
      openTelegram();
      return;
    }
    showStory(index + 1);
  }

  tapLeft.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    goPrev();
  });

  tapRight.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    goNext();
  });

  buildProgress();
  preloadStories();
  showStory(0);
})();
