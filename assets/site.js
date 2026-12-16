/* =========================================================
   Menu van de hele site. Een pagina toevoegen?
   Zet hem hieronder in de lijst, dan verschijnt hij
   vanzelf in het menu en in de vorige/volgende-knoppen.
   ========================================================= */
const NAV = [
  { titel: "Start", url: "index.html" },
  { titel: "Wie ben ik?", url: "wie-ben-ik/index.html", sub: [
    { titel: "Sportmoment", url: "wie-ben-ik/sportmoment.html" },
    { titel: "Beweeggeschiedenis", url: "wie-ben-ik/beweeggeschiedenis.html" },
    { titel: "CV", url: "wie-ben-ik/cv.html" },
  ]},
  { titel: "Tijdlijn", url: "tijdlijn/index.html", balk: true },
  { titel: "Jaar 1", url: "jaar-1/index.html", sub: [
    { titel: "Propcompetenties", url: "jaar-1/propcompetenties.html" },
    { titel: "Reflectie beweegpracticum", url: "jaar-1/reflectie-beweegpracticum.html" },
    { titel: "Advies aan mijzelf en ontwikkelingsplan", url: "jaar-1/advies-aan-mijzelf.html" },
    { titel: "Reflectie persoonlijke en professionele ontwikkeling", url: "jaar-1/reflectie-ontwikkeling.html" },
    { titel: "Beeldvorming", url: "jaar-1/beeldvorming.html" },
    { titel: "Etalage", url: "jaar-1/etalage.html" },
  ]},
  { titel: "Jaar 2", url: "jaar-2/index.html", sub: [
    { titel: "Sportkundelandschap en sportkundeprofiel", url: "jaar-2/sportkundelandschap.html" },
    { titel: "Ontwikkeldoelen en ontwikkelplan", url: "jaar-2/ontwikkelplan.html" },
  ]},
  { titel: "Jaar 3", url: "jaar-3/index.html", sub: [
    { titel: "Persoonlijk profiel", url: "jaar-3/profiel.html" },
    { titel: "Bewijslasten", url: "jaar-3/bewijslasten.html" },
    { titel: "Staafdiagram", url: "jaar-3/staafdiagram.html" },
    { titel: "SWOT-analyse", url: "jaar-3/swot.html" },
    { titel: "Ontwikkelplan", url: "jaar-3/ontwikkelplan.html" },
    { titel: "Personal Brand", url: "jaar-3/personal-brand.html" },
    { titel: "Profilering", url: "jaar-3/profilering.html" },
    { titel: "Leerteam", url: "jaar-3/leerteam.html" },
    { titel: "Verantwoording", url: "jaar-3/verantwoording.html" },
  ]},
];

