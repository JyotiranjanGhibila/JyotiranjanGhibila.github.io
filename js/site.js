const stores = [
  {
    name: "Qubo",
    kind: "Smart home",
    href: "https://www.quboworld.com/",
    logo: "brands/qubo.svg",
    tone: "dark",
    feature: true,
    note: "Storefront revamp from Magento to Shopify, plus theme sections and performance work."
  },
  {
    name: "Titan",
    kind: "Watches",
    href: "https://www.titan.co.in/",
    logo: "brands/titan.png",
    tone: "dark",
    feature: true,
    note: "Responsive storefront sections, navigation, and theme components."
  },
  {
    name: "Jockey India",
    kind: "Apparel",
    href: "https://www.jockey.in/",
    logo: "brands/jockey.webp",
    tone: "dark",
    note: "Theme customization, cart interactions, and mega menu work."
  },
  {
    name: "Speedo India",
    kind: "Swim",
    href: "https://www.speedo.in/",
    logo: "brands/speedo.png",
    tone: "dark",
    note: "Storefront sections and product presentation on the India shop."
  },
  {
    name: "Just In Time",
    kind: "Watches",
    href: "https://justintime.in/",
    logo: "brands/just-in-time.svg",
    tone: "light",
    note: "Luxury watch pages, reusable sections, and responsive layout."
  },
  {
    name: "Be A Little",
    kind: "Home",
    href: "https://www.bealittle.com.au/",
    logo: "brands/bealittle.png",
    tone: "light",
    stack: true,
    note: "Australia store: custom product pages, bundles, sticky add to cart, and collection layout."
  },
  {
    name: "Releaf Wellness",
    kind: "Wellness",
    href: "https://releafwellness.in/",
    logo: "brands/releaf.svg",
    tone: "light",
    note: "Wellness storefront UI, sections, and SEO support."
  },
  {
    name: "Alkemi",
    kind: "Health",
    href: "https://www.alkemivp.com/",
    logo: "brands/alkemi.png",
    tone: "dark",
    note: "Theme sections, templates, and storefront customization."
  },
  {
    name: "Wide Fit Shoes",
    kind: "Footwear",
    href: "https://widefitshoes.com/",
    logo: "brands/wide-fit.png",
    tone: "light",
    wide: true,
    note: "Footwear layout, product blocks, and cart interactions."
  }
];

function logoLink(store) {
  const a = document.createElement("a");
  a.className = "logo-link" + (store.tone === "dark" ? " dark" : "") + (store.stack ? " stack" : "");
  a.href = store.href;
  a.target = "_blank";
  a.rel = "noreferrer";
  a.setAttribute("aria-label", store.name);
  const img = document.createElement("img");
  img.src = store.logo;
  img.alt = "";
  a.appendChild(img);
  return a;
}

const marquee = document.getElementById("marquee");
[...stores, ...stores].forEach((store) => marquee.appendChild(logoLink(store)));

const footLogos = document.getElementById("footLogos");
stores.forEach((store) => footLogos.appendChild(logoLink(store)));

const grid = document.getElementById("storeGrid");
stores.forEach((store) => {
  const a = document.createElement("a");
  a.className = "store" + (store.feature ? " feature" : "");
  a.href = store.href;
  a.target = "_blank";
  a.rel = "noreferrer";
  a.innerHTML =
    '<div class="store-logo ' + store.tone + (store.wide ? " wide" : "") + (store.stack ? " stack" : "") + '"><img src="' + store.logo + '" alt="' + store.name + ' logo"></div>' +
    '<p class="kind">' + store.kind + "</p>" +
    "<h3>" + store.name + "</h3>" +
    "<p>" + store.note + "</p>" +
    '<span class="visit">Visit store</span>';
  grid.appendChild(a);
});

const roleBrands = document.getElementById("roleBrands");
stores.forEach((store) => {
  const a = document.createElement("a");
  a.href = store.href;
  a.target = "_blank";
  a.rel = "noreferrer";
  a.textContent = store.name;
  roleBrands.appendChild(a);
});

const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.textContent = open ? "Close" : "Menu";
});
document.getElementById("navLinks").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  }
});

const tabs = [...document.querySelectorAll(".xp-tab")];
const panels = [...document.querySelectorAll(".xp-panel")];

function selectRole(id) {
  tabs.forEach((tab) => {
    const on = tab.getAttribute("aria-controls") === id;
    tab.setAttribute("aria-selected", on ? "true" : "false");
  });
  panels.forEach((panel) => {
    const on = panel.id === id;
    panel.hidden = !on;
    if (on) {
      panel.classList.remove("rise");
      void panel.offsetWidth;
      panel.classList.add("rise");
    }
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectRole(tab.getAttribute("aria-controls")));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next = event.key === "ArrowDown" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
    tabs[next].focus();
    selectRole(tabs[next].getAttribute("aria-controls"));
  });
});

const filterButtons = [...document.querySelectorAll("#filters button")];
const tiles = [...document.querySelectorAll(".tile")];

function setFilter(name) {
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === name ? "true" : "false");
  });
  tiles.forEach((tile) => {
    const show = name === "all" || tile.dataset.practice === name;
    tile.hidden = !show;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelectorAll("[data-jump]").forEach((control) => {
  control.addEventListener("click", (event) => {
    event.preventDefault();
    setFilter(control.dataset.jump);
    document.getElementById("skills").scrollIntoView({ behavior: "smooth" });
  });
});

const copyMail = document.getElementById("copyMail");
copyMail.addEventListener("click", async () => {
  const email = "ghibilamohan@gmail.com";
  let copied = false;
  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch (error) {
    const field = document.createElement("textarea");
    field.value = email;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-999px";
    document.body.appendChild(field);
    field.select();
    copied = document.execCommand("copy");
    field.remove();
  }
  copyMail.textContent = copied ? "Copied" : "Copy email";
  window.setTimeout(() => {
    copyMail.textContent = "Copy email";
  }, 1600);
});

const spyLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const spyTargets = spyLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        spyLinks.forEach((link) => {
          link.classList.toggle("is-on", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
  );
  spyTargets.forEach((section) => spy.observe(section));
}
