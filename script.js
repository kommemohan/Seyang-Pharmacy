@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  --bg: #080b16;
  --panel: #10172a;
  --panel2: #141d34;
  --text: #f2f4fb;
  --muted: #9aa5bd;
  --line: rgba(172,190,230,.14);
  --purple: #a78bfa;
  --blue: #68a5ff;
  --cyan: #75e0df;
  --shadow: 0 25px 80px rgba(0,0,0,.3);
  --max: 1160px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Manrope, system-ui, sans-serif;
  line-height: 1.65;
  overflow-x: hidden;
}

body.light {
  --bg: #f5f7fc;
  --panel: #fff;
  --panel2: #edf1fb;
  --text: #11182b;
  --muted: #5d6981;
  --line: rgba(39,55,92,.14);
  --shadow: 0 25px 70px rgba(42,56,92,.12);
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  color: inherit;
}

.scroll-progress {
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  height: 3px;
  width: 0;
  background: linear-gradient(90deg,var(--purple),var(--blue),var(--cyan));
}

.ambient {
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(100px);
  opacity: .16;
  width: 430px;
  height: 430px;
}

.ambient-a {
  background: #6945dc;
  top: 80px;
  left: -260px;
}

.ambient-b {
  background: #2368c9;
  top: 650px;
  right: -300px;
}

.section-wrap {
  width: min(var(--max),calc(100% - 56px));
  margin-inline: auto;
}

.site-header {
  height: 82px;
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 max(28px,calc((100vw - var(--max))/2));
  background: color-mix(in srgb,var(--bg) 82%,transparent);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .12em;
}

