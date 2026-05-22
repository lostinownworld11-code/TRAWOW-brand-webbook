const NAV_ITEMS = [
  { id: "home", label: "Home", short: "H" },
  { id: "about", label: "About Us", short: "A" },
  { id: "challenges", label: "Challenges & Solutions", short: "CS" },
  { id: "system", label: "System Master", short: "SM" },
  { id: "orders", label: "Order Processing", short: "OP" },
  { id: "products", label: "Product Range", short: "PR" },
  { id: "clients", label: "Clients", short: "CL" },
  { id: "testimonials", label: "Testimonials", short: "T" },
  { id: "contact", label: "Contact", short: "C" },
];

const SECTIONS = [
  { id: "home", label: "Home", pages: [1], type: "home" },
  { id: "about", label: "About Us", pages: [2], type: "stack" },
  { id: "challenges", label: "Challenges & Solutions", pages: [3, 4, 5, 6, 7], type: "stack", rail: true },
  { id: "system", label: "System Master", pages: [8, 9, 10], type: "stack", rail: true },
  { id: "orders", label: "Order Processing", pages: [11, 12, 13], type: "stack", rail: true },
  { id: "products", label: "Product Range", pages: [14, 15, 16, 17, 18, 19, 20], type: "slider", rail: true },
  { id: "clients", label: "Clients", pages: [21, 22], type: "stack", rail: true },
  { id: "testimonials", label: "Testimonials", pages: [23], type: "stack" },
  { id: "contact", label: "Contact", pages: [24], type: "contact" },
];

const PAGE_TITLES = {
  1: "Your Reliable Campaign Partner",
  2: "Speedy, Customised products because your time is priceless",
  3: "Challenges, Its Impacts, Solutions - WhatsApp enquiry",
  4: "Gift selection guide",
  5: "Logistics and fulfillment solution",
  6: "In-house sampling within 48 hours",
  7: "Product re-engineering and design optimization",
  8: "Need for developing System Master",
  9: "System Master Sheet",
  10: "System Master Sheet view",
  11: "Order management steps",
  12: "Order processing sheet",
  13: "Packing and dispatch sheet",
  14: "Our Products Range",
  15: "Trolley Bags and Backpack",
  16: "Gym Bags, Weekenders, Laptop Bags",
  17: "Duffle Bags",
  18: "Sling Bags and Table Accessories",
  19: "Travel Accessories and Ladies Accessories",
  20: "Combo Sets",
  21: "Trusted by the best - Our Clients",
  22: "Why Clients Value Us",
  23: "Our Client Testimonials",
  24: "Contact Us",
};

const PAGE_EFFECTS = {
  2: {
    metrics: [
      { left: "25.9%", top: "44.4%", value: 20, suffix: "+" },
      { left: "41.6%", top: "44.4%", value: 510, suffix: "" },
      { left: "57.8%", top: "44.4%", value: 19, suffix: "" },
      { left: "75.8%", top: "44.4%", value: 300, suffix: "+" },
    ],
  },
  3: { spotlights: "triptych" },
  4: { spotlights: "triptych" },
  5: { spotlights: "triptych" },
  6: { spotlights: "wideTriptych" },
  7: { spotlights: "wideTriptych" },
  22: { spotlights: "values" },
  23: { spotlights: "testimonials" },
};

