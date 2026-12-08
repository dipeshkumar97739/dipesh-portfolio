const skills = {
  Languages: ["PHP", "Typescript", "JavaScript", "Python"],
  Backend: [
    "Node.js",
    "NestJS",
    "Laravel",
    "CodeIgniter 3",
    "GraphQL",
    "Redis",
    "Kafka",
    "AWS-SQS",
  ],
  Databases: [
    "Postgres",
    "MySql",
    "MongoDB",
    "ClickHouse",
    "DynamoDB",
    "BigQuery",
  ],
  "DevOps & Cloud": [
    "Docker",
    "Kubernetes",
    "AWS",
    "Serverless",
    "CI/CD",
    "Nginx",
  ],
  Frontend: ["Vue.js", "Nuxt", "Tailwind", "Bootstrap"],
  "AI/ML": ["RAG", "MCP", "LLM Integration", "Model Fine-Tuning"],
  "Data Engineering": ["Airbyte"],
};

const projects = [
  {
    title: "Dohrnyx & Services",
    date: "Apr 2026 - Dec 2026",
    thumbnail: "https://www.dohrnyx.com/assets/images/CICDAutomated.jpeg",
    grad: ["#6366f1", "#8b5cf6"],
    desc: "Contributed to building Dohrnyx, a SaaS-based service provider and management platform, from the ground up. Played a key role in developing its core features, designing scalable backend systems, implementing integrations, and managing the complete development lifecycle through cloud deployment.",
    tags: [
      "Laravel",
      "Tailwind",
      "Vue 3",
      "Livewire",
      "Postgres",
      "MongoDB",
      "BigQuery",
      "Redis",
      "Docker",
      "CI/CD",
      "Cron",
    ],
    links: [
      {
        label: "Website",
        url: "https://www.dohrnyx.com/",
      },
      {
        label: "Form Builder",
        url: "https://form.dohrnyx.com/",
      },
      {
        label: "Url Shortner",
        url: "https://url.dohrnyx.com/",
      },
    ],
  },
  {
    title: "BYS Bookings",
    date: "May 2025 - Dec 2026",
    thumbnail: "https://bysbookings.com/images/apk/1.webp",
    grad: ["#0ea5e9", "#2563eb"],
    desc: "Contributed to building BYS Bookings, a microservices-based booking platform and product of Dohrnyx, from the ground up. Designed the system architecture and communication between multiple microservices, developed APIs and core services, and managed end-to-end development through cloud deployment, focusing on scalability, reliability, and seamless service integration.",
    tags: [
      "Typescript",
      "NestJS",
      "Vue 3",
      "Nuxt 4",
      "Python",
      "TailwindCSS",
      "GraphQL",
      "Hasura",
      "Kafka",
      "Redis",
      "RabbitMQ",
      "AWS-EC2",
      "AWS-ECS",
      "Serverless",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "S3",
      "Supabase",
      "CI/CD",
      "AI/MCP",
      "Airbyte",
      "Vector DB - Qdrant",
    ],
    links: [
      {
        label: "Website",
        url: "https://bysbookings.com/",
      },
      {
        label: "Customer Apk",
        url: "https://play.google.com/store/apps/details?id=com.bysbookings.app",
      },
      {
        label: "Vendor Apk",
        url: "https://play.google.com/store/apps/details?id=com.bysbookings.vendor_bys_booking",
      },
      {
        label: "Vendor Panel",
        url: "https://vendor.bysbookings.com/",
      },
    ],
  },
  {
    title: "MyCompanywala Legal Portal",
    date: "Jan 2019 - Apr 2022",
    thumbnail:
      "https://www.mycompanywala.com/asset/img/slider-img/closure3.jpg",
    grad: ["#6366f1", "#8b5cf6"],
    desc: "Contributed to developing MyCompanyWala, a comprehensive legal and business services platform designed to simplify legal and compliance processes for businesses and individuals. The platform provides services such as company registration, GST registration, tax filing, intellectual property (IP) registration, and other legal consulting and compliance solutions.",
    tags: [
      "PHP",
      "OneSingal",
      "Jquery",
      "Javascript",
      "Bootstrap",
      "Ajax",
      "MySql",
    ],
    links: [
      {
        label: "Website",
        url: "https://www.mycompanywala.com/",
      },
    ],
  },
  {
    title: "Grayporter",
    date: "Apr 2024 - Sep 2025",
    thumbnail: "https://grayporter.com/images/og-default.png",
    grad: ["#06b6d4", "#0891b2"],
    desc: "Contributed to developing and enhancing GrayPorter, an e-commerce platform focused on selling electronics and technology products. The platform provides customers with a seamless online shopping experience, featuring product discovery, competitive pricing, secure payment processing, and order management. Focused on building reliable and scalable application components to support the complete e-commerce lifecycle.",
    tags: [
      "PHP",
      "NextJS",
      "MySQL",
      "Redis",
      "Strip integration",
      "Klarna integration",
      "Paypal integration",
      "GPay integration",
      "Apple Pay integration",
    ],
    links: [
      {
        label: "Website",
        url: "https://grayporter.com/",
      },
    ],
  },
  {
    title: "Encryption",
    date: "Apr 2025 - Present",
    thumbnail:
      "https://opengraph.githubassets.com/1/dipeshkumar97739/react-encryption-tool",
    grad: ["#06b6d4", "#0891b2"],
    desc: "A fast and secure developer utility tool designed for encryption, hashing, and generating various types of passwords, tokens, and secure credentials. It provides developers and security professionals with an easy-to-use platform for performing essential cryptographic operations efficiently and securely.",
    tags: ["ReactJS", "Typescript"],
    links: [
      {
        label: "Source",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="currentColor" d="M8 20.156c-.765.029-1.529-.127-2.198-.506a4.7 4.7 0 0 1-1.069-.856a11 11 0 0 1-.729-.876q-.454-.588-.658-.76C3.25 17.076 3.131 17 3 17a1 1 0 0 1 0-2c1.221 0 1.915.826 2.587 1.696c.344.446.702.931 1.202 1.215c.369.209.793.27 1.211.243V18c0-.749.027-1.481.295-2.19c-2.083-.477-3.829-1.805-4.696-3.784C3.183 11.073 3 10.037 3 9c0-1.117.316-2.187.895-3.14c-.316-1.087-.242-2.183.177-3.231A1 1 0 0 1 5 2c.416 0 .833.067 1.241.141a16 16 0 0 1 2.832.814a13.1 13.1 0 0 1 5.854 0a16 16 0 0 1 2.832-.814C18.167 2.067 18.584 2 19 2c.409 0 .777.249.928.629c.419 1.048.493 2.144.177 3.231c.579.953.895 2.023.895 3.14c0 1.037-.183 2.073-.599 3.026c-.867 1.979-2.613 3.307-4.696 3.784c.268.709.295 1.441.295 2.19v3a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Z" /></svg>',
        url: "https://github.com/dipeshkumar97739/react-encryption-tool",
      },
    ],
  },
];

