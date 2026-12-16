// Sky Eyes landing page: renders raptors and tours, handles sign-up and donation flows.
// Demo only: data stays in the browser (localStorage); nothing is sent to a server.

(() => {
  "use strict";

  // ---------- Data ----------
  const RAPTORS = [
    {
      name: "Osprey",
      latin: "Pandion haliaetus",
      icon: "osprey",
      wingspan: "150–180 cm",
      diet: "Almost entirely live fish",
      look: "Crooked, M-shaped wings",
      photo: { src: "assets/web/osprey.webp", w: 900, h: 600, pos: "50% 40%",
        alt: "Osprey in flight with wings raised and talons extended against a pale blue sky",
        by: "Mathew Schwartz", profile: "https://unsplash.com/@cadop", page: "" },
      fact: "Ospreys can close their nostrils when diving, and a reversible outer toe lets them grip a fish with two toes forward and two back.",
    },
    {
      name: "Peregrine Falcon",
      latin: "Falco peregrinus",
      icon: "peregrine",
      wingspan: "74–120 cm",
      diet: "Birds caught in flight",
      look: "Pointed wings, fast wingbeats",
      photo: { src: "assets/web/peregrine.webp", w: 690, h: 900, pos: "50% 52%",
        alt: "Peregrine falcon seen from below, gliding on pointed, barred wings across a clear blue sky",
        by: "Bob Brewer", profile: "https://unsplash.com/@brewbottle", page: "" },
      fact: "In a hunting dive, or stoop, a peregrine can pass 300 km/h (about 186 mph), faster than any other animal.",
    },
    {
      name: "Bald Eagle",
      latin: "Haliaeetus leucocephalus",
      icon: "eagle",
      wingspan: "180–230 cm",
      diet: "Fish, waterfowl, carrion",
      look: "Flat, plank-like wings",
      photo: { src: "assets/web/bald-eagle.webp", w: 900, h: 600, pos: "50% 45%",
        alt: "Bald eagle in flight carrying a fish in its talons against a bright blue sky",
        by: "Mathew Schwartz", profile: "https://unsplash.com/@cadop", page: "" },
      fact: "Bald eagle nests are reused and added to every year. The biggest on record weighed about two tonnes.",
    },
    {
      name: "Common Kestrel",
      latin: "Falco tinnunculus",
      icon: "kestrel",
      wingspan: "65–82 cm",
      diet: "Voles, mice, large insects",
      look: "Hovers in place, long tail",
      photo: { src: "assets/web/kestrel.webp", w: 900, h: 600, pos: "50% 45%",
        alt: "Male common kestrel banking low over green grass, showing rusty spotted back and grey tail",
        by: "Phil Robson", profile: "https://unsplash.com/@philrobson100",
        page: "https://unsplash.com/photos/a-bird-flying-over-a-lush-green-field-__yV4JnyK5E" },
      fact: "Kestrels can see ultraviolet light, which may help them follow the urine trails that voles leave behind.",
    },
  ];

  // Tour categories: keys match the filter buttons and the .cat-* color classes in styles.css.
  const CATEGORIES = {
    osprey: "Osprey",
    peregrine: "Peregrine",
    migration: "Migration",
    family: "Family-friendly",
  };

  const TOURS = [
    { id: "t7", date: "2026-12-27", title: "Year-End Raptor Count", place: "Riverside Fields", time: "8:00 AM–12:00 PM", level: "Easy", price: 15, capacity: 12, booked: 3, tags: ["family"], blurb: "Tally wintering hawks, eagles and falcons for our annual community-science count. A great first outing for new birders." },
    { id: "t1", date: "2027-01-16", title: "Winter Eagles on the River", place: "Millbrook Reservoir", time: "8:00–11:00 AM", level: "Easy", price: 35, capacity: 12, booked: 7, tags: ["family"], blurb: "Eagles gather on open water in winter. We scope roost trees and watch them fish along the ice edge." },
    { id: "t8", date: "2027-01-30", title: "Peregrines of the Ironworks Bridge", place: "Ironworks Bridge", time: "10:00 AM–12:00 PM", level: "Easy", price: 25, capacity: 12, booked: 6, tags: ["peregrine"], blurb: "Spot the bridge's resident falcons hunting pigeons over the river, with a short talk on how peregrines adapted to city life." },
    { id: "t2", date: "2027-02-20", title: "Downtown Peregrine Courtship", place: "Harbor District rooftops", time: "9:30 AM–12:00 PM", level: "Easy", price: 30, capacity: 12, booked: 10, tags: ["peregrine"], blurb: "Watch the resident pair's aerial displays and food passes from a partner rooftop, with nest-cam commentary." },
    { id: "t9", date: "2027-03-13", title: "Early Spring Hawk Flight", place: "Bald Knob Overlook", time: "9:00 AM–2:00 PM", level: "Moderate", price: 40, capacity: 12, booked: 3, tags: ["migration"], blurb: "Catch the first northbound hawks of the year, including early ospreys, riding south winds along the ridge." },
    { id: "t3", date: "2027-03-27", title: "Osprey Homecoming Paddle", place: "Cedar Marsh Estuary", time: "7:00–10:30 AM", level: "Moderate", price: 55, capacity: 10, booked: 4, tags: ["osprey"], blurb: "Paddle quiet channels by kayak as ospreys return from South America to reclaim their nest platforms." },
    { id: "t10", date: "2027-04-10", title: "Platform Check by Pontoon", place: "Cedar Marsh Estuary", time: "8:00–11:00 AM", level: "Easy", price: 45, capacity: 10, booked: 7, tags: ["osprey", "family"], blurb: "Ride our pontoon boat past a dozen nest platforms while volunteers record which pairs have returned." },
    { id: "t4", date: "2027-04-17", title: "Family Nest Platform Day", place: "Cedar Marsh Visitor Center", time: "10:00 AM–1:00 PM", level: "Easy", price: 20, capacity: 12, booked: 2, tags: ["osprey", "family"], blurb: "Kids help paint and raise a new osprey platform, then use spotting scopes to watch occupied nests nearby." },
    { id: "t11", date: "2027-04-24", title: "Spring Migration Ridge Watch", place: "Bald Knob Overlook", time: "9:00 AM–3:00 PM", level: "Strenuous", price: 45, capacity: 12, booked: 4, tags: ["migration"], blurb: "Peak spring flight: broad-winged hawks, ospreys and falcons stream north past the overlook on warm afternoon thermals." },
    { id: "t12", date: "2027-05-15", title: "Nest-Cam Evening at the Field Station", place: "Sky Eyes Field Station", time: "6:00–8:00 PM", level: "Easy", price: 20, capacity: 12, booked: 5, tags: ["osprey", "family"], blurb: "Watch live osprey nest cams on the big screen while our biologists explain incubation, then step outside for a dusk platform visit." },
    { id: "t5", date: "2027-06-05", title: "Peregrine Banding Morning", place: "Quarry Cliffs Preserve", time: "6:30–10:00 AM", level: "Moderate", price: 60, capacity: 8, booked: 8, tags: ["peregrine"], blurb: "Watch licensed biologists band cliff-nesting chicks, then hike the rim trail to the overlook." },
    { id: "t13", date: "2027-06-19", title: "Fledgling Flight School", place: "Harbor District rooftops", time: "7:00–10:00 AM", level: "Easy", price: 30, capacity: 12, booked: 9, tags: ["peregrine", "family"], blurb: "Young peregrines take their first flights in June. Watch them practice chases with their parents above the harbor." },
    { id: "t14", date: "2027-07-17", title: "Osprey Fishing at Dawn", place: "Millbrook Reservoir", time: "6:30–9:30 AM", level: "Moderate", price: 40, capacity: 10, booked: 5, tags: ["osprey"], blurb: "Watch ospreys hover and plunge feet-first for fish in the early light, guided by our field biologist." },
    { id: "t15", date: "2027-08-21", title: "Osprey Send-Off", place: "Cedar Marsh Estuary", time: "7:00–10:00 AM", level: "Easy", price: 35, capacity: 12, booked: 2, tags: ["osprey", "migration"], blurb: "Before they leave for South America, this year's young ospreys practice fishing on their own. Say goodbye until spring." },
    { id: "t6", date: "2027-09-18", title: "Ridge Hawk Migration Count", place: "Bald Knob Overlook", time: "9:00 AM–3:00 PM", level: "Strenuous", price: 45, capacity: 12, booked: 5, tags: ["migration", "osprey", "peregrine"], blurb: "Join our community-science count while thousands of raptors ride the ridge thermals south." },
    { id: "t16", date: "2027-10-02", title: "Coastal Falcon Flight", place: "Dune Point Hawkwatch", time: "8:00 AM–1:00 PM", level: "Moderate", price: 40, capacity: 12, booked: 1, tags: ["migration", "peregrine"], blurb: "Early October brings the coast's best falcon flights. Watch from the dunes as peregrines race south along the beach." },
    { id: "t17", date: "2027-10-16", title: "Family Hawk Watch Picnic", place: "Bald Knob Overlook", time: "11:00 AM–2:00 PM", level: "Easy", price: 20, capacity: 12, booked: 0, tags: ["migration", "family"], blurb: "Bring lunch and binoculars for a relaxed afternoon counting red-tailed and sharp-shinned hawks heading south." },
  ];

  const IMPACT = [
    [1000, "builds and installs a complete osprey nest platform."],
    [250, "funds a full fledgling banding day with our biologists."],
    [100, "pays for a season of nest-cam streaming."],
    [50, "equips a volunteer with a nest-monitoring kit."],
    [1, "helps keep watch on raptors across the region."],
  ];

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const fmtMoney = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const parseDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const STORE_KEY = "skyeyes-bookings";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const loadBookings = () => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  };
  const saveBookings = (b) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(b)); } catch { /* storage unavailable */ } };
  let bookings = loadBookings();
  const seatsLeft = (t) => Math.max(0, t.capacity - t.booked - (bookings[t.id] || 0));

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 4500);
  }

  function setError(form, msg, field) {
    $(".field-error", form).textContent = msg || "";
    $$("[aria-invalid]", form).forEach((i) => i.removeAttribute("aria-invalid"));
    if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
    return !msg;
  }

  // ---------- Nav ----------
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Photo credits (Unsplash License: free to use; credit appreciated) ----------
  // To link "Unsplash" to an exact photo page, paste its URL into that raptor's photo.page above.
  const UTM = "utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText";
  const withUTM = (url) => `${url}${url.includes("?") ? "&" : "?"}${UTM}`;
  function creditHTML(p) {
    const page = p.page || "https://unsplash.com/";
    return `Photo by <a href="${withUTM(p.profile)}" target="_blank" rel="noopener">${p.by}</a> on <a href="${withUTM(page)}" target="_blank" rel="noopener">Unsplash</a>`;
  }
  $("#photo-credits").innerHTML = RAPTORS.map((r) => `<li>${r.name}: ${creditHTML(r.photo)}</li>`).join("");

  // ---------- Raptors ----------
  $("#raptor-grid").innerHTML = RAPTORS.map((r) => `
    <article class="raptor-card">
      <figure class="raptor-photo">
        <img src="${r.photo.src}" width="${r.photo.w}" height="${r.photo.h}" alt="${r.photo.alt}" loading="lazy" decoding="async" style="object-position:${r.photo.pos}" />
        <span class="silhouette" title="${r.name} flight silhouette"><svg viewBox="0 0 200 90" aria-hidden="true"><use href="#${r.icon}" width="200" height="90" /></svg></span>
        <figcaption>${creditHTML(r.photo)}</figcaption>
      </figure>
      <div class="raptor-body">
        <h3>${r.name}</h3>
        <p class="latin">${r.latin}</p>
        <dl>
          <dt>Wingspan</dt><dd>${r.wingspan}</dd>
          <dt>Diet</dt><dd>${r.diet}</dd>
          <dt>Spot it by</dt><dd>${r.look}</dd>
          <dt>Fun fact</dt><dd>${r.fact}</dd>
        </dl>
      </div>
    </article>`).join("");

  // ---------- Tours: calendar + detail panel ----------
  const pad = (n) => String(n).padStart(2, "0");
  const isoOf = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
  const monthIndex = (d) => d.getFullYear() * 12 + d.getMonth();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sortedTours = [...TOURS].sort((a, b) => a.date.localeCompare(b.date));
  const upcomingTours = sortedTours.filter((t) => parseDate(t.date) >= today);

  // Navigation runs from this month to the month of the last scheduled tour.
  const minMonth = monthIndex(today);
  const maxMonth = Math.max(minMonth, ...upcomingTours.map((t) => monthIndex(parseDate(t.date))));

  let currentFilter = "all";
  const firstTour = upcomingTours[0];
  let viewMonth = firstTour ? monthIndex(parseDate(firstTour.date)) : minMonth; // year * 12 + month
  let selectedDate = null;

  const matches = (t) => currentFilter === "all" || t.tags.includes(currentFilter);
  const visibleTours = () => upcomingTours.filter(matches);
  const toursInView = () => visibleTours().filter((t) => monthIndex(parseDate(t.date)) === viewMonth);
  const monthName = (idx, style = "long") =>
    new Date(Math.floor(idx / 12), idx % 12, 1).toLocaleString("en-US", { month: style, year: "numeric" });

  function tourCard(t) {
    const d = parseDate(t.date);
    const left = seatsLeft(t);
    const pct = Math.round(((t.capacity - left) / t.capacity) * 100);
    return `
      <article class="tour">
        <div class="date-badge" aria-hidden="true">
          <span class="m">${d.toLocaleString("en-US", { month: "short" })}</span>
          <span class="d">${d.getDate()}</span>
        </div>
        <div>
          <div class="tags">${t.tags.map((g) => `<span class="tag cat-${g}">${CATEGORIES[g]}</span>`).join("")}</div>
          <h3>${t.title}</h3>
          <div class="tour-meta">
            <span>📅 ${d.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" })}</span>
            <span>🕗 ${t.time}</span><span>📍 ${t.place}</span><span>🥾 ${t.level}</span>
          </div>
          <p>${t.blurb}</p>
          <div class="seats ${left <= 3 ? "low" : ""}">${left ? `${left} of ${t.capacity} spots left` : "Sold out. Join the newsletter to hear about new dates."}</div>
          <div class="seatbar" aria-hidden="true"><i style="width:${pct}%"></i></div>
          <div class="tour-foot">
            <span class="price">${fmtMoney(t.price)}<span class="small muted"> / person</span></span>
            <button class="btn btn-primary" data-open="signup" data-tour="${t.id}" ${left ? "" : "disabled"}>${left ? "Sign Up" : "Sold Out"}</button>
          </div>
        </div>
      </article>`;
  }

  function renderCalendar() {
    const year = Math.floor(viewMonth / 12);
    const month = viewMonth % 12;
    $("#cal-title").textContent = monthName(viewMonth);
    $("#cal-prev").disabled = viewMonth <= minMonth;
    $("#cal-next").disabled = viewMonth >= maxMonth;

    const byDate = {};
    toursInView().forEach((t) => (byDate[t.date] ||= []).push(t));

    const lead = new Date(year, month, 1).getDay(); // Sunday-first weeks
    const days = new Date(year, month + 1, 0).getDate();
    const cells = Array.from({ length: lead }, () => `<td class="cal-empty"></td>`);

    for (let d = 1; d <= days; d++) {
      const iso = isoOf(year, month, d);
      const date = new Date(year, month, d);
      const tours = byDate[iso];
      const isToday = date.getTime() === today.getTime();
      const cls = [isToday && "is-today", date < today && "is-past"].filter(Boolean).join(" ");

      if (!tours) {
        cells.push(`<td class="${cls}"><span class="cal-day"><span class="cal-num">${d}</span></span></td>`);
        continue;
      }
      const cats = [...new Set(tours.flatMap((t) => t.tags))].filter((c) => currentFilter === "all" || c === currentFilter);
      const soldOut = tours.every((t) => !seatsLeft(t));
      const label = `${date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}: ` +
        tours.map((t) => `${t.title} (${t.tags.map((g) => CATEGORIES[g]).join(", ")})${seatsLeft(t) ? "" : ", sold out"}`).join("; ");
      cells.push(`
        <td class="${cls}">
          <button class="cal-day has-tour ${soldOut ? "is-soldout" : ""} ${iso === selectedDate ? "is-selected" : ""}"
            data-date="${iso}" aria-pressed="${iso === selectedDate}" aria-label="${label}">
            <span class="cal-num">${d}</span>
            <span class="cal-dots" aria-hidden="true">${cats.map((c) => `<i class="dot cat-${c}"></i>`).join("")}</span>
            <span class="cal-label" aria-hidden="true">${tours[0].title}${tours.length > 1 ? ` +${tours.length - 1}` : ""}</span>
          </button>
        </td>`);
    }
    while (cells.length % 7) cells.push(`<td class="cal-empty"></td>`);

    let rows = "";
    for (let i = 0; i < cells.length; i += 7) rows += `<tr>${cells.slice(i, i + 7).join("")}</tr>`;
    $("#cal-body").innerHTML = rows;
  }

  function renderDetail() {
    const panel = $("#tour-detail");
    const picked = visibleTours().filter((t) => t.date === selectedDate);
    if (picked.length) {
      panel.innerHTML = picked.map(tourCard).join("");
      return;
    }
    // Nothing on this month for the current filter: offer the nearest matching tour.
    const cat = currentFilter === "all" ? "" : `${CATEGORIES[currentFilter].toLowerCase()} `;
    const next = visibleTours().find((t) => monthIndex(parseDate(t.date)) > viewMonth) ||
      [...visibleTours()].reverse().find((t) => monthIndex(parseDate(t.date)) < viewMonth);
    panel.innerHTML = `
      <div class="detail-empty">
        <svg viewBox="0 0 200 70" aria-hidden="true"><use href="#osprey" /></svg>
        <p>No ${cat}tours in ${monthName(viewMonth)}.</p>
        ${next ? `<button class="btn btn-outline" data-jump="${next.date}">See ${next.title}, ${parseDate(next.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })} →</button>` : ""}
      </div>`;
  }

  // Select the first matching tour in the visible month (or nothing if there is none).
  function selectFirstInView() {
    selectedDate = toursInView()[0]?.date || null;
  }

  function renderTours() {
    renderCalendar();
    renderDetail();
  }

  $("#cal-prev").addEventListener("click", () => { viewMonth = Math.max(minMonth, viewMonth - 1); selectFirstInView(); renderTours(); });
  $("#cal-next").addEventListener("click", () => { viewMonth = Math.min(maxMonth, viewMonth + 1); selectFirstInView(); renderTours(); });

  $("#cal-body").addEventListener("click", (e) => {
    const day = e.target.closest(".has-tour");
    if (!day) return;
    selectedDate = day.dataset.date;
    renderTours();
    $(`.cal-day[data-date="${selectedDate}"]`).focus();
    // On small screens the card sits below the calendar, so bring it into view.
    if (matchMedia("(max-width: 880px)").matches) {
      $("#tour-detail").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    }
  });

  $("#tour-detail").addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump]");
    if (!jump) return;
    selectedDate = jump.dataset.jump;
    viewMonth = monthIndex(parseDate(selectedDate));
    renderTours();
  });

  $(".filters").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    $$(".chip").forEach((c) => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    currentFilter = chip.dataset.filter;
    const stillShown = visibleTours().some((t) => t.date === selectedDate);
    if (!stillShown) selectFirstInView();
    renderTours();
  });

  selectFirstInView();
  renderTours();

  // ---------- Modals ----------
  const signupModal = $("#signup-modal");
  const donateModal = $("#donate-modal");

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (!opener || opener.disabled) return;
    if (opener.dataset.open === "signup") openSignup(opener.dataset.tour);
    if (opener.dataset.open === "donate") openDonate();
  });

  // Close when clicking the backdrop
  [signupModal, donateModal].forEach((m) =>
    m.addEventListener("click", (e) => { if (e.target === m) m.close(); })
  );

  // ---------- Sign-up ----------
  const signupForm = $("#signup-form");
  const tourSelect = $("#su-tour");

  function fillTourOptions(selectedId) {
    tourSelect.innerHTML = TOURS.map((t) => {
      const left = seatsLeft(t);
      const label = `${parseDate(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}: ${t.title}${left ? "" : " (sold out)"}`;
      return `<option value="${t.id}" ${left ? "" : "disabled"} ${t.id === selectedId ? "selected" : ""}>${label}</option>`;
    }).join("");
    if (!selectedId || !seatsLeft(TOURS.find((t) => t.id === selectedId))) {
      const firstOpen = TOURS.find((t) => seatsLeft(t));
      if (firstOpen) tourSelect.value = firstOpen.id;
    }
  }

  function updateSignupSummary() {
    const t = TOURS.find((x) => x.id === tourSelect.value);
    const guests = Math.max(1, parseInt($("#su-guests").value, 10) || 1);
    if (!t) { $("#su-summary").textContent = ""; return; }
    $("#su-guests").max = Math.min(6, seatsLeft(t));
    $("#su-summary").textContent = `${guests} × ${fmtMoney(t.price)} = ${fmtMoney(guests * t.price)}. Pay at check-in. ${seatsLeft(t)} spots left.`;
  }

  function openSignup(tourId) {
    signupForm.reset();
    setError(signupForm, "");
    fillTourOptions(tourId);
    updateSignupSummary();
    signupModal.showModal();
  }

  tourSelect.addEventListener("change", updateSignupSummary);
  $("#su-guests").addEventListener("input", updateSignupSummary);

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = TOURS.find((x) => x.id === tourSelect.value);
    const name = $("#su-name");
    const email = $("#su-email");
    const guestsEl = $("#su-guests");
    const guests = parseInt(guestsEl.value, 10);

    if (!t) return setError(signupForm, "Please choose a tour.", tourSelect);
    if (!name.value.trim()) return setError(signupForm, "Please enter your name.", name);
    if (!isEmail(email.value)) return setError(signupForm, "Please enter a valid email address.", email);
    if (!(guests >= 1 && guests <= Math.min(6, seatsLeft(t))))
      return setError(signupForm, `Please choose between 1 and ${Math.min(6, seatsLeft(t))} guests.`, guestsEl);

    bookings[t.id] = (bookings[t.id] || 0) + guests;
    saveBookings(bookings);
    renderTours();
    signupModal.close();
    toast(`🦅 You're on the list, ${name.value.trim().split(" ")[0]}! ${guests} spot${guests > 1 ? "s" : ""} reserved for "${t.title}".`);
  });

  // ---------- Donate ----------
  const donateForm = $("#donate-form");
  const customInput = $("#dn-custom");

  function donationAmount() {
    const custom = parseFloat(customInput.value);
    if (customInput.value !== "") return custom > 0 ? Math.round(custom) : 0;
    const picked = $('input[name="amount"]:checked', donateForm);
    return picked ? Number(picked.value) : 0;
  }

  function updateDonate() {
    const amt = donationAmount();
    const monthly = $('input[name="freq"]:checked', donateForm).value === "monthly";
    const yearly = monthly ? amt * 12 : amt;
    const tier = IMPACT.find(([min]) => yearly >= min);
    $("#dn-impact").textContent = amt
      ? `${fmtMoney(amt)}${monthly ? "/month (" + fmtMoney(yearly) + " a year)" : ""} ${tier[1]}`
      : "";
    $("#dn-submit").textContent = amt ? `Donate ${fmtMoney(amt)}${monthly ? " monthly" : ""}` : "Donate";
  }

  function openDonate() {
    donateForm.reset();
    setError(donateForm, "");
    updateDonate();
    donateModal.showModal();
  }

  customInput.addEventListener("input", () => {
    if (customInput.value !== "") $$('input[name="amount"]', donateForm).forEach((r) => (r.checked = false));
    updateDonate();
  });
  $$('input[name="amount"]', donateForm).forEach((r) =>
    r.addEventListener("change", () => { customInput.value = ""; updateDonate(); })
  );
  $$('input[name="freq"]', donateForm).forEach((r) => r.addEventListener("change", updateDonate));

  donateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const amt = donationAmount();
    const name = $("#dn-name");
    const email = $("#dn-email");
    if (!amt) return setError(donateForm, "Please choose or enter an amount.", customInput);
    if (!name.value.trim()) return setError(donateForm, "Please enter your name.", name);
    if (!isEmail(email.value)) return setError(donateForm, "Please enter a valid email address.", email);

    const btn = $("#dn-submit");
    btn.disabled = true;
    btn.textContent = "Processing…";
    setTimeout(() => {
      btn.disabled = false;
      donateModal.close();
      toast(`💛 Thank you, ${name.value.trim().split(" ")[0]}! Your ${fmtMoney(amt)} gift keeps raptors in the sky. (Demo: no payment was made.)`);
    }, 900);
  });

  // ---------- Newsletter ----------
  $("#newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = $("#news-email");
    if (!isEmail(email.value)) return setError(form, "Please enter a valid email address.", email);
    setError(form, "");
    form.reset();
    toast("📬 Subscribed! Watch for first-egg alerts this spring.");
  });

  // ---------- Animated counters ----------
  const counters = $$(".count");
  const runCounter = (el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target.toLocaleString() + suffix; return; }
    const start = performance.now();
    const dur = 1600;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  $("#year").textContent = new Date().getFullYear();
})();
