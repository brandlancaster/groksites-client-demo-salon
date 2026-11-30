/* Pellora demo — forms send nothing; booking and gift cards are placeholders. */
(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById("menu");
  const btn = document.querySelector(".menu-btn");
  if (menu && btn) {
    btn.addEventListener("click", function () {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals.forEach(function (el) { el.classList.add("in"); });
    } else if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }
  }

  document.querySelectorAll("form[data-sample]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const status = form.querySelector(".form-status") || form.parentElement.querySelector(".form-status");
      form.hidden = true;
      if (status) {
        status.classList.add("show");
        status.focus && status.setAttribute("tabindex", "-1");
        status.focus();
      }
    });
  });

  /* Services tabs / accordion */
  const tabs = document.querySelectorAll(".menu-tabs [role='tab']");
  const panels = document.querySelectorAll(".menu-panel");
  const acc = document.querySelectorAll(".accordion-trigger");

  function showPanel(id, fromAccordion) {
    panels.forEach(function (panel) {
      const on = panel.id === id;
      panel.hidden = !on;
      panel.classList.toggle("open", on);
    });
    tabs.forEach(function (tab) {
      const on = tab.getAttribute("aria-controls") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    acc.forEach(function (b) {
      const on = b.getAttribute("aria-controls") === id;
      b.setAttribute("aria-expanded", on ? "true" : "false");
    });
    if (fromAccordion) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      showPanel(tab.getAttribute("aria-controls"), false);
    });
    tab.addEventListener("keydown", function (e) {
      const list = Array.from(tabs);
      const i = list.indexOf(tab);
      let next = i;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % list.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + list.length) % list.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = list.length - 1;
      else return;
      e.preventDefault();
      list[next].focus();
      showPanel(list[next].getAttribute("aria-controls"), false);
    });
  });
  acc.forEach(function (b) {
    b.addEventListener("click", function () {
      const id = b.getAttribute("aria-controls");
      const panel = document.getElementById(id);
      const already = panel && !panel.hidden && panel.classList.contains("open");
      if (already && window.matchMedia("(max-width: 700px)").matches) {
        panel.hidden = true;
        panel.classList.remove("open");
        b.setAttribute("aria-expanded", "false");
      } else {
        showPanel(id, true);
      }
    });
  });


  function openFromHash() {
    if (!tabs.length) return;
    const hash = (location.hash || "").replace("#", "");
    if (!hash) return;
    const id = "panel-" + hash;
    if (document.getElementById(id)) showPanel(id, false);
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  /* Gallery filter + lightbox */
  const filters = document.querySelector("[data-filters]");
  const items = document.querySelectorAll("[data-gallery] a");
  if (filters && items.length) {
    filters.addEventListener("click", function (e) {
      const button = e.target.closest("button[data-filter]");
      if (!button) return;
      filters.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });
      const key = button.getAttribute("data-filter");
      items.forEach(function (item) {
        const show = key === "all" || item.getAttribute("data-cat") === key;
        item.hidden = !show;
      });
    });
  }

  const lb = document.getElementById("lightbox");
  if (lb && items.length) {
    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector("[data-lb-cap]");
    document.querySelector("[data-gallery]").addEventListener("click", function (e) {
      const link = e.target.closest("a");
      if (!link) return;
      e.preventDefault();
      lbImg.src = link.getAttribute("href");
      lbImg.alt = link.querySelector("img").alt || "";
      if (lbCap) lbCap.textContent = link.getAttribute("data-cap") || "";
      if (typeof lb.showModal === "function") lb.showModal();
    });
    lb.querySelector("[data-lb-close]").addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) lb.close();
    });
  }

  /* Gift card amount + custom */
  const customWrap = document.getElementById("custom-amount-wrap");
  const customInput = document.getElementById("custom-amount");
  document.querySelectorAll("input[name='amount']").forEach(function (radio) {
    radio.addEventListener("change", function () {
      const isCustom = radio.value === "custom";
      if (customWrap) customWrap.hidden = !isCustom;
      if (isCustom && customInput) customInput.focus();
    });
  });

  /* Booking widget */
  const book = document.getElementById("book-widget");
  if (!book) return;

  const SERVICES = [
    { id: "cut-style", cat: "Hair", name: "Women’s cut & style", mins: 60, price: "$68–$95" },
    { id: "mens-cut", cat: "Hair", name: "Men’s cut", mins: 30, price: "$42" },
    { id: "blowout", cat: "Hair", name: "Blowout", mins: 45, price: "$45" },
    { id: "child-cut", cat: "Hair", name: "Children’s cut", mins: 30, price: "$32" },
    { id: "event-style", cat: "Hair", name: "Event styling", mins: 75, price: "from $120" },
    { id: "single-process", cat: "Color", name: "Single process color", mins: 90, price: "$85+" },
    { id: "roots", cat: "Color", name: "Root touch-up", mins: 75, price: "$75" },
    { id: "partial-hl", cat: "Color", name: "Partial highlights", mins: 120, price: "$130+" },
    { id: "balayage", cat: "Color", name: "Balayage", mins: 150, price: "$200+" },
    { id: "gloss", cat: "Color", name: "Gloss / toner", mins: 45, price: "$45" },
    { id: "mani", cat: "Nails", name: "Classic manicure", mins: 45, price: "$32" },
    { id: "gel-mani", cat: "Nails", name: "Gel manicure", mins: 60, price: "$48" },
    { id: "pedi", cat: "Nails", name: "Classic pedicure", mins: 50, price: "$48" },
    { id: "spa-pedi", cat: "Nails", name: "Spa pedicure", mins: 70, price: "$68" },
    { id: "lash-lift", cat: "Lashes", name: "Lash lift & tint", mins: 75, price: "$95" },
    { id: "classic-lash", cat: "Lashes", name: "Classic lash extensions", mins: 120, price: "$145" },
    { id: "hybrid-lash", cat: "Lashes", name: "Hybrid lashes", mins: 135, price: "$165" },
    { id: "brow", cat: "Lashes", name: "Brow shape & tint", mins: 30, price: "$42" },
    { id: "express-facial", cat: "Facials", name: "Express facial", mins: 30, price: "$65" },
    { id: "signature-facial", cat: "Facials", name: "Signature facial", mins: 60, price: "$120" },
    { id: "hydrate-facial", cat: "Facials", name: "Hydrating facial", mins: 75, price: "$135" },
    { id: "swedish-60", cat: "Massage", name: "Swedish massage, 60 min", mins: 60, price: "$110" },
    { id: "swedish-90", cat: "Massage", name: "Swedish massage, 90 min", mins: 90, price: "$150" },
    { id: "deep-60", cat: "Massage", name: "Deep tissue, 60 min", mins: 60, price: "$125" },
    { id: "aroma-60", cat: "Massage", name: "Aromatherapy, 60 min", mins: 60, price: "$120" }
  ];
  const STAFF = [
    { id: "any", name: "Any available" },
    { id: "avery", name: "Avery" },
    { id: "jules", name: "Jules" },
    { id: "maren", name: "Maren" },
    { id: "willa", name: "Willa" }
  ];

  const state = { step: 1, service: null, staff: STAFF[0], date: null, time: null, month: startMonth() };
  const serviceList = document.getElementById("service-pick");
  const staffList = document.getElementById("staff-pick");
  const calLabel = document.getElementById("cal-label");
  const calGrid = document.getElementById("cal-grid");
  const slotBox = document.getElementById("slots");

  function startMonth() {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  }
  function isClosed(date) {
    return date.getDay() === 1; /* Monday, sample hours */
  }
  function isPast(date) {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d < t;
  }
  function hoursFor(date) {
    const day = date.getDay();
    if (day === 1) return null;
    if (day === 0) return { start: 10, end: 16 };
    if (day === 6) return { start: 9, end: 17 };
    return { start: 9, end: 19 };
  }
  function fmtDate(date) {
    return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  function renderServices() {
    const filter = document.getElementById("service-filter");
    const cat = filter ? filter.value : "all";
    serviceList.innerHTML = "";
    SERVICES.filter(function (s) { return cat === "all" || s.cat === cat; }).forEach(function (s) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.setAttribute("aria-pressed", state.service && state.service.id === s.id ? "true" : "false");
      b.innerHTML = "<div><strong>" + s.name + "</strong><span>" + s.cat + " · " + s.mins + " min</span></div><div class=\"price\">" + s.price + "</div>";
      b.addEventListener("click", function () {
        state.service = s;
        renderServices();
        updateSummary();
      });
      serviceList.appendChild(b);
    });
  }
  function renderStaff() {
    staffList.innerHTML = "";
    STAFF.forEach(function (p) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.setAttribute("aria-pressed", state.staff && state.staff.id === p.id ? "true" : "false");
      b.innerHTML = "<div><strong>" + p.name + "</strong><span>" + (p.id === "any" ? "First open chair" : "Sample stylist") + "</span></div>";
      b.addEventListener("click", function () {
        state.staff = p;
        renderStaff();
        updateSummary();
      });
      staffList.appendChild(b);
    });
  }
  function renderCal() {
    const m = state.month;
    calLabel.textContent = m.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDow = new Date(m.getFullYear(), m.getMonth(), 1).getDay();
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    calGrid.innerHTML = "";
    ["S", "M", "T", "W", "T", "F", "S"].forEach(function (d) {
      const el = document.createElement("div");
      el.className = "dow";
      el.textContent = d;
      calGrid.appendChild(el);
    });
    for (let i = 0; i < firstDow; i++) {
      const empty = document.createElement("div");
      calGrid.appendChild(empty);
    }
    for (let day = 1; day <= days; day++) {
      const date = new Date(m.getFullYear(), m.getMonth(), day);
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = String(day);
      const disabled = isClosed(date) || isPast(date);
      b.disabled = disabled;
      if (state.date && sameDay(state.date, date)) b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", function () {
        state.date = date;
        state.time = null;
        renderCal();
        renderSlots();
        updateSummary();
      });
      calGrid.appendChild(b);
    }
  }
  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function renderSlots() {
    slotBox.innerHTML = "";
    if (!state.date) {
      slotBox.innerHTML = "<p class=\"sample-note\">Choose a date to see sample times.</p>";
      return;
    }
    const hours = hoursFor(state.date);
    if (!hours) {
      slotBox.innerHTML = "<p class=\"sample-note\">Closed this day in the sample hours.</p>";
      return;
    }
    const mins = state.service ? state.service.mins : 60;
    const slots = [];
    for (let t = hours.start * 60; t + mins <= hours.end * 60; t += 30) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      const label = formatTime(h, m);
      slots.push(label);
    }
    /* Keep a modest, even set of sample times */
    slots.forEach(function (label) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      if (state.time === label) b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", function () {
        state.time = label;
        renderSlots();
        updateSummary();
      });
      slotBox.appendChild(b);
    });
  }
  function formatTime(h, m) {
    const ampm = h >= 12 ? "p.m." : "a.m.";
    const hr = ((h + 11) % 12) + 1;
    return hr + ":" + String(m).padStart(2, "0") + " " + ampm;
  }
  function updateSummary() {
    setText("sum-service", state.service ? state.service.name + " · " + state.service.price : "Not selected yet");
    setText("sum-staff", state.staff ? state.staff.name : "Any available");
    setText("sum-when", state.date && state.time ? fmtDate(state.date) + ", " + state.time : (state.date ? fmtDate(state.date) : "Not selected yet"));
    const next1 = document.getElementById("to-step-2");
    const next2 = document.getElementById("to-step-3");
    const next3 = document.getElementById("to-step-4");
    if (next1) next1.disabled = !state.service;
    if (next2) next2.disabled = !state.staff;
    if (next3) next3.disabled = !(state.date && state.time);
  }
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
  function showStep(n) {
    state.step = n;
    book.querySelectorAll(".book-step").forEach(function (step) {
      step.hidden = Number(step.getAttribute("data-step")) !== n;
    });
    book.querySelectorAll(".steps li").forEach(function (li) {
      const s = Number(li.getAttribute("data-step"));
      li.classList.toggle("current", s === n);
      li.classList.toggle("done", s < n);
    });
  }

  const filter = document.getElementById("service-filter");
  if (filter) filter.addEventListener("change", renderServices);
  document.getElementById("cal-prev").addEventListener("click", function () {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1);
    renderCal();
  });
  document.getElementById("cal-next").addEventListener("click", function () {
    state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1);
    renderCal();
  });
  document.getElementById("to-step-2").addEventListener("click", function () { if (state.service) showStep(2); });
  document.getElementById("to-step-3").addEventListener("click", function () { if (state.staff) showStep(3); });
  document.getElementById("to-step-4").addEventListener("click", function () { if (state.date && state.time) showStep(4); });
  book.querySelectorAll("[data-back]").forEach(function (b) {
    b.addEventListener("click", function () { showStep(Number(b.getAttribute("data-back"))); });
  });

  const details = document.getElementById("book-details");
  details.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("book-confirm").classList.add("show");
    details.hidden = true;
    document.getElementById("book-step-4-actions").hidden = true;
    setText("confirm-detail",
      (state.service ? state.service.name : "a service") +
      " with " + (state.staff ? state.staff.name : "any available stylist") +
      " on " + (state.date && state.time ? fmtDate(state.date) + " at " + state.time : "the selected time") +
      "."
    );
    const box = document.getElementById("book-confirm");
    box.setAttribute("tabindex", "-1");
    box.focus();
  });

  renderServices();
  renderStaff();
  renderCal();
  renderSlots();
  updateSummary();
  showStep(1);
})();