const blogs = [
  {
    title: "Migration, Seeder and Factory Creator In Nodejs",
    date: "Oct 2026",
    desc: "This package provides an easy way to generate migrations, seeders, and factories using built-in commands in Node.js.",
    tags: ["Nodejs", "Javascript", "CLI"],
    url: "https://medium.com/@dohrnyx.social/migration-seeder-and-factory-creator-in-nodejs-07669929023a",
  },
  {
    title: "OSI Model and its Layers",
    date: "May 2025",
    desc: "In this article, we will explore the Open Systems Interconnection (OSI) model and its seven layers, providing a comprehensive understanding of how computer networks function.",
    tags: ["Networking", "OSI Model"],
    url: "https://www.dohrnyx.com/blogs/osi-model-and-its-layers",
  },
  {
    title: "How I Keep Microservices Talking Without Copying Code",
    date: "Dec 2026",
    desc: "When a product grows past one backend, the hard part is not splitting the code. The hard part is keeping the pieces from drifting apart. Every service starts inventing its own way to call the others, its own error shape, and its own folder layout. Six months later nobody can tell where a rule lives.",
    tags: ["Microservices", "Distributed Systems", "Design Patterns"],
    url: "https://medium.com/@dipeshkumar97739/how-i-keep-microservices-talking-without-copying-code-35590f51e296",
  },
];

const linkIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 10.5L21 3m-5 0h5v5m0 6v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" /></svg>';

/* Render skills */
document.getElementById("skills-list").innerHTML = Object.entries(skills)
  .map(
    ([group, items], idx) => `
    <div class="skill-group reveal" style="--delay:${idx * 45}ms">
      <h4>${group}</h4>
      <div class="badges">${items.map((i) => `<span class="badge soft">${i}</span>`).join("")}</div>
    </div>`,
  )
  .join("");

/* Render cards */
function cardHTML(item, links, idx = 0, showImage = true) {
  const initials = item.title
    .split(/[\s:+-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const [g1, g2] = item.grad || ["#27272a", "#52525b"];
  const thumb = item.thumbnail
    ? `<img src="${item.thumbnail}" alt="${item.title}" loading="lazy" decoding="async" />`
    : initials;
  return `
    <article class="card reveal" style="--delay:${idx * 70}ms">
      ${showImage ? `<div class="card-img" style="background:linear-gradient(135deg, ${g1}, ${g2})" data-fallback="${initials}">${thumb}</div>` : ""}
      <div class="card-body">
        <h3 class="card-title">${item.title}</h3>
        <time class="card-date">${item.date}</time>
        <p class="card-desc">${item.desc}</p>
      </div>
      <div class="card-foot">
        <div class="badges">${item.tags.map((t) => `<span class="badge soft">${t}</span>`).join("")}</div>
        ${links.length ? `<div class="badges">${links.map((l) => `<a class="badge link-badge" href="${l.url}" target="_blank" rel="noopener">${l.icon || linkIcon}${l.label}</a>`).join("")}</div>` : ""}
      </div>
    </article>`;
}
document.getElementById("projects-list").innerHTML = projects
  .map((p, i) => cardHTML(p, p.links, i, true))
  .join("");
const blogsEl = document.getElementById("blogs-list");
if (blogsEl && typeof blogs !== "undefined") {
  blogsEl.innerHTML = blogs
    .map((b, i) => cardHTML(b, [{ label: "Website", url: b.url }], i, false))
    .join("");
}

/* Fallback to initials if any avatar or card thumbnail image fails to load */
document
  .querySelectorAll(".avatar[data-fallback] img, .card-img[data-fallback] img")
  .forEach((img) => {
    const showFallback = () => {
      const wrap = img.closest("[data-fallback]");
      if (!wrap) return;
      wrap.classList.remove("avatar-logo", "avatar-photo");
      wrap.textContent = wrap.dataset.fallback || "";
    };
    img.addEventListener("error", showFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

/* Smooth expand/collapse work rows on click (keep link on ctrl/cmd click) */
document.querySelectorAll(".row-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey) return;
    if (!card.querySelector(".row-desc-wrap")) return;
    e.preventDefault();
    const isOpen = card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(isOpen));
  });
});

/* Smooth BlurFade entrance reveal (matches reference site feel, respects reduced motion) */
(() => {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
  );
  targets.forEach((el) => io.observe(el));
})();

/* Theme toggle */
const root = document.documentElement;
const saved = (() => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
})();
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (prefersDark ? "dark" : "light");
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
});

/* Mac-style dock magnification */
(() => {
  const dock = document.querySelector(".dock");
  const items = [...dock.querySelectorAll(".dock-item")];
  const small = window.matchMedia("(max-width: 640px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RANGE = 130;

  const reset = () =>
    items.forEach((el) => {
      el.style.removeProperty("--s");
      el.style.removeProperty("--i");
    });

  dock.addEventListener("mousemove", (e) => {
    if (reduce) return;
    const base = small.matches ? 36 : 44;
    const max = small.matches ? 46 : 64;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const t = d >= RANGE ? 0 : (Math.cos((d / RANGE) * Math.PI) + 1) / 2;
      const size = base + (max - base) * t;
      el.style.setProperty("--s", size.toFixed(1) + "px");
      el.style.setProperty("--i", (size * 0.45).toFixed(1) + "px");
    });
  });
  dock.addEventListener("mouseleave", reset);
})();