const SPOTLIGHT_PRESETS = {
  triptych: [
    { left: "4.1%", top: "14.4%", width: "22.9%", height: "82.2%", delay: "0ms" },
    { left: "32.8%", top: "14.4%", width: "23.5%", height: "82.2%", delay: "220ms" },
    { left: "60.3%", top: "14.4%", width: "38.2%", height: "82.2%", delay: "440ms" },
  ],
  wideTriptych: [
    { left: "3.9%", top: "5.7%", width: "23.2%", height: "91.0%", delay: "0ms" },
    { left: "32.8%", top: "5.7%", width: "22.4%", height: "91.0%", delay: "220ms" },
    { left: "56.9%", top: "5.7%", width: "39.5%", height: "91.0%", delay: "440ms" },
  ],
  values: [
    { left: "5.6%", top: "22.3%", width: "28.4%", height: "32.5%", radius: "22px", delay: "0ms" },
    { left: "35.7%", top: "22.3%", width: "28.9%", height: "32.5%", radius: "22px", delay: "160ms" },
    { left: "66.5%", top: "22.3%", width: "28.3%", height: "32.5%", radius: "22px", delay: "320ms" },
    { left: "5.6%", top: "57.2%", width: "28.4%", height: "32.5%", radius: "22px", delay: "480ms" },
    { left: "35.7%", top: "57.2%", width: "28.9%", height: "32.5%", radius: "22px", delay: "640ms" },
    { left: "66.5%", top: "57.2%", width: "28.3%", height: "32.5%", radius: "22px", delay: "800ms" },
  ],
  testimonials: [
    { left: "63.0%", top: "13.0%", width: "22.6%", height: "14.6%", radius: "8px" },
    { left: "38.9%", top: "22.5%", width: "22.3%", height: "14.7%", radius: "8px" },
    { left: "67.1%", top: "31.2%", width: "22.6%", height: "14.7%", radius: "8px" },
    { left: "33.8%", top: "40.8%", width: "23.4%", height: "14.7%", radius: "8px" },
    { left: "9.0%", top: "48.4%", width: "22.5%", height: "14.7%", radius: "8px" },
    { left: "60.5%", top: "50.8%", width: "22.8%", height: "14.7%", radius: "8px" },
    { left: "34.5%", top: "58.2%", width: "23.2%", height: "15.1%", radius: "8px" },
  ],
};

let pageManifest = new Map();
let activeSectionId = "";
let testimonialTimer = null;

document.addEventListener("DOMContentLoaded", init);

async function init() {
  buildNavigation();
  await loadManifest();
  buildWebbook();
  setupScrolling();
  setupObservers();
  setupProductSliders();
  setupPointerMotion();
  setupTestimonialCycle();
  updateActiveFromScroll();
  updateScrollProgress();
}

async function loadManifest() {
  try {
    const response = await fetch("assets/pages/manifest.json", { cache: "force-cache" });
    if (!response.ok) throw new Error("Manifest unavailable");
    const manifest = await response.json();
    pageManifest = new Map(manifest.map((page) => [page.page, page]));
  } catch {
    pageManifest = new Map(
      Array.from({ length: 24 }, (_, index) => {
        const page = index + 1;
        return [
          page,
          {
            page,
            file: `assets/pages/page-${String(page).padStart(2, "0")}.png`,
            text: PAGE_TITLES[page],
          },
        ];
      }),
    );
  }
}

function buildNavigation() {
  const topTabs = document.querySelector(".top-tabs");
  const sideTabs = document.querySelector(".side-tabs");

  topTabs.innerHTML = "";
  sideTabs.innerHTML = "";

  NAV_ITEMS.forEach((item) => {
    const topButton = document.createElement("button");
    topButton.className = "nav-link";
    topButton.type = "button";
    topButton.dataset.target = item.id;
    topButton.textContent = item.label;
    topTabs.append(topButton);

    const sideButton = document.createElement("button");
    sideButton.className = "side-tab";
    sideButton.type = "button";
    sideButton.dataset.target = item.id;
    sideButton.innerHTML = `<strong>${item.short}</strong><span>${item.label}</span>`;
    sideTabs.append(sideButton);
  });
}

function buildWebbook() {
  const webbook = document.getElementById("webbook");
  webbook.innerHTML = "";

  SECTIONS.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.id = section.id;
    sectionEl.className = `webbook-section section-${section.id}${section.type === "home" ? " landing" : ""}`;
    sectionEl.dataset.section = section.id;

    const heading = document.createElement("h2");
    heading.className = "sr-only";
    heading.textContent = section.label;
    sectionEl.append(heading);

    if (section.type === "home") {
      sectionEl.append(createHero(section));
    } else {
      if (section.rail) sectionEl.append(createRail(section.pages.length));

      if (section.type === "slider") {
        sectionEl.append(createSlider(section));
      } else {
        const stack = document.createElement("div");
        stack.className = "section-stack";
        section.pages.forEach((page) => stack.append(createPageFrame(page, section.id)));
        sectionEl.append(stack);

        if (section.type === "contact") {
          sectionEl.append(createContactActions());
        }
      }
    }

    webbook.append(sectionEl);
  });
}

