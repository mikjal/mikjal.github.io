"use strict";

(() => {
  // ================================================================
  // 1. ASETUKSET — täytä vain oman Supabase-projektisi julkiset tiedot.
  // ÄLÄ koskaan laita selaimeen secret- tai service_role-avainta.
  // ================================================================
  const SUPABASE_URL = "https://haiohgzdfusksjyesmun.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_m2M7-mHwydQvF42UUpA9WQ_kbvLJQG1";

  const SERIES = [
    { id: "aa", name: "Aku Ankan taskukirjat", table: "aa", data: typeof aa_data !== "undefined" ? aa_data : null },
    { id: "rs", name: "Roope-sedät", table: "rs", data: typeof rs_data !== "undefined" ? rs_data : null },
    { id: "t2", name: "Taskarisarjat", table: "t2", data: typeof t2_data !== "undefined" ? t2_data : null },
    { id: "mt", name: "Spesiaalit ja muut taskarit", table: "mt", data: typeof mt_data !== "undefined" ? mt_data : null },
    { id: "al", name: "Kirjat ja albumit", table: "al", data: typeof al_data !== "undefined" ? al_data : null }
  ];
  const byId = new Map(SERIES.map(s => [s.id, s]));
  const LABELS = { home: "Kotona", sln: "Savonlinnassa", none: "En omista" };
  const PAGE_SIZE = 500;
  const LATEST_COUNT = 20;
  const STORAGE = { series: "kirjakokoelma.series", theme: "kirjakokoelma.theme" };

  const $ = id => document.getElementById(id);
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = String(value);
    return node;
  };
  const text = value => value == null ? "" : String(value);
  const getStorage = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const setStorage = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const fmtNumber = new Intl.NumberFormat("fi-FI");
  const fmtPercent = new Intl.NumberFormat("fi-FI", { maximumFractionDigits: 1 });
  /* const fmtUpdatedDate = new Intl.DateTimeFormat("fi-FI", { day: "numeric", month: "numeric", year: "numeric" }); */
  const fmtUpdatedDate = new Intl.DateTimeFormat("fi-FI", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric"
  });
  const fmtUpdatedTime = new Intl.DateTimeFormat("fi-FI", { hour: "numeric", minute: "2-digit" });

  // Oma kopio numerojärjestyksessä; alkuperäisiin listoihin ei kosketa.
  // Kirjan yksilöivä avain on aina sarjatunnus + nro, ei pelkkä nro.
  for (const series of SERIES) {
    series.books = [];
    series.dataError = "";
    try {
      if (!Array.isArray(series.data)) throw new Error("Kirjalista ei latautunut.");
      const used = new Set();
      series.books = series.data.map(book => {
        if (!book || book.nro == null || text(book.nro).trim() === "") throw new Error("Kirjan numero puuttuu.");
        const nro = Number(book.nro);
        if (!Number.isSafeInteger(nro) || used.has(nro)) throw new Error("Virheellinen tai toistuva kirjanumero.");
        used.add(nro);
        return { ...book, nro };
      }).sort((a, b) => a.nro - b.nro);
    } catch (error) {
      series.books = [];
      series.dataError = error.message;
      console.warn(series.id, error.message);
    }
    series.bookByNumber = new Map(series.books.map(b => [b.nro, b]));
    series.ownership = new Map();
    series.loadState = "idle"; // idle | loading | ready | error
    series.loadError = "";
    series.pending = new Map();
    series.updated = null;
    series.updatedError = false;
    series.updatedVersion = 0;
  }
  const allBooks = SERIES.flatMap(series => series.books.map(book => ({ series, book })));

  let client = null;
  let configError = "";
  try {
    if (SUPABASE_URL.includes("OMA-PROJEKTISI") || SUPABASE_PUBLISHABLE_KEY.startsWith("OMA_")) {
      throw new Error("Supabase-yhteys ei ole vielä määritetty. Täytä projektiosoite ja julkinen avain sovelluksen asetuksiin.");
    }
    if (!window.supabase?.createClient) throw new Error("Supabasen selainkirjasto ei latautunut. Tarkista verkkoyhteys.");
    if (!SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_")) {
      throw new Error("Käytä Supabasen sb_publishable_-avainta, älä salaista avainta.");
    }
    const url = new URL(SUPABASE_URL);
    if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash) {
      throw new Error("Supabasen projektiosoitteen pitää olla HTTPS-osoite ilman polkua.");
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: false }
    });
  } catch (error) {
    configError = error.message || "Supabase-yhteys ei ole käytettävissä.";
  }

  let activeSeries = byId.get(getStorage(STORAGE.series)) || SERIES[0];
  let view = "series";
  let filter = "all";
  let editing = false;
  let authenticating = false;
  let toastTimer;
  let highlightTimer;
  let searchTimer;
  let pendingJump = null;
  let returnToResults = null;
  const mobileMenu = matchMedia("(max-width: 1200px)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function showToast(message, error = false) {
    const node = $("toast");
    clearTimeout(toastTimer);
    node.textContent = message;
    node.classList.toggle("error", error);
    node.hidden = false;
    toastTimer = setTimeout(() => { node.hidden = true; }, error ? 7000 : 3000);
  }

  function goTop(smooth = false) {
    window.scrollTo({ top: 0, behavior: smooth && !reducedMotion.matches ? "smooth" : "auto" });
  }

  function closeMenu() {
    $("navigation").classList.remove("is-open");
    $("menuToggle").setAttribute("aria-expanded", "false");
  }

  function updateHeaderHeight() {
    document.documentElement.style.setProperty("--header-height", $("topbar").offsetHeight + "px");
  }
  if ("ResizeObserver" in window) new ResizeObserver(updateHeaderHeight).observe($("topbar"));
  window.addEventListener("resize", updateHeaderHeight);

  function hasPendingWrites() {
    return SERIES.some(series => series.pending.size > 0);
  }

  function updateNavigation() {
    const title = view === "series" ? activeSeries.name : $(view + "Button").textContent;
    $("brandTitle").textContent = title;
    $("seriesSelect").value = view === "series" ? activeSeries.id : "";
    $("searchButton").toggleAttribute("aria-current", false);
    $("latestButton").toggleAttribute("aria-current", false);
    if (view === "search") $("searchButton").setAttribute("aria-current", "page");
    if (view === "latest") $("latestButton").setAttribute("aria-current", "page");
    $("quickWrap").hidden = view !== "series" || activeSeries.books.length === 0;
    $("editBanner").hidden = !editing;
    $("editButton").textContent = editing ? "Lopeta muokkaus" : "Muokkaustila";
    $("editButton").setAttribute("aria-pressed", String(editing));
    $("editButton").disabled = authenticating || (editing && hasPendingWrites());
    $("refreshButton").disabled = !client || activeSeries.loadState === "loading" || activeSeries.pending.size > 0;
    $("seriesView").hidden = view !== "series";
    $("backResults").hidden = !returnToResults;
    $("searchView").hidden = view !== "search";
    $("latestView").hidden = view !== "latest";
    document.title = title + " – Kirjakokoelma";
  }

  function applyTheme(theme) {
    if (!["system", "light", "dark"].includes(theme)) theme = "system";
    if (theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    $("themeSelect").value = theme;
    setStorage(STORAGE.theme, theme);
  }

  // ================================================================
  // 2. SUPABASE: omistustiedot ja upd-taulun päivitysajat
  // ================================================================
  function statusOf(series, book) {
    if (series.loadState !== "ready") return "unknown";
    const row = series.ownership.get(book.nro);
    // Puuttuva rivi merkitsee omistamatonta VAIN onnistuneen haun jälkeen.
    if (!row || row.omistan === false) return "none";
    return row.sln === true ? "sln" : "home";
  }

  function matchesFilter(series, book) {
    const status = statusOf(series, book);
    if (filter === "all" || series.loadState !== "ready") return true;
    if (filter === "owned") return status === "home" || status === "sln";
    return status === filter;
  }

  async function loadOwnership(series) {
    if (series.pending.size || series.loadState === "loading" || series.dataError) return;
    if (!client) {
      series.loadState = "error";
      series.loadError = configError;
      refreshSeriesIfVisible(series);
      return;
    }
    series.loadState = "loading";
    series.loadError = "";
    refreshSeriesIfVisible(series);
    try {
      // Supabase rajaa palautettavien rivien määrää: luetaan tarvittaessa
      // useampi sivu. Käyttäjä näkee silti yhden pitkän kirjaluettelon.
      const rows = new Map();
      let offset = 0;
      let total = null;
      while (true) {
        const query = offset === 0
          ? client.from(series.table).select("numero,omistan,sln", { count: "exact" })
          : client.from(series.table).select("numero,omistan,sln");
        const { data, error, count } = await query.order("numero", { ascending: true })
          .range(offset, offset + PAGE_SIZE - 1);
        if (error) throw error;
        if (!Array.isArray(data)) throw new Error("Omistustietoja ei saatu.");
        if (offset === 0 && Number.isInteger(count)) total = count;
        if (!data.length) {
          if (total !== null && offset < total) throw new Error("Omistustiedot jäivät puutteellisiksi. Yritä uudelleen.");
          break;
        }
        for (const row of data) {
          const nro = Number(row.numero);
          if (!Number.isSafeInteger(nro) || typeof row.omistan !== "boolean" ||
              (row.omistan && typeof row.sln !== "boolean") || rows.has(nro)) {
            throw new Error("Tietokannan omistusrivissä on virheellinen arvo tai toistuva numero.");
          }
          rows.set(nro, row);
        }
        offset += data.length;
        if (total !== null && offset >= total) break;
      }
      series.ownership = rows;
      series.loadState = "ready";
    } catch (error) {
      console.warn("Omistustietojen haku epäonnistui:", series.id, error.message);
      series.loadState = "error";
      series.loadError = "Omistustietoja ei voitu ladata. Tarkista yhteys ja taulun lukuoikeudet ja yritä uudelleen.";
      // Vanhoja tai osittaisia tietoja ei näytetä varmoina tietoina.
    }
    refreshSeriesIfVisible(series);
  }

  function showUpdated() {
    const date = activeSeries.updated;
    $("updatedLabel").textContent = activeSeries.updatedError
      ? "Päivitysaikaa ei voitu hakea"
      : date
        ? "Omistustiedot päivitetty " + fmtUpdatedDate.format(date) + " klo " + fmtUpdatedTime.format(date)
        : "Omistustietojen päivitysaika –";
  }

  // Päivitysaika haetaan käynnistyksessä kerralla kaikille viidelle sarjalle.
  // Muutokset upd-tauluun tekee tietokannan nykyinen triggeri.
  async function loadUpdated(seriesList = SERIES) {
    if (!client) return;
    const versions = new Map(seriesList.map(s => [s.id, ++s.updatedVersion]));
    try {
      const { data, error } = await client.from("upd").select("nimi,paivitetty")
        .in("nimi", seriesList.map(s => s.id));
      if (error) throw error;
      if (!Array.isArray(data)) throw new Error("Päivitysaikoja ei saatu.");
      for (const s of seriesList) {
        if (versions.get(s.id) !== s.updatedVersion) continue;
        const row = data.find(r => r.nimi === s.id);
        const date = row?.paivitetty ? new Date(row.paivitetty) : null;
        s.updated = date && !Number.isNaN(date.getTime()) ? date : null;
        s.updatedError = false;
      }
    } catch (error) {
      console.warn("Päivitysaikojen haku epäonnistui:", error.message);
      for (const s of seriesList) {
        if (versions.get(s.id) === s.updatedVersion) s.updatedError = true;
      }
    }
    if (view === "series") showUpdated();
  }

  // ================================================================
  // 3. KIRJAKORTIT, TILASTOT, SUODATTIMET JA PIKAVALINNAT
  // ================================================================
  function createCover(book) {
    const wrap = el("div", "cover");
    const fallback = el("span", "cover-fallback", "Ei kansikuvaa");
    if (!text(book.co)) {
      wrap.append(fallback);
      return wrap;
    }
    const image = el("img");
    image.width = 80;
    image.height = 121;
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = text(book.ti) ? "Kansi: " + text(book.ti) : "Kirjan kansi";
    image.addEventListener("error", () => wrap.replaceChildren(fallback), { once: true });
    image.src = "images/" + encodeURIComponent(text(book.co));
    wrap.append(image);
    return wrap;
  }

  function bookCardId(series, book) { return "book-" + series.id + "-" + book.nro; }

  function makeOwnershipControls(series, book) {
    const wrap = el("div", "ownership-area");
    const status = series.pending.get(book.nro) ?? statusOf(series, book);
    const saving = series.pending.has(book.nro);
    if (editing && series.loadState === "ready") {
      const group = el("div", "status-choices");
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Omistustieto: " + text(book.ti));
      for (const value of ["home", "sln", "none"]) {
        const button = el("button", "status-choice", LABELS[value]);
        button.type = "button";
        button.dataset.status = value;
        button.setAttribute("aria-pressed", String(status === value));
        button.disabled = saving || Boolean(series.needsReload);
        button.addEventListener("click", () => saveOwnership(series, book, value));
        group.append(button);
      }
      wrap.append(group);
      if (saving) wrap.append(el("p", "muted saving-message", "Tallennetaan…"));
    } else {
      const label = status === "unknown"
        ? (series.loadState === "error" ? "Omistustieto ei saatavilla" : "Omistustietoa ladataan…")
        : LABELS[status];
      wrap.append(el("span", "ownership status-" + status, label));
    }
    return wrap;
  }

  function createSeriesCard(series, book) {
    const card = el("article", "book-card");
    card.id = bookCardId(series, book);
    card.tabIndex = -1;
    card.append(el("span", "book-number", "#" + String(book.nro).padStart(3, "0")));
    const content = el("div", "book-content");
    if (text(book.na)) content.append(el("p", "book-years", text(book.na)));
    content.append(el("h2", "book-title", text(book.ti) || "Nimetön kirja"));
    if (text(book.st)) content.append(el("p", "book-description", text(book.st)));
    content.append(makeOwnershipControls(series, book));
    card.append(createCover(book), content);
    return card;
  }

  function createResultCard(series, book, latest = false) {
    const card = el("a", "book-card is-link");
    card.href = "#" + bookCardId(series, book);
    // Myös näppäimistön Enter avaa kirjan. Omistustietoja ei haeta tässä näkymässä.
    card.addEventListener("click", event => {
      event.preventDefault();
      returnToResults = { view, card, scrollY: window.scrollY };
      openSeries(series, book.nro);
    });
    const content = el("div", "book-content");
    content.append(el("p", "book-meta", series.name));
    if (text(book.na)) content.append(el("p", "book-years", text(book.na)));
    content.append(el("h2", "book-title", text(book.ti) || "Nimetön kirja"));
    if (text(book.st)) content.append(el("p", "book-description", text(book.st)));
    if (latest) content.append(el("p", "book-meta", "Julkaistu " + formatPublicationDate(book.ts)));
    card.append(createCover(book), content);
    return card;
  }

  let coverageFrame;

  function updateCoverage(ready, percent) {
    const bar = $("coverage");
    const entering = bar.hidden && ready;
    bar.hidden = !ready;
    cancelAnimationFrame(coverageFrame);
    if (!entering || !percent || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bar.value = percent;
      return;
    }

    bar.value = 0;
    const start = performance.now();
    function animate(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / 1500));
      bar.value = percent * (1 - (1 - progress) ** 3);
      if (progress < 1) coverageFrame = requestAnimationFrame(animate);
    }
    coverageFrame = requestAnimationFrame(animate);
  }

  function updateStats(series) {
    const ready = series.loadState === "ready";
    $("statTotal").textContent = series.dataError ? "–" : fmtNumber.format(series.books.length);
    let home = 0, sln = 0;
    if (ready) {
      for (const b of series.books) {
        const status = statusOf(series, b);
        if (status === "home") home++;
        if (status === "sln") sln++;
      }
    }
    const owned = home + sln;
    const percent = series.books.length ? 100 * owned / series.books.length : 0;
    $("statOwned").textContent = ready ? fmtNumber.format(owned) : "–";
    $("statMissing").textContent = ready ? fmtNumber.format(series.books.length - owned) : "–";
    $("statHome").textContent = ready ? fmtNumber.format(home) : "–";
    $("statSln").textContent = ready ? fmtNumber.format(sln) : "–";
    $("statPercent").textContent = ready ? fmtPercent.format(percent) + " %" : "–";
    updateCoverage(ready, percent);
  }

  function renderSeriesList() {
    const s = activeSeries;
    const list = $("seriesList");
    const fragment = document.createDocumentFragment();
    const books = s.books.filter(book => matchesFilter(s, book));
    for (const book of books) fragment.append(createSeriesCard(s, book));
    if (!books.length && !s.dataError) fragment.append(el("p", "notice", s.books.length ? "Suodatinta vastaavia kirjoja ei ole." : "Sarjassa ei ole kirjoja."));
    list.replaceChildren(fragment);
    updateSeriesCount(books.length);
  }

  function updateSeriesCount(count = activeSeries.books.filter(b => matchesFilter(activeSeries, b)).length) {
    $("seriesCount").textContent = "Näytetään " + fmtNumber.format(count) + " / " + fmtNumber.format(activeSeries.books.length) + " kirjaa";
  }

