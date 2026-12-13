const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px)");
const opening = document.querySelector(".opening");
const trio = opening.querySelector(".pizza-trio");
const atlasColumns = 3;
const keyframes = [0, .13, .25, .38, .50, .62, .74, .85, .95];
const captions = {
  pizza: [
    "La pâte étalée", "La sauce en spirale", "La base tomate",
    "La mozzarella", "L’emmental", "Les olives noires",
    "À la sortie du four", "La découpe", "La part du jour · 2 €",
  ],
  crousty: [
    "Le bol", "Le riz", "Le riz", "Le poulet tandoori",
    "Le poulet tandoori", "Le poulet tandoori", "La sauce",
    "La sauce", "Les oignons frits",
  ],
};

const scenes = Array.from(document.querySelectorAll("[data-preparation]"), (element) => {
  const canvas = element.querySelector(".prep-frames");
  return {
    element,
    canvas,
    context: canvas.getContext("2d"),
    stage: element.querySelector(".prep-stage"),
    label: element.querySelector(".prep-step"),
    captions: captions[element.dataset.preparation],
    atlas: null,
    loading: false,
    previousFrame: "",
  };
});

let frameRequest = 0;

function progressBetween(progress, start, end) {
  return Math.min(1, Math.max(0, (progress - start) / Math.max(end - start, .001)));
}

function drawAtlasFrame(scene, index, alpha) {
  const { canvas, context, atlas } = scene;
  const x = (index % atlasColumns) * canvas.width;
  const y = Math.floor(index / atlasColumns) * canvas.height;
  context.globalAlpha = alpha;
  context.drawImage(atlas, x, y, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
}

function renderSequence(scene, progress) {
  if (!scene.atlas) {
    return;
  }

  const first = keyframes.findLastIndex((stop) => progress >= stop);
  const next = Math.min(first + 1, keyframes.length - 1);
  const position = progressBetween(progress, keyframes[first], keyframes[next]);
  const eased = position * position * (3 - 2 * position);
  const blend = first === next ? 0 : Math.round(eased * 64) / 64;
  const frameKey = first + ":" + blend;

  if (frameKey !== scene.previousFrame) {
    scene.context.clearRect(0, 0, scene.canvas.width, scene.canvas.height);
    drawAtlasFrame(scene, first, 1 - blend);
    if (blend) {
      // Both frames contribute to alpha without darkening their matching edges.
      scene.context.globalCompositeOperation = "lighter";
      drawAtlasFrame(scene, next, blend);
      scene.context.globalCompositeOperation = "source-over";
    }
    scene.context.globalAlpha = 1;
    const visibleFrame = blend < .5 ? first : next;
    scene.canvas.dataset.frame = visibleFrame + 1;
    scene.label.textContent = scene.captions[visibleFrame];
    scene.previousFrame = frameKey;
  }

  scene.stage.style.setProperty("--scene-progress", progress);
  scene.canvas.classList.add("is-ready");
}

function renderPreparations() {
  frameRequest = 0;

  const openingBounds = opening.getBoundingClientRect();
  const sceneProgress = scenes.map(({ element, stage }) => {
    const bounds = element.getBoundingClientRect();
    const travel = Math.max(1, bounds.height - stage.getBoundingClientRect().height);
    return progressBetween(-bounds.top, 0, travel);
  });

  trio.style.setProperty("--hero-pace", progressBetween(-openingBounds.top, 0, openingBounds.height));
  for (const [index, scene] of scenes.entries()) {
    renderSequence(scene, sceneProgress[index]);
  }
}

function schedulePreparations() {
  if (!frameRequest) {
    frameRequest = requestAnimationFrame(renderPreparations);
  }
}

function updateMotionPreference() {
  document.documentElement.classList.toggle("has-scroll-scenes", !motionPreference.matches);
  if (motionPreference.matches) {
    window.removeEventListener("scroll", schedulePreparations);
    window.removeEventListener("resize", schedulePreparations);
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    trio.style.removeProperty("--hero-pace");
    for (const scene of scenes) {
      scene.stage.style.removeProperty("--scene-progress");
      scene.canvas.classList.remove("is-ready");
      scene.previousFrame = "";
      scene.label.textContent = scene.captions.at(-1);
    }
    return;
  }

  window.addEventListener("scroll", schedulePreparations, { passive: true });
  window.addEventListener("resize", schedulePreparations);
  renderPreparations();
}

async function loadPreparation(scene) {
  try {
    if (!scene.context) {
      throw new Error("Missing canvas context");
    }
    const atlas = new Image();
    atlas.src = scene.canvas.dataset.sheet;
    await atlas.decode();
    if (atlas.naturalWidth !== scene.canvas.width * atlasColumns
      || atlas.naturalHeight !== scene.canvas.height * atlasColumns) {
      throw new Error("Unexpected preparation frame dimensions");
    }
    scene.atlas = atlas;
    if (!motionPreference.matches) {
      schedulePreparations();
    }
  } catch {
    scene.element.classList.add("is-still");
    scene.label.textContent = scene.captions.at(-1);
    if (!motionPreference.matches) {
      schedulePreparations();
    }
  }
}

function startPreparations() {
  updateMotionPreference();
  if (!motionPreference.matches) {
    for (const scene of scenes) {
      if (!scene.atlas && !scene.element.classList.contains("is-still") && !scene.loading) {
        scene.loading = true;
        loadPreparation(scene);
      }
    }
  }
}

startPreparations();
motionPreference.addEventListener("change", startPreparations);

const menuControls = document.querySelector(".menu-controls");
const categoryButtons = Array.from(menuControls.querySelectorAll("button"));
const categories = new Map(categoryButtons.map((button) => {
  const id = button.getAttribute("aria-controls");
  return [id, { button, panel: document.getElementById(id) }];
}));

function showCategory(selectedId) {
  for (const [id, { button, panel }] of categories) {
    const active = id === selectedId;
    button.setAttribute("aria-pressed", String(active));
    panel.hidden = !active;
  }
}

function categoryFromHash() {
  const id = location.hash.slice(1);
  return categories.has(id) ? id : null;
}

for (const [id, { button }] of categories) {
  button.addEventListener("click", () => showCategory(id));
}

for (const link of document.querySelectorAll('a[href^="#carte-"]')) {
  link.addEventListener("click", () => showCategory(link.hash.slice(1)));
}

window.addEventListener("hashchange", () => {
  const id = categoryFromHash();
  if (id && categories.get(id).panel.hidden) {
    showCategory(id);
    categories.get(id).panel.scrollIntoView();
  }
});

showCategory(categoryFromHash() ?? "carte-pizzas");
menuControls.hidden = false;
