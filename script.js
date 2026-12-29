/*
  PHARMAFOLIO — EDIT THIS FILE TO UPDATE YOUR PORTFOLIO.

  Replace sample text with your own verified experience.
  Never claim a lab skill, internship, certificate or achievement
  you have not actually earned.
*/


// ====================================
// 1. PERSONAL PROFILE
// ====================================

const PROFILE = {

  name: "Your Name",

  location: "India",

  course: "Bachelor of Pharmacy (B.Pharm)",

  year: "1st Year",

  college: "Add your college name",

  interests: "Pharmaceutics · Pharmacology · Research",

  research: "Interested in how medicines are developed, formulated, evaluated and used to improve health outcomes.",

  email: "your.email@example.com",

  linkedin: "https://www.linkedin.com/in/your-profile",

  brand: "PHARMA.FOLIO",

  status: "B.PHARM STUDENT · CLASS OF 2029"

};


// ====================================
// 2. FOUR-YEAR ACADEMIC JOURNEY
// ====================================

const JOURNEY = [

  {
    year: "01",
    title: "First year",
    state: "CURRENT CHAPTER",
    current: true,
    desc: "Build foundations in pharmaceutical sciences, chemistry, biology and the language of healthcare."
  },

  {
    year: "02",
    title: "Second year",
    state: "UP NEXT",
    desc: "Expand core subject knowledge and document new practical work, projects and skills."
  },

  {
    year: "03",
    title: "Third year",
    state: "ON THE HORIZON",
    desc: "Grow through advanced subjects, deeper laboratory learning and research exploration."
  },

  {
    year: "04",
    title: "Final year",
    state: "THE NEXT CHAPTER",
    desc: "Bring learning together through projects, industry exposure and professional preparation."
  }

];


// ====================================
// 3. PROJECTS
// ====================================

const PROJECTS = [

  {
    title: "Pharmaceutical science notebook",

    category: "Academic",

    year: "Year 1",

    icon: "✧",

    summary: "A structured collection of concepts, diagrams and reflections developed during coursework.",

    detail: "Use this case study to explain the academic question, your approach, references consulted, key learning and what you would explore next. Replace this sample with a project you have genuinely completed."
  },

  {
    title: "Dosage form concept study",

    category: "Research",

    year: "Year 1",

    icon: "⌬",

    summary: "An introductory exploration of dosage forms, their purpose and factors that influence medicine delivery.",

    detail: "Describe the topic, learning objective, sources used and your conclusions. Do not present a classroom exercise as original research."
  },

  {
    title: "Science communication poster",

    category: "Creative",

    year: "Year 1",

    icon: "✳",

    summary: "A visual learning resource designed to communicate a pharmaceutical concept clearly.",

    detail: "Add the audience, the scientific concept, your design process and the feedback received. Include a link to the poster if you publish it."
  }

];


// ====================================
// 4. LABORATORY LOGBOOK
// ====================================

const LAB_LOG = [

  {
    symbol: "⌁",
    tag: "PRACTICAL LOG · ADD YOUR DATE",
    title: "Your first practical entry",
    desc: "Record the experiment or practical session, your role, the equipment used and the key learning. Replace this sample."
  },

  {
    symbol: "◉",
    tag: "SKILL RECORD · VERIFIED ONLY",
    title: "Skills developed",
    desc: "Add techniques you have personally practised, with your level of experience and a brief context."
  },

  {
    symbol: "✧",
    tag: "REFLECTION",
    title: "What I learned",
    desc: "A short reflection on accuracy, safety, documentation, teamwork or scientific thinking."
  }

];


// ====================================
// 5. PHARMACEUTICAL KNOWLEDGE
// ====================================

const NOTES = [

  {
    symbol: "⚗",
    tag: "FOUNDATIONS",
    title: "What is pharmaceutics?",
    desc: "An introductory note on the science of dosage forms and medicine delivery. Add your own explanation and trusted references."
  },

  {
    symbol: "◌",
    tag: "STUDY NOTE",
    title: "Understanding dosage forms",
    desc: "Compare dosage forms by route, design, advantages and limitations. Keep notes referenced and evidence-based."
  },

  {
    symbol: "⌬",
    tag: "REFLECTION",
    title: "From classroom to laboratory",
    desc: "Reflect on how theory connects to practical work, observation, accuracy and good documentation."
  }

];


// ====================================
// 6. DISPLAY PERSONAL DETAILS
// ====================================

document.querySelectorAll("[data-profile]").forEach(el => {

  const key = el.dataset.profile;

  if (PROFILE[key]) {
    el.textContent = PROFILE[key];
  }

});


document.querySelectorAll("[data-profile-link]").forEach(el => {

  const key = el.dataset.profileLink;

  if (key === "email") {
    el.href = `mailto:${PROFILE.email}`;
  }

  if (key === "linkedin" && PROFILE.linkedin.startsWith("http")) {

    el.href = PROFILE.linkedin;

    el.target = "_blank";

    el.rel = "noopener";

  }

});


document.getElementById("yearNow").textContent =
  new Date().getFullYear();


// ====================================
// 7. RENDER ACADEMIC JOURNEY
// ====================================

const journeyTrack = document.getElementById("journeyTrack");

journeyTrack.innerHTML = JOURNEY.map(x => `

  <article class="year-card ${x.current ? "current" : ""} reveal">

    <span class="year-no">
      B.PHARM / YEAR ${x.year}
    </span>

    <h3>${x.title}</h3>

    <p>${x.desc}</p>

    <span class="year-state">
      ${x.state}
    </span>

  </article>

`).join("");