/*
  function buildQuickChoices(series) {
    const select = $("quickSelect");
    const label = el("option", "", "Pikavalinnat");
    label.value = "";
    select.replaceChildren(label);
    // Ensimmäinen kirja ja ensimmäinen olemassa oleva kirja jokaisessa
    // 50 numeron ryhmässä (1, 50, 100… tai seuraava olemassa oleva nro).
    let previousBucket;
    for (const b of series.books) {
      const bucket = Math.floor(b.nro / 50);
      if (bucket === previousBucket) continue;
      previousBucket = bucket;
      const option = el("option", "", b.nro);
      option.value = String(b.nro);
      select.append(option);
    }
  }
*/

  function buildQuickChoices(series) {
    const select = $("quickSelect");
    const label = el("option", "", "Pikavalinnat");

    label.value = "";
    select.replaceChildren(label);

    // Pikavalinnat 50 kirjan välein
    let previousBucket;

    for (const b of series.books) {
        const bucket = Math.floor(b.nro / 50);

        if (bucket === previousBucket) continue;

        previousBucket = bucket;

        const option = el("option", "", b.nro);
        option.value = String(b.nro);
        select.append(option);
    }

    // Lisätään sarjan viimeinen kirja
    const lastBook = series.books[series.books.length - 1];

    if (lastBook &&
        select.lastElementChild.value !== String(lastBook.nro)) {

        const option = el("option", "", lastBook.nro);
        option.value = String(lastBook.nro);
        select.append(option);
    }
}

  function renderSeries() {
    const s = activeSeries;
    $("seriesTitle").textContent = s.name;
    showUpdated();
    updateStats(s);
    buildQuickChoices(s);
    $("ownershipFilter").disabled = s.loadState !== "ready";
    // Jos haku epäonnistuu, ei suodateta tuntemattomia kirjoja väärin.
    if (s.loadState !== "ready") filter = "all";
    $("ownershipFilter").value = filter;
    const notice = $("seriesNotice");
    const message = s.dataError ? "Kirjalistan lataaminen epäonnistui: " + s.dataError
      : s.loadState === "error" ? s.loadError
      : s.loadState === "loading" ? "Omistustietoja ladataan…" : "";
    notice.textContent = message;
    notice.hidden = !message;
    notice.classList.toggle("error", Boolean(s.dataError || s.loadState === "error"));
    renderSeriesList();
    updateNavigation();
    finishJump();
  }

  function refreshSeriesIfVisible(series) {
    if (view === "series" && activeSeries === series) renderSeries();
  }

  function finishJump() {
    if (!pendingJump || view !== "series" || activeSeries.id !== pendingJump.seriesId ||
        activeSeries.loadState === "loading" || (activeSeries.loadState === "idle" && !activeSeries.dataError)) return;
    const { seriesId, nro } = pendingJump;
    pendingJump = null;
    requestAnimationFrame(() => {
      if (view !== "series" || activeSeries.id !== seriesId) return;
      const target = $(bookCardId(activeSeries, { nro }));
      if (!target) return;
      document.querySelectorAll(".book-card.highlight").forEach(n => n.classList.remove("highlight"));
      target.classList.add("highlight");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "auto" : "smooth" });
      clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => target.classList.remove("highlight"), 3000);
    });
  }

  function openSeries(series, nro = null) {
    if (nro == null) returnToResults = null;
    const alreadyHere = view === "series" && activeSeries === series;
    if (!alreadyHere) $("coverage").hidden = true;
    view = "series";
    activeSeries = series;
    setStorage(STORAGE.series, series.id);
    filter = "all";
    pendingJump = nro == null ? null : { seriesId: series.id, nro };
    closeMenu();
    if (nro == null) goTop();
    // Hae omistustiedot sarjaa vaihdettaessa. Saman sarjan pikavalinnat
    // käyttävät muistissa olevia tietoja eivätkä tee erillistä hakua.
    if ((!alreadyHere || series.loadState === "idle" || series.loadState === "error") &&
        series.loadState !== "loading" && !series.pending.size && !series.dataError) {
      void loadOwnership(series);
    } else {
      renderSeries();
    }
  }

  // ================================================================
  // 4. OMISTUSTIETOJEN TALLENNUS
  // ================================================================
  function updateVisibleCard(series, book) {
    if (view !== "series" || activeSeries !== series) return;
    const card = $(bookCardId(series, book));
    if (!matchesFilter(series, book)) {
      card?.remove();
      if (!$("seriesList").childElementCount) renderSeriesList();
      return;
    }
    if (!card) return renderSeriesList();
    card.querySelector(".ownership-area")?.replaceWith(makeOwnershipControls(series, book));
  }

  async function saveOwnership(series, book, status) {
    if (!client || !editing || authenticating || series.loadState !== "ready" ||
        series.pending.has(book.nro) || series.needsReload || !Object.hasOwn(LABELS, status) || statusOf(series, book) === status) return;
    series.pending.set(book.nro, status);
    updateVisibleCard(series, book);
    updateNavigation();
    const values = { numero: book.nro, omistan: status !== "none", sln: status === "sln" };
    try {
      // numero on taulun PRIMARY KEY tai UNIQUE. Upsert luo puuttuvan
      // rivin tai päivittää olemassa olevan rivin. RLS tarkistaa oikeudet.
      const { data, error } = await client.from(series.table)
        .upsert(values, { onConflict: "numero" }).select("numero,omistan,sln").single();
      if (error) throw error;
      if (!data || Number(data.numero) !== book.nro || data.omistan !== values.omistan || data.sln !== values.sln) {
        throw new Error("Palvelin ei vahvistanut tallennettua omistustietoa.");
      }
      series.ownership.set(book.nro, data);
      showToast((text(book.ti) || "Kirja " + book.nro) + " – " + LABELS[status] + " tallennettu");
      // Haetaan triggerin oikeasti tallentama päivitysaika, ei selaimen kellonaikaa.
      void loadUpdated([series]);
    } catch (error) {
      console.warn("Omistustiedon tallennus epäonnistui:", series.id, book.nro, error.message);
      showToast("Tallennusta ei voitu vahvistaa. Päivitä tiedot ennen uutta yritystä.", true);
      // Virheen jälkeen tietokannan tila voi olla epävarma (esim. yhteys
      // katkesi vastauksen aikana). Päivitetään koko sarja kirjoitusten jälkeen.
      series.needsReload = true;
    } finally {
      series.pending.delete(book.nro);
      if (series.needsReload && !series.pending.size) {
        series.needsReload = false;
        void loadOwnership(series);
      } else {
        updateVisibleCard(series, book);
        if (view === "series" && activeSeries === series) {
          updateStats(series);
          updateSeriesCount();
        }
      }
      updateNavigation();
    }
  }

  // ================================================================
  // 5. HAKU JA 20 VIIMEKSI JULKAISTUA
  // ================================================================
  const normalize = value => text(value).normalize("NFC").toLocaleLowerCase("fi-FI");

  function renderSearch() {
    if (view !== "search") return;
    const query = normalize($("searchInput").value).trim();
    const scope = $("searchSeries").value;
    const list = $("searchList");
    if (!query) {
      $("searchCount").textContent = "Kirjoita hakusana tai kirjanumero.";
      list.replaceChildren();
      return;
    }
    const terms = query.split(/\s+/);
    const results = allBooks.filter(({ series, book }) => {
      if (scope !== "all" && series.id !== scope) return false;
      const fields = [book.ti, book.st, book.na].map(normalize);
      return terms.every(term => {
        // Numerolla haettaessa nro täsmällisesti; tekstit (myös na)
        // voivat sisältää numeron osana hakutekstiä.
        const numberMatch = /^\d+$/.test(term) && Number(term) === book.nro;
        return numberMatch || fields.some(field => field.includes(term));
      });
    });
    const fragment = document.createDocumentFragment();
    for (const { series, book } of results) fragment.append(createResultCard(series, book));
    if (!results.length) fragment.append(el("p", "notice", "Hakua vastaavia kirjoja ei löytynyt."));
    $("searchCount").textContent = fmtNumber.format(results.length) + " hakutulosta";
    if (SERIES.some(s => s.dataError && (scope === "all" || scope === s.id))) $("searchCount").textContent += " · Huom. osa kirjalistoista ei latautunut.";
    list.replaceChildren(fragment);
  }

  function publicationParts(ts) {
    // ts = VVVVKKPP, ei paikallista aikavyöhykemuunnosta.
    const n = Number(ts);
    if (!Number.isInteger(n) || !/^\d{8}$/.test(String(n))) return null;
    const year = Math.floor(n / 10000);
    const month = Math.floor(n / 100) % 100;
    const day = n % 100;
    const d = new Date(Date.UTC(year, month - 1, day));
    return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day
      ? { n, year, month, day } : null;
  }
  function formatPublicationDate(ts) {
    const p = publicationParts(ts);
    return p ? p.day + "." + p.month + "." + p.year : "–";
  }

  function renderLatest() {
    const latest = allBooks.map(entry => ({ ...entry, date: publicationParts(entry.book.ts) }))
      .filter(entry => entry.date)
      .sort((a, b) => b.date.n - a.date.n ||
        text(a.book.ti).localeCompare(text(b.book.ti), "fi") ||
        SERIES.indexOf(a.series) - SERIES.indexOf(b.series) ||
        a.book.nro - b.book.nro)
      .slice(0, LATEST_COUNT);
    const fragment = document.createDocumentFragment();
    for (const { series, book } of latest) fragment.append(createResultCard(series, book, true));
    if (!latest.length) fragment.append(el("p", "notice", "Julkaisupäivältään tunnettuja kirjoja ei löytynyt."));
    $("latestList").replaceChildren(fragment);
    const notice = $("latestNotice");
    notice.hidden = !SERIES.some(s => s.dataError);
    notice.textContent = "Huom. osa kirjalistoista ei latautunut, joten luettelo voi olla puutteellinen.";
  }

  function openOtherView(nextView, previous = null) {
    returnToResults = null;
    view = nextView;
    pendingJump = null;
    closeMenu();
    updateNavigation();
    if (previous) {
      previous.card.focus({ preventScroll: true });
      window.scrollTo({ top: previous.scrollY, behavior: "instant" });
      return;
    }
    goTop();
    if (view === "search") {
      renderSearch();
      $("searchInput").focus({ preventScroll: true });
    } else renderLatest();
  }

  // ================================================================
  // 6. MUOKKAUSTILAN KIRJAUTUMINEN
  // ================================================================
  function displayLoginError(message) {
    $("loginError").textContent = message;
    $("loginError").hidden = !message;
  }

  function setLoginBusy(busy) {
    authenticating = busy;
    $("loginSubmit").disabled = busy;
    $("cancelLogin").disabled = busy;
    $("password").disabled = busy;
    $("loginSubmit").textContent = busy ? "Kirjaudutaan…" : "Kirjaudu";
    updateNavigation();
  }

  function openLogin() {
    if (!client) { showToast(configError, true); return; }
    closeMenu();
    $("password").value = "";
    displayLoginError("");
    $("loginDialog").showModal();
    $("password").focus();
  }

  async function login(event) {
    event.preventDefault();
    if (authenticating || !client) return;
    // Salasanaa ei tallenneta eikä sen ympäriltä poisteta välilyöntejä.
    const password = $("password").value;
    if (!password) return;
    setLoginBusy(true);
    displayLoginError("");
    try {
      // login-admin on kirjautumispiste, joten käyttäjän JWT:tä ei vielä ole.
      // Publishable key lähetetään apikey-otsakkeessa, EI Bearer-tokenina.
      const response = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/functions/v1/login-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE_PUBLISHABLE_KEY },
        body: JSON.stringify({ password })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401 && result.error === "Virheellinen salasana.") throw new Error("Virheellinen salasana.");
        if (response.status === 401) throw new Error("Kirjautumispyyntö hylättiin. Tarkista login-admin-funktion JWT-asetus ja projektin avain.");
        if (response.status === 429) throw new Error("Liian monta kirjautumisyritystä. Yritä myöhemmin.");
        throw new Error("Kirjautuminen epäonnistui. Tarkista login-admin-funktion asetukset.");
      }
      if (typeof result.access_token !== "string" || typeof result.refresh_token !== "string") {
        throw new Error("Palvelin ei palauttanut kirjautumistunnisteita.");
      }
      const { data, error } = await client.auth.setSession({
        access_token: result.access_token,
        refresh_token: result.refresh_token
      });
      if (error || !data.session) throw new Error("Kirjautumisistuntoa ei voitu avata.");
      editing = true;
      $("loginDialog").close();
      if (view === "series") renderSeriesList();
      showToast("Muokkaustila käytössä.");
    } catch (error) {
      displayLoginError(error instanceof TypeError ? "Yhteys kirjautumispalveluun epäonnistui." : (error.message || "Kirjautuminen epäonnistui."));
    } finally {
      $("password").value = "";
      setLoginBusy(false);
      if ($("loginDialog").open) $("password").focus();
    }
  }

  async function logout() {
    if (!editing || authenticating || hasPendingWrites()) return;
    // Estä uudet kirjoitukset heti. Kirjaudu ulos vain tältä istunnolta.
    editing = false;
    authenticating = true;
    closeMenu();
    if (view === "series") renderSeriesList();
    updateNavigation();
    try {
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) throw error;
      showToast("Muokkaustila päättynyt.");
    } catch {
      showToast("Muokkaustila suljettiin. Palvelimen uloskirjautumista ei voitu vahvistaa.", true);
    } finally {
      authenticating = false;
      updateNavigation();
    }
  }

  if (client) {
    client.auth.onAuthStateChange((event, session) => {
      // Istunnon päätyttyä poistetaan muokkauspainikkeet. Ei tehdä
      // Auth-kirjaston kutsuja tämän callbackin sisällä.
      if ((event === "SIGNED_OUT" || (event === "TOKEN_REFRESHED" && !session)) && editing) {
        editing = false;
        setTimeout(() => {
          if (view === "series") renderSeriesList();
          updateNavigation();
          showToast("Kirjautumisistunto päättyi. Kirjaudu uudelleen.", true);
        }, 0);
      }
    });
  }

  // ================================================================
  // 7. TAPAHTUMAT JA KÄYNNISTYS
  // ================================================================
  const seriesPlaceholder = el("option", "", "Valitse kirjasarja");
  seriesPlaceholder.value = "";
  seriesPlaceholder.disabled = true;
  $("seriesSelect").append(seriesPlaceholder);
  for (const s of SERIES) {
    for (const select of [$("seriesSelect"), $("searchSeries")]) {
      const option = el("option", "", s.name);
      option.value = s.id;
      select.append(option);
    }
  }
  $("seriesSelect").addEventListener("change", e => openSeries(byId.get(e.target.value) || SERIES[0]));
  // Otsikkopainike palauttaa viimeksi käytetyn sarjan luetteloon.
  $("homeButton").addEventListener("click", () => openSeries(activeSeries));
  $("searchButton").addEventListener("click", () => openOtherView("search"));
  $("latestButton").addEventListener("click", () => openOtherView("latest"));
  $("quickSelect").addEventListener("change", e => {
    if (e.target.value !== "") openSeries(activeSeries, Number(e.target.value));
    e.target.value = "";
  });
  $("ownershipFilter").addEventListener("change", e => {
    pendingJump = null;
    filter = e.target.value;
    renderSeriesList();
  });
  $("refreshButton").addEventListener("click", () => {
    pendingJump = null;
    void loadOwnership(activeSeries);
    void loadUpdated([activeSeries]);
  });
  $("searchInput").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderSearch, 120);
  });
  $("searchSeries").addEventListener("change", renderSearch);
  $("themeSelect").addEventListener("change", e => {
    applyTheme(e.target.value);
    closeMenu();
  });
  $("editButton").addEventListener("click", () => editing ? void logout() : openLogin());
  $("loginForm").addEventListener("submit", login);
  $("cancelLogin").addEventListener("click", () => $("loginDialog").close());
  $("loginDialog").addEventListener("cancel", e => { if (authenticating) e.preventDefault(); });
  $("loginDialog").addEventListener("close", () => { $("password").value = ""; });
  $("menuToggle").addEventListener("click", () => {
    const isOpen = $("navigation").classList.toggle("is-open");
    $("menuToggle").setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", event => {
    if (!$("topbar").contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && $("navigation").classList.contains("is-open")) {
      closeMenu(); $("menuToggle").focus();
    }
  });
  mobileMenu.addEventListener("change", closeMenu);
  $("backResults").addEventListener("click", () => {
    if (returnToResults) openOtherView(returnToResults.view, returnToResults);
  });
  $("backTop").addEventListener("click", () => goTop(true));
  window.addEventListener("scroll", () => { $("backTop").hidden = window.scrollY < 450; }, { passive: true });

  applyTheme(getStorage(STORAGE.theme) || "system");
  updateHeaderHeight();
  openSeries(activeSeries);
  void loadUpdated();
})();