function createHero(section) {
  const stage = document.createElement("div");
  stage.className = "hero-stage";
  const frame = createPageFrame(section.pages[0], section.id, { hero: true, eager: true });
  const cta = document.createElement("a");
  cta.className = "explore-button";
  cta.href = "#about";
  cta.dataset.scroll = "";
  cta.innerHTML = "Explore <i aria-hidden=\"true\">&gt;</i>";
  stage.append(frame, cta);
  return stage;
}

function createSlider(section) {
  const slider = document.createElement("div");
  slider.className = "product-slider";

  const previous = document.createElement("button");
  previous.className = "slider-control prev";
  previous.type = "button";
  previous.dataset.direction = "-1";
  previous.setAttribute("aria-label", "Previous product page");
  previous.innerHTML = arrowIcon("left");

  const next = document.createElement("button");
  next.className = "slider-control next";
  next.type = "button";
  next.dataset.direction = "1";
  next.setAttribute("aria-label", "Next product page");
  next.innerHTML = arrowIcon("right");

  const track = document.createElement("div");
  track.className = "product-track";
  track.tabIndex = 0;
  section.pages.forEach((page) => track.append(createPageFrame(page, section.id)));

  const progress = document.createElement("div");
  progress.className = "slider-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";

  slider.append(previous, track, next, progress);
  return slider;
}

function createPageFrame(pageNumber, sectionId, options = {}) {
  const page = pageManifest.get(pageNumber) || {};
  const effect = PAGE_EFFECTS[pageNumber] || {};
  const figure = document.createElement("figure");
  figure.className = `page-frame${options.hero ? " hero-frame" : ""}`;
  figure.dataset.page = String(pageNumber);
  figure.dataset.section = sectionId;
  figure.tabIndex = 0;

  const image = document.createElement("img");
  image.className = "page-image";
  image.src = page.file || `assets/pages/page-${String(pageNumber).padStart(2, "0")}.png`;
  image.alt = PAGE_TITLES[pageNumber] || `TRAWOW deck page ${pageNumber}`;
  image.decoding = "async";
  image.loading = options.eager ? "eager" : "lazy";
  if (options.eager) image.fetchPriority = "high";

  const caption = document.createElement("figcaption");
  caption.className = "sr-only";
  caption.textContent = page.text ? `TRAWOW page ${pageNumber}: ${page.text}` : image.alt;

  figure.append(image, caption);

  if (effect.metrics) addMetrics(figure, effect.metrics);
  if (effect.spotlights) addSpotlights(figure, effect.spotlights);

  return figure;
}

function addMetrics(figure, metrics) {
  const layer = document.createElement("div");
  layer.className = "metrics-layer";
  layer.setAttribute("aria-hidden", "true");

  metrics.forEach((metric) => {
    const counter = document.createElement("span");
    counter.className = "metric-counter";
    counter.dataset.target = String(metric.value);
    counter.dataset.suffix = metric.suffix || "";
    counter.style.setProperty("--left", metric.left);
    counter.style.setProperty("--top", metric.top);
    counter.textContent = `0${metric.suffix || ""}`;
    layer.append(counter);
  });

  figure.append(layer);
}

function addSpotlights(figure, presetName) {
  const preset = SPOTLIGHT_PRESETS[presetName] || [];
  const layer = document.createElement("div");
  layer.className = `spotlight-layer spotlight-${presetName}`;
  layer.setAttribute("aria-hidden", "true");

  preset.forEach((box, index) => {
    const panel = document.createElement("span");
    panel.className = presetName === "testimonials" ? "spotlight-panel testimonial-hotspot" : "spotlight-panel";
    panel.style.setProperty("--left", box.left);
    panel.style.setProperty("--top", box.top);
    panel.style.setProperty("--width", box.width);
    panel.style.setProperty("--height", box.height);
    panel.style.setProperty("--delay", box.delay || `${index * 160}ms`);
    panel.style.setProperty("--radius", box.radius || "4px");
    layer.append(panel);
  });

  figure.append(layer);
}