// ====================================
// 8. PROJECT FILTERS
// ====================================

const filters = [
  "All",
  "Academic",
  "Research",
  "Creative"
];

const filterRoot =
  document.getElementById("projectFilters");

let activeFilter = "All";


function renderFilters() {

  filterRoot.innerHTML = filters.map(f => `

    <button
      class="filter-btn ${f === activeFilter ? "active" : ""}"
      data-filter="${f}"
      aria-pressed="${f === activeFilter}"
    >
      ${f}
    </button>

  `).join("");


  filterRoot.querySelectorAll("button").forEach(b => {

    b.addEventListener("click", () => {

      activeFilter = b.dataset.filter;

      renderFilters();

      renderProjects();

    });

  });

}


// ====================================
// 9. PROJECT CARDS
// ====================================

function escapeAttr(s) {

  return s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

}


function renderProjects() {

  const items = PROJECTS.filter(p =>

    activeFilter === "All" ||
    p.category === activeFilter

  );


  document.getElementById("projectGrid").innerHTML =

    items.map(p => `

      <article
        class="project-card reveal"
        tabindex="0"
        role="button"
        aria-label="View ${p.title}"
        data-title="${escapeAttr(p.title)}"
      >

        <div class="project-top">

          <span>
            ${p.category.toUpperCase()} / ${p.year.toUpperCase()}
          </span>

          <span>↗</span>

        </div>

        <div class="project-icon">
          ${p.icon}
        </div>

        <h3>${p.title}</h3>

        <p>${p.summary}</p>

        <div class="project-bottom">

          <span>OPEN CASE STUDY</span>

          <span>↗</span>

        </div>

      </article>

    `).join("");


  document.querySelectorAll(".project-card").forEach(card => {

    const open = () => {

      showProject(
        PROJECTS.find(p => p.title === card.dataset.title)
      );

    };


    card.addEventListener("click", open);


    card.addEventListener("keydown", e => {

      if (e.key === "Enter" || e.key === " ") {

        e.preventDefault();

        open();

      }

    });

  });


  observeReveals();

}


renderFilters();

renderProjects();


// ====================================
// 10. LABORATORY LOGBOOK
// ====================================

document.getElementById("labList").innerHTML =

  LAB_LOG.map(x => `

    <article class="lab-item reveal">

      <span class="lab-symbol">
        ${x.symbol}
      </span>

      <div>

        <small>${x.tag}</small>

        <h4>${x.title}</h4>

        <p>${x.desc}</p>

      </div>

    </article>

  `).join("");


// ====================================
// 11. KNOWLEDGE LIBRARY
// ====================================

document.getElementById("knowledgeGrid").innerHTML =

  NOTES.map(x => `

    <article class="knowledge-card reveal">

      <span class="knowledge-symbol">
        ${x.symbol}
      </span>

      <small>${x.tag}</small>

      <h3>${x.title}</h3>

      <p>${x.desc}</p>

    </article>

  `).join("");


// ====================================
// 12. PROJECT DETAILS POPUP
// ====================================

const dialog =
  document.getElementById("projectDialog");


function showProject(p) {

  if (!p) return;

  document.getElementById("dialogContent").innerHTML = `

    <span class="micro-label">
      ${p.category.toUpperCase()} · ${p.year.toUpperCase()}
    </span>

    <h2>${p.title}</h2>

    <p>${p.detail}</p>

    <p>
      <strong>Suggested case-study structure:</strong>
      Objective · Background · Your contribution ·
      Method / process · Outcome · References · Reflection.
    </p>

  `;

  dialog.showModal();

}


document.getElementById("dialogClose").addEventListener("click", () => {

  dialog.close();

});


dialog.addEventListener("click", e => {

  if (e.target === dialog) {
    dialog.close();
  }

});


// ====================================
// 13. MOBILE NAVIGATION
// ====================================

const menuToggle =
  document.getElementById("menuToggle");

const mobileNav =
  document.getElementById("mobileNav");


menuToggle.addEventListener("click", () => {

  const open = mobileNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));

});


mobileNav.querySelectorAll("a").forEach(a => {

  a.addEventListener("click", () => {

    mobileNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// ====================================
// 14. DARK / LIGHT THEME
// ====================================

const themeToggle =
  document.getElementById("themeToggle");


themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

  const light =
    document.body.classList.contains("light");

  themeToggle.textContent =
    light ? "☾" : "☼";

  document.querySelector('meta[name="theme-color"]').content =
    light ? "#f5f7fc" : "#080b16";

});


// ====================================
// 15. SCROLL PROGRESS BAR
// ====================================

const progress =
  document.getElementById("scrollProgress");


window.addEventListener("scroll", () => {

  const max =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    (max > 0 ? window.scrollY / max * 100 : 0) + "%";

}, { passive: true });


// ====================================
// 16. SCROLL REVEAL ANIMATIONS
// ====================================

let revealObserver;


function observeReveals() {

  if (!("IntersectionObserver" in window)) {

    document.querySelectorAll(".reveal").forEach(el => {

      el.classList.add("visible");

    });

    return;

  }


  if (revealObserver) {

    revealObserver.disconnect();

  }


  revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);

      }

    });

  }, {

    threshold: .12

  });


  document.querySelectorAll(".reveal:not(.visible)").forEach(el => {

    revealObserver.observe(el);

  });

}


observeReveals();