.brand-mark {
  width: 31px;
  height: 31px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: linear-gradient(135deg,#9b79f8,#4b8cf3);
  font-family: "DM Mono";
  font-size: 12px;
  color: white;
  box-shadow: 0 5px 22px #7558d955;
}

.brand-dot {
  color: var(--purple);
}

.desktop-nav {
  display: flex;
  gap: 28px;
}

.desktop-nav a,
.mobile-nav a {
  font-size: 11px;
  color: var(--muted);
  font-weight: 700;
  transition: color .2s;
}

.desktop-nav a:hover,
.mobile-nav a:hover {
  color: var(--text);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-btn,
.menu-toggle {
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
}

.button {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  padding: 13px 18px;
  border-radius: 9px;
  font-size: 11px;
  font-weight: 800;
  transition: transform .25s,box-shadow .25s,border-color .25s;
}

.button:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px #6c59db33;
}

.button-small {
  padding: 10px 14px;
}

.button-outline {
  border: 1px solid var(--line);
}

.button-primary {
  background: linear-gradient(115deg,#8863ec,#4d83ee);
  color: white;
  box-shadow: 0 10px 28px #674bd633;
}

.menu-toggle {
  display: none;
}

.mobile-nav {
  display: none;
}


/* HERO */

.hero {
  min-height: 690px;
  display: grid;
  grid-template-columns: 1.12fr .88fr;
  align-items: center;
  gap: 50px;
  padding-top: 60px;
  padding-bottom: 90px;
}

.eyebrow,
.section-label,
.micro-label,
.hero-kicker,
.hero-index,
.science-card-top,
.profile-row>span,
.empty-state {
  font-family: "DM Mono",monospace;
  font-size: 9px;
  letter-spacing: .12em;
  color: var(--muted);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
}

.status-dot,
.tiny-orb {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 13px var(--cyan);
}

.hero-kicker {
  margin-top: 42px;
  color: var(--purple);
}

h1 {
  font-size: clamp(44px,6.4vw,79px);
  line-height: 1.08;
  letter-spacing: -.065em;
  margin: 16px 0 22px;
  font-weight: 800;
}

.gradient-text {
  background: linear-gradient(100deg,#c4a7ff 5%,#8a9dff 50%,#6bd8df 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-intro {
  max-width: 540px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.9;
}

.hero-intro strong {
  color: var(--text);
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 26px;
  margin-top: 30px;
}

.text-link {
  font-size: 11px;
  font-weight: 800;
  color: var(--text);
}

.text-link span {
  color: var(--purple);
  margin-left: 7px;
}

.hero-meta {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 45px;
  color: var(--muted);
  font: 9px "DM Mono";
  letter-spacing: .03em;
}

.hero-visual {
  min-height: 430px;
  display: grid;
  place-items: center;
  position: relative;
}

.science-card {
  width: min(370px,85%);
  min-height: 370px;
  padding: 23px;
  border: 1px solid #b2bfff30;
  border-radius: 22px;
  background: linear-gradient(145deg,#1a2544dd,#10172beF 65%);
  box-shadow: var(--shadow);
  transform: rotate(4deg);
  position: relative;
  z-index: 2;
  animation: float 7s ease-in-out infinite;
}

.science-card-top,
.science-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.science-card-top {
  font-size: 8px;
}

.live-indicator {
  color: var(--cyan);
  font-size: 7px;
}

.molecule-art {
  height: 245px;
  position: relative;
  display: grid;
  place-items: center;
}

.molecule-core {
  width: 78px;
  height: 78px;
  border: 1px solid #b69cff80;
  border-radius: 25px;
  display: grid;
  place-items: center;
  color: #d6c8ff;
  font: 28px "DM Mono";
  background: #8d70ef20;
  box-shadow: 0 0 55px #9275f044;
}

.atom {
  position: absolute;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: linear-gradient(135deg,#bfa8ff,#5f9bff);
  box-shadow: 0 0 22px #8c7cff;
}

.atom-a {
  top: 40px;
  left: 26%;
}

.atom-b {
  right: 22%;
  top: 80px;
}

.atom-c {
  bottom: 38px;
  left: 33%;
}

.bond {
  height: 1px;
  width: 120px;
  background: linear-gradient(90deg,transparent,#8e9dff,transparent);
  position: absolute;
  transform-origin: left;
}

.bond-a {
  top: 57px;
  left: 30%;
  transform: rotate(13deg);
}

.bond-b {
  top: 93px;
  left: 35%;
  transform: rotate(125deg);
}

.bond-c {
  top: 205px;
  left: 38%;
  transform: rotate(-45deg);
}

.science-card-bottom {
  border-top: 1px solid #ffffff20;
  padding-top: 18px;
}

.science-card-bottom small {
  display: block;
  color: #8491b4;
  font: 8px "DM Mono";
  margin-bottom: 5px;
}

.science-card-bottom strong {
  font-size: 12px;
}

.card-arrow {
  font-size: 24px;
  color: var(--purple);
}

.orbit {
  position: absolute;
  border: 1px solid #8a83ff25;
  border-radius: 50%;
  width: 390px;
  height: 390px;
}

.orbit-two {
  width: 470px;
  height: 470px;
  border-style: dashed;
  animation: spin 45s linear infinite;
}

.floating-chip {
  position: absolute;
  z-index: 3;
  background: var(--panel2);
  border: 1px solid var(--line);
  padding: 11px 15px;
  border-radius: 10px;
  font-size: 10px;
  box-shadow: var(--shadow);
}

.floating-chip span {
  color: var(--cyan);
  margin-right: 8px;
}

.chip-one {
  top: 80px;
  right: 0;
}

.chip-two {
  bottom: 65px;
  left: -5px;
}

.hero-index {
  position: absolute;
  bottom: 0;
  right: 8px;
}


/* GENERAL SECTIONS */

.section-space {
  padding-top: 105px;
  padding-bottom: 35px;
}

.section-label {
  color: var(--purple);
}

.intro-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  margin-top: 25px;
  align-items: center;
}

h2 {
  font-size: clamp(34px,4.3vw,54px);
  line-height: 1.13;
  letter-spacing: -.055em;
  margin: 14px 0 20px;
}

.muted-text {
  color: var(--muted);
}

.large-copy {
  font-size: 16px;
  color: var(--muted);
  max-width: 450px;
  line-height: 1.9;
}

.profile-panel {
  padding: 27px 30px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: linear-gradient(135deg,var(--panel),color-mix(in srgb,var(--panel2) 70%,transparent));
}

.profile-row {
  padding: 15px 0;
  border-bottom: 1px solid var(--line);
}

.profile-row>span {
  display: block;
  font-size: 8px;
  margin-bottom: 6px;
}

.profile-row strong {
  font-size: 12px;
}

.profile-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 18px;
  color: var(--muted);
  font-size: 10px;
}

.tiny-orb {
  width: 6px;
  height: 6px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 35px;
}

.section-heading h2 {
  margin-bottom: 0;
}

.section-heading>p {
  max-width: 390px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.9;
  margin: 0 0 5px;
}


/* JOURNEY */

.journey-track {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 12px;
}

.year-card {
  padding: 23px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--panel);
  min-height: 220px;
  position: relative;
  overflow: hidden;
  transition: transform .25s,border-color .25s;
}

.year-card:hover {
  transform: translateY(-6px);
  border-color: #9e8bff80;
}

.year-card.current {
  background: linear-gradient(145deg,#24224c,var(--panel));
  border-color: #9c86ff80;
}

.year-card .year-no {
  font: 10px "DM Mono";
  color: var(--purple);
}

.year-card h3 {
  font-size: 17px;
  margin: 30px 0 8px;
}

.year-card p {
  font-size: 10px;
  color: var(--muted);
  line-height: 1.8;
}

.year-card .year-state {
  position: absolute;
  bottom: 20px;
  font: 8px "DM Mono";
  color: var(--cyan);
  letter-spacing: .08em;
}


/* PROJECTS */

.filter-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 0 0 20px;
}

.filter-btn {
  border: 1px solid var(--line);
  border-radius: 100px;
  background: transparent;
  padding: 8px 14px;
  font-size: 10px;
  color: var(--muted);
  cursor: pointer;
  transition: .2s;
}

.filter-btn.active,
.filter-btn:hover {
  background: var(--panel2);
  color: var(--text);
  border-color: #a78bfa80;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 14px;
}

.project-card {
  border: 1px solid var(--line);
  border-radius: 15px;
  padding: 22px;
  background: linear-gradient(145deg,var(--panel),color-mix(in srgb,var(--panel2) 55%,var(--bg)));
  min-height: 250px;
  display: flex;
  flex-direction: column;
  transition: transform .25s,border-color .25s;
  cursor: pointer;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: #8f83f780;
}

.project-top {
  display: flex;
  justify-content: space-between;
  font: 8px "DM Mono";
  color: var(--muted);
}

.project-icon {
  font-size: 24px;
  margin: 25px 0 12px;
  color: var(--purple);
}

.project-card h3 {
  font-size: 15px;
  margin: 0 0 8px;
}

.project-card p {
  font-size: 10px;
  color: var(--muted);
  line-height: 1.8;
  margin: 0;
}

.project-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 20px;
  font: 8px "DM Mono";
  color: var(--purple);
}


/* LABORATORY */

.lab-layout {
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  gap: 15px;
}

.lab-feature {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 32px;
  background: linear-gradient(135deg,#1b2441,#11172b 80%);
  min-height: 300px;
}

.lab-icon {
  font-size: 32px;
  color: var(--cyan);
}

.lab-feature h3 {
  font-size: 25px;
  line-height: 1.25;
  letter-spacing: -.04em;
}

.lab-feature p {
  max-width: 430px;
  color: #aab4cc;
  font-size: 11px;
  line-height: 1.9;
}

.lab-watermark {
  position: absolute;
  right: 20px;
  bottom: -65px;
  font: 190px "DM Mono";
  color: #ffffff08;
}

.lab-list {
  display: grid;
  gap: 10px;
}

.lab-item {
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--panel);
  padding: 18px 20px;
  display: flex;
  gap: 15px;
  align-items: flex-start;
}

.lab-item .lab-symbol {
  font-size: 18px;
  color: var(--purple);
}

.lab-item h4 {
  font-size: 12px;
  margin: 0 0 5px;
}

.lab-item p {
  font-size: 10px;
  color: var(--muted);
  margin: 0;
  line-height: 1.7;
}

.lab-item small {
  display: block;
  font: 8px "DM Mono";
  color: var(--purple);
  margin-bottom: 6px;
}


/* KNOWLEDGE */

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 14px;
}

.knowledge-card {
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 22px;
  background: var(--panel);
  min-height: 205px;
  transition: .25s;
}

.knowledge-card:hover {
  transform: translateY(-5px);
  border-color: #8f83f780;
}

.knowledge-card .knowledge-symbol {
  font-size: 23px;
}

.knowledge-card small {
  display: block;
  font: 8px "DM Mono";
  color: var(--purple);
  margin: 18px 0 8px;
}

.knowledge-card h3 {
  font-size: 14px;
  margin: 0 0 7px;
}

.knowledge-card p {
  font-size: 10px;
  color: var(--muted);
  line-height: 1.8;
}

.disclaimer {
  font-size: 9px;
  color: var(--muted);
  margin-top: 16px;
}


/* CREDENTIALS */

.credential-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.credential-card {
  display: flex;
  gap: 20px;
  border: 1px solid var(--line);
  border-radius: 15px;
  padding: 24px;
  background: var(--panel);
}

.credential-icon {
  font-size: 26px;
  color: var(--purple);
}

.credential-card h3 {
  font-size: 17px;
  margin: 8px 0;
}

.credential-card p {
  font-size: 10px;
  color: var(--muted);
  line-height: 1.8;
}

.empty-state {
  display: inline-block;
  margin-top: 10px;
  color: var(--cyan);
  font-size: 8px;
}

.research-strip {
  margin-top: 14px;
  padding: 25px 30px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: linear-gradient(100deg,var(--panel2),var(--panel));
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.research-strip h3 {
  font-size: 20px;
  margin: 8px 0;
}

.research-strip p {
  font-size: 11px;
  color: var(--muted);
  max-width: 650px;
  margin: 0;
}

.research-symbol {
  font-size: 50px;
  color: var(--purple);
  opacity: .7;
}


/* RESUME AND CONTACT */

.resume-band {
  margin-top: 100px;
  border: 1px solid #8295ff40;
  border-radius: 17px;
  padding: 30px 36px;
  background: linear-gradient(110deg,#24214b,#182b4c);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.resume-band h2 {
  font-size: 26px;
  margin: 8px 0;
}

.resume-band p {
  font-size: 11px;
  color: #b5bfd6;
  margin: 0;
}

.contact-section {
  padding-bottom: 100px;
}

.contact-grid {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50px;
}

.contact-grid h2 {
  font-size: clamp(38px,5vw,64px);
}

.contact-grid p {
  max-width: 450px;
  color: var(--muted);
  font-size: 12px;
}

.contact-links {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  margin-top: 25px;
}

.contact-links a {
  font-size: 10px;
  color: var(--muted);
}

.contact-stamp {
  width: 130px;
  height: 130px;
  border: 1px solid #9b8cff66;
  border-radius: 50%;
  display: grid;
  place-content: center;
  text-align: center;
  font: 10px "DM Mono";
  letter-spacing: .1em;
  color: var(--text);
  transition: .3s;
}

.contact-stamp:hover {
  transform: rotate(-12deg) scale(1.06);
  background: #9276f322;
}

.contact-stamp b {
  color: var(--cyan);
  font-size: 18px;
  margin-top: 5px;
}


/* FOOTER */

.site-footer {
  border-top: 1px solid var(--line);
  padding-top: 25px;
  padding-bottom: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.site-footer p,
.back-top {
  font-size: 9px;
  color: var(--muted);
}


/* PROJECT POPUP */

.project-dialog {
  width: min(620px,calc(100% - 30px));
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 35px;
  background: var(--panel);
  color: var(--text);
  box-shadow: var(--shadow);
}

.project-dialog::backdrop {
  background: #03050bd9;
  backdrop-filter: blur(7px);
}

.dialog-close {
  position: absolute;
  right: 15px;
  top: 10px;
  border: 0;
  background: transparent;
  font-size: 28px;
  cursor: pointer;
  color: var(--muted);
}

#dialogContent h2 {
  font-size: 30px;
}

#dialogContent p {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
}

#dialogContent .micro-label {
  color: var(--purple);
}


/* SCROLL ANIMATIONS */

.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity .75s ease,transform .75s cubic-bezier(.2,.7,.2,1);
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes float {
  0%,100% {
    transform: translateY(0) rotate(4deg);
  }

  50% {
    transform: translateY(-14px) rotate(2deg);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}


/* TABLET */

@media(max-width:850px) {

  .desktop-nav {
    gap: 13px;
  }

  .desktop-nav a {
    font-size: 9px;
  }

  .hero {
    gap: 15px;
  }

  .hero-meta {
    gap: 10px;
  }

  .intro-grid {
    gap: 35px;
  }

  .section-heading {
    align-items: start;
    flex-direction: column;
    gap: 12px;
  }

  .section-heading>p {
    max-width: 600px;
  }

  .journey-track {
    grid-template-columns: repeat(2,1fr);
  }

}


/* MOBILE */

@media(max-width:650px) {

  .section-wrap {
    width: min(100% - 36px,var(--max));
  }

  .site-header {
    height: 70px;
    padding: 0 18px;
  }

  .desktop-nav,
  .header-actions .button {
    display: none;
  }

  .menu-toggle {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 5px;
  }

  .menu-toggle i {
    width: 14px;
    height: 1px;
    background: var(--text);
  }

  .mobile-nav {
    position: fixed;
    z-index: 99;
    top: 70px;
    left: 0;
    right: 0;
    padding: 15px 22px 22px;
    background: var(--bg);
    border-bottom: 1px solid var(--line);
    display: none;
    flex-direction: column;
    gap: 18px;
  }

  .mobile-nav.open {
    display: flex;
  }

  .hero {
    grid-template-columns: 1fr;
    padding-top: 65px;
    padding-bottom: 50px;
    min-height: 0;
  }

  .hero-visual {
    min-height: 390px;
    margin-top: 10px;
  }

  .hero-kicker {
    margin-top: 30px;
  }

  .hero-meta {
    margin-top: 28px;
  }

  .chip-one {
    right: 0;
  }

  .chip-two {
    left: 0;
  }

  .intro-grid,
  .lab-layout {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .section-space {
    padding-top: 75px;
  }

  .journey-track,
  .project-grid,
  .knowledge-grid,
  .credential-grid {
    grid-template-columns: 1fr;
  }

  .year-card {
    min-height: 180px;
  }

  .project-card {
    min-height: 220px;
  }

  .lab-feature {
    min-height: 280px;
  }

  .resume-band {
    margin-top: 65px;
    flex-direction: column;
    align-items: flex-start;
    padding: 25px;
  }

  .contact-grid {
    align-items: flex-start;
  }

  .contact-stamp {
    width: 90px;
    height: 90px;
    flex-shrink: 0;
    font-size: 8px;
  }

  .contact-grid h2 {
    font-size: 38px;
  }

  .site-footer {
    gap: 15px;
    flex-wrap: wrap;
  }

  .site-footer p {
    order: 3;
    width: 100%;
  }

}


/* ACCESSIBILITY */

@media(prefers-reduced-motion:reduce) {

  *,
  *::before,
  *::after {
    scroll-behavior: auto!important;
    animation-duration: .01ms!important;
    animation-iteration-count: 1!important;
    transition-duration: .01ms!important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }

}