(function () {
  const root = document.body.dataset.root || "";
  const norm = (p) => decodeURI(p).replace(/\/$/, "/index.html");
  const isHier = (url) => norm(new URL(root + url, location.href).pathname) === norm(location.pathname);

  /* Header */
  const header = document.getElementById("site-header");
  if (header) {
    const items = NAV.map((item) => {
      const actief = isHier(item.url) || (item.sub || []).some((s) => isHier(s.url));
      const sub = item.sub
        ? `<ul class="submenu">${item.sub.map((s) => `<li><a href="${root + s.url}"${isHier(s.url) ? ' class="actief"' : ""}>${s.titel}</a></li>`).join("")}</ul>`
        : "";
      return `<li${actief ? ' class="actief"' : ""}><a href="${root + item.url}">${item.titel}</a>${sub}</li>`;
    }).join("");
    header.outerHTML = `<header class="site-header"><div class="inner">
      <a class="logo" href="${root}index.html"><span class="bal"></span>Nando van Lunteren</a>
      <button class="menu-knop" aria-label="Menu openen">☰</button>
      <ul class="menu">${items}</ul></div></header>`;
    document.querySelector(".menu-knop").addEventListener("click", () => document.querySelector(".menu").classList.toggle("open"));
  }

  /* Footer */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `<footer class="site-footer"><div class="inner">
      <span>© ${new Date().getFullYear()} Nando van Lunteren · Sportkunde, Calo Windesheim</span>
      <a href="${root}jaar-3/index.html">Naar jaar 3 →</a></div></footer>`;
  }

  /* Seizoensbalk onder de paginakop: alle jaren + de pagina's van dit jaar */
  const hero = document.querySelector(".page-hero");
  const sectie = NAV.find((i) => isHier(i.url) || (i.sub || []).some((s) => isHier(s.url)));
  if (hero && sectie) {
    const jaren = NAV.filter((i) => i.sub || i.balk).map((i) =>
      `<a href="${root + i.url}"${i === sectie ? ' class="actief"' : ""}>${i.titel}</a>`).join("");
    const subs = (sectie.sub || []).map((s) =>
      `<a href="${root + s.url}"${isHier(s.url) ? ' class="actief"' : ""}>${s.titel}</a>`).join("");
    const bar = document.createElement("nav");
    bar.className = "seizoensbalk";
    bar.innerHTML = `<div class="inner"><div class="jaren">${jaren}</div>${subs ? `<div class="subs"><a href="${root + sectie.url}"${isHier(sectie.url) ? ' class="actief"' : ""}>Overzicht</a>${subs}</div>` : ""}</div>`;
    hero.after(bar);
    bar.querySelector(".subs a.actief")?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  /* Vorige / volgende */
  const plat = NAV.flatMap((i) => [i, ...(i.sub || [])]);
  const idx = plat.findIndex((p) => isHier(p.url));
  const blad = document.querySelector(".bladeren");
  if (blad && idx > -1) {
    const v = plat[idx - 1], n = plat[idx + 1];
    blad.innerHTML =
      (v ? `<a href="${root + v.url}"><small>← Vorige</small>${v.titel}</a>` : "") +
      (n ? `<a class="volgende" href="${root + n.url}"><small>Volgende →</small>${n.titel}</a>` : "");
  }

  /* Afbeelding vergroten */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = "<img alt=''>";
  document.body.appendChild(lb);
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.querySelectorAll("img.zoom").forEach((img) =>
    img.addEventListener("click", () => { lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt; lb.classList.add("open"); })
  );
  document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));

  /* Aftellen naar een deadline: <span data-countdown="2027-01-15T12:00:00+01:00"></span> */
  document.querySelectorAll("[data-countdown]").forEach((el) => {
    const doel = new Date(el.dataset.countdown);
    const tik = () => {
      const ms = doel - new Date();
      if (ms <= 0) { el.textContent = "ingeleverd?"; return; }
      const d = Math.floor(ms / 864e5), u = Math.floor((ms % 864e5) / 36e5);
      el.textContent = `${d} dagen ${u} uur`;
    };
    tik(); setInterval(tik, 60000);
  });

  /* Staafdiagram: leest de cijfers uit <script type="application/json" id="staafdiagram-data"> */
  const data = document.getElementById("staafdiagram-data");
  const doelEl = document.getElementById("staafdiagram");
  if (data && doelEl) {
    const d = JSON.parse(data.textContent);
    const kleuren = ["#9fb3e0", "#2f6fe4", "#b7f34a"];
    const legenda = d.metingen.map((m, i) => `<span style="--c:${kleuren[i]}">${m.naam}</span>`).join("");
    const rijen = d.kwalificaties.map((k, ki) => {
      const balken = d.metingen.map((m, mi) => {
        const s = m.scores[ki];
        return s == null
          ? `<div class="balk leeg"><span>${m.naam}: nog invullen</span></div>`
          : `<div class="balk" style="--c:${kleuren[mi]};--w:${s}"><span>${String(s).replace(".", ",")}</span></div>`;
      }).join("");
      return `<div class="rij"><div class="naam">${k}</div><div class="balken">${balken}</div></div>`;
    }).join("");
    doelEl.innerHTML = `<div class="legenda">${legenda}</div>
      <div class="schaal"><span></span><div>${[0,2,4,6,8,10].map((x) => `<span>${x}</span>`).join("")}</div></div>${rijen}`;
  }

  /* Interactieve tijdlijn: bouwt de balk uit de <article class="moment"> blokken */
  const tl = document.querySelector(".tijdlijn-interactief");
  if (tl) {
    const momenten = [...tl.querySelectorAll(".moment")];
    const balk = document.createElement("div");
    balk.className = "tl-balk";
    const stipHtml = (m, i) =>
      `<button class="tl-stip" data-i="${i}"><span class="rond"></span><span class="dt">${m.dataset.datum || ""}</span><span class="t">${m.dataset.titel || m.querySelector("h2")?.textContent || "Moment " + (i + 1)}</span></button>`;
    if (momenten.some((m) => m.dataset.jaar)) {
      /* Eén rij per jaar, daarin een blok per semester met een eigen lijn */
      const jaren = [];
      momenten.forEach((m, i) => {
        const [jaar, schooljaar] = (m.dataset.jaar || "").split("|");
        let j = jaren[jaren.length - 1];
        if (!j || j.jaar !== jaar) jaren.push(j = { jaar, schooljaar, groepen: [] });
        let g = j.groepen[j.groepen.length - 1];
        if (!g || g.naam !== m.dataset.groep) j.groepen.push(g = { naam: m.dataset.groep || "", html: [] });
        g.html.push(stipHtml(m, i));
      });
      balk.classList.add("gegroepeerd");
      balk.innerHTML = jaren.map((j) =>
        `<div class="tl-jaar"><div class="tl-jaarnaam"><strong>${j.jaar}</strong><span>${j.schooljaar || ""}</span></div><div class="tl-rij">` +
        j.groepen.map((g) => `<div class="tl-groep"><span class="tl-groepnaam">${g.naam}</span><div class="tl-stippen">${g.html.join("")}</div></div>`).join("") +
        `</div></div>`).join("");
    } else {
      balk.innerHTML = '<div class="vul"></div>' + momenten.map(stipHtml).join("");
    }
    tl.prepend(balk);
    const nav = document.createElement("div");
    nav.className = "tl-nav";
    nav.innerHTML = '<button data-stap="-1">← Vorige</button><span></span><button data-stap="1">Volgende →</button>';
    tl.append(nav);
    tl.classList.add("tl-klaar");
    const stippen = [...balk.querySelectorAll(".tl-stip")];
    let huidig = 0;
    const toon = (i, scroll) => {
      huidig = Math.max(0, Math.min(momenten.length - 1, i));
      momenten.forEach((m, j) => m.classList.toggle("actief", j === huidig));
      stippen.forEach((s, j) => { s.classList.toggle("actief", j === huidig); s.classList.toggle("later", j > huidig); });
      const a = stippen[0].querySelector(".rond").getBoundingClientRect(), b = stippen[huidig].querySelector(".rond").getBoundingClientRect();
      const vul = balk.querySelector(".vul");
      if (vul) vul.style.width = (b.left - a.left) + "px";
      nav.querySelector("span").textContent = `${huidig + 1} / ${momenten.length}`;
      nav.querySelector('[data-stap="-1"]').disabled = huidig === 0;
      nav.querySelector('[data-stap="1"]').disabled = huidig === momenten.length - 1;
      if (scroll && momenten[huidig].id) history.replaceState(null, "", "#" + momenten[huidig].id);
      const rij = stippen[huidig].closest(".tl-rij") || balk;
      if (rij.scrollWidth > rij.clientWidth) {
        const rr = rij.getBoundingClientRect();
        rij.scrollTo({ left: rij.scrollLeft + b.left - rr.left - rij.clientWidth / 2, behavior: scroll ? "smooth" : "auto" });
      }
    };
    stippen.forEach((s, i) => s.addEventListener("click", () => toon(i, true)));
    nav.addEventListener("click", (e) => { const st = e.target.dataset.stap; if (st) toon(huidig + Number(st), true); });
    document.addEventListener("keydown", (e) => {
      if (e.target.closest("input, textarea")) return;
      if (e.key === "ArrowRight") toon(huidig + 1, true);
      if (e.key === "ArrowLeft") toon(huidig - 1, true);
    });
    window.addEventListener("resize", () => toon(huidig));
    const start = momenten.findIndex((m) => m.id && "#" + m.id === location.hash);
    toon(start > -1 ? start : 0);
  }

  /* Rustig laten verschijnen bij scrollen */
  const obs = "IntersectionObserver" in window && new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("zichtbaar"); obs.unobserve(e.target); }
  }), { threshold: .08 });
  document.querySelectorAll(".kaart, .seizoen, figure, .invul, .swot > div, .tijdlijn > li").forEach((el) => {
    if (!obs || el.closest(".moment")) return; el.classList.add("fade"); obs.observe(el);
  });
})();