function createRail(count) {
  const rail = document.createElement("div");
  rail.className = "section-rail";
  rail.setAttribute("aria-hidden", "true");

  Array.from({ length: count }).forEach((_, index) => {
    const dot = document.createElement("i");
    const x = count === 1 ? 50 : (index / (count - 1)) * 100;
    dot.style.setProperty("--x", `${x}%`);
    dot.style.setProperty("--i", String(index));
    rail.append(dot);
  });

  return rail;
}

function createContactActions() {
  const actions = document.createElement("div");
  actions.className = "contact-actions";
  actions.innerHTML = `
    <a class="contact-button" href="tel:+919820807547"><i aria-hidden="true">P</i>Call</a>
    <a class="contact-button" href="mailto:kaizad@trawow.in"><i aria-hidden="true">@</i>Email</a>
  `;
  return actions;
}

function setupScrolling() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-target], [data-scroll]");
    if (!trigger) return;

    const targetId = trigger.dataset.target || trigger.getAttribute("href")?.replace("#", "");
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    event.preventDefault();
    const navHeight = document.querySelector(".top-nav")?.getBoundingClientRect().height || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveSection(targetId);
  });

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateActiveFromScroll();
      updateScrollProgress();
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function setupObservers() {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { rootMargin: "-18% 0px -45% 0px", threshold: 0.05 },
  );

  document.querySelectorAll(".webbook-section").forEach((section) => sectionObserver.observe(section));

  const pageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        animateCounters(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
  );

  document.querySelectorAll(".page-frame").forEach((frame) => pageObserver.observe(frame));
}

function animateCounters(scope) {
  scope.querySelectorAll(".metric-counter:not(.is-counted)").forEach((counter) => {
    counter.classList.add("is-counted");
    const target = Number(counter.dataset.target || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 1250;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
}

function setupProductSliders() {
  document.querySelectorAll(".product-slider").forEach((slider) => {
    const track = slider.querySelector(".product-track");
    const progress = slider.querySelector(".slider-progress span");
    const buttons = slider.querySelectorAll(".slider-control");

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const value = max <= 0 ? 1 : track.scrollLeft / max;
      progress.style.transform = `scaleX(${value})`;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const direction = Number(button.dataset.direction || 1);
        track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
      });
    });

    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update);
    requestAnimationFrame(update);
  });
}

function setupPointerMotion() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".page-frame").forEach((frame) => {
    frame.addEventListener("mousemove", (event) => {
      const rect = frame.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.setProperty("--ry", `${px * 0.7}deg`);
      frame.style.setProperty("--rx", `${py * -0.7}deg`);
    });

    frame.addEventListener("mouseleave", () => {
      frame.style.setProperty("--ry", "0deg");
      frame.style.setProperty("--rx", "0deg");
    });
  });
}

function setupTestimonialCycle() {
  const hotspots = Array.from(document.querySelectorAll(".testimonial-hotspot"));
  if (hotspots.length < 2) return;

  let index = 0;
  const activate = () => {
    hotspots.forEach((hotspot, hotspotIndex) => {
      hotspot.classList.toggle("is-active", hotspotIndex === index);
    });
    index = (index + 1) % hotspots.length;
  };

  activate();
  testimonialTimer = window.setInterval(activate, 2300);
}

function updateActiveFromScroll() {
  const marker = window.scrollY + window.innerHeight * 0.58;
  let current = SECTIONS[0].id;

  for (const section of SECTIONS) {
    const element = document.getElementById(section.id);
    if (element && marker >= element.offsetTop) current = section.id;
  }

  setActiveSection(current);
}

function setActiveSection(sectionId) {
  if (activeSectionId === sectionId) return;
  activeSectionId = sectionId;

  document.querySelectorAll("[data-target]").forEach((trigger) => {
    const isActive = trigger.dataset.target === sectionId;
    trigger.classList.toggle("is-active", isActive);
    if (isActive) {
      trigger.setAttribute("aria-current", "page");
    } else {
      trigger.removeAttribute("aria-current");
    }
  });
}

function updateScrollProgress() {
  const progress = document.querySelector(".scroll-progress span");
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max <= 0 ? 0 : window.scrollY / max;
  progress.style.transform = `scaleX(${Math.min(Math.max(value, 0), 1)})`;
}

function arrowIcon(direction) {
  const path = direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6";
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
}
