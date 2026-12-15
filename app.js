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

  const app = document.getElementById("app");
  const image = document.getElementById("story-image");
  const progress = document.getElementById("progress");
  const tapZones = document.getElementById("tap-zones");
  const tapLeft = document.getElementById("tap-left");
  const tapRight = document.getElementById("tap-right");

  let index = 0;
  let timerId = null;
  let segments = [];
  let ready = false;
  const cache = new Map();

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
            img.decoding = "async";
            img.onload = () => {
              cache.set(src, img);
              resolve();
            };
            img.onerror = resolve;
            img.src = src;
          })
      )
    );
  }

  function showStory(nextIndex) {
    if (!ready) {
      return;
    }

    index = Math.max(0, Math.min(nextIndex, STORIES.length - 1));
    clearTimer();

    const src = STORIES[index];
    const cached = cache.get(src);
    image.src = cached ? cached.src : src;
    updateProgress();

    if (!isLast()) {
      timerId = setTimeout(() => {
        goNext();
      }, STORY_DURATION_MS);
    }
  }

  function goPrev() {
    if (!ready) {
      return;
    }
    if (index > 0) {
      showStory(index - 1);
    } else {
      showStory(0);
    }
  }

  function goNext() {
    if (!ready) {
      return;
    }
    if (isLast()) {
      openTelegram();
      return;
    }
    showStory(index + 1);
  }

  function startStories() {
    ready = true;
    app.classList.remove("is-loading");
    tapZones.hidden = false;
    showStory(0);
  }

  tapLeft.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    goPrev();
  });

  tapRight.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    goNext();
  });

  function wait(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  buildProgress();
  Promise.all([preloadStories(), wait(3000)]).then(startStories);
})();
