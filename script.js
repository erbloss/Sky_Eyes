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

  const TOURS = [
    { id: "t1", date: "2027-01-16", title: "Winter Eagles on the River", place: "Millbrook Reservoir", time: "8:00–11:00 AM", level: "Easy", price: 35, capacity: 12, booked: 7, tags: ["family"], blurb: "Eagles gather on open water in winter. We scope roost trees and watch them fish along the ice edge." },
    { id: "t2", date: "2027-02-20", title: "Downtown Peregrine Courtship", place: "Harbor District rooftops", time: "9:30 AM–12:00 PM", level: "Easy", price: 30, capacity: 12, booked: 10, tags: ["peregrine"], blurb: "Watch the resident pair's aerial displays and food passes from a partner rooftop, with nest-cam commentary." },
    { id: "t3", date: "2027-03-27", title: "Osprey Homecoming Paddle", place: "Cedar Marsh Estuary", time: "7:00–10:30 AM", level: "Moderate", price: 55, capacity: 10, booked: 4, tags: ["osprey"], blurb: "Paddle quiet channels by kayak as ospreys return from South America to reclaim their nest platforms." },
    { id: "t4", date: "2027-04-17", title: "Family Nest Platform Day", place: "Cedar Marsh Visitor Center", time: "10:00 AM–1:00 PM", level: "Easy", price: 20, capacity: 12, booked: 2, tags: ["osprey", "family"], blurb: "Kids help paint and raise a new osprey platform, then use spotting scopes to watch occupied nests nearby." },
    { id: "t5", date: "2027-06-05", title: "Peregrine Banding Morning", place: "Quarry Cliffs Preserve", time: "6:30–10:00 AM", level: "Moderate", price: 60, capacity: 8, booked: 8, tags: ["peregrine"], blurb: "Watch licensed biologists band cliff-nesting chicks, then hike the rim trail to the overlook." },
    { id: "t6", date: "2027-09-18", title: "Ridge Hawk Migration Count", place: "Bald Knob Overlook", time: "9:00 AM–3:00 PM", level: "Strenuous", price: 45, capacity: 12, booked: 5, tags: ["migration", "osprey", "peregrine"], blurb: "Join our community-science count while thousands of raptors ride the ridge thermals south." },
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

  // ---------- Tours ----------
  let currentFilter = "all";
  function renderTours() {
    const list = TOURS.filter((t) => currentFilter === "all" || t.tags.includes(currentFilter));
    $("#tour-grid").innerHTML = list.length ? list.map((t, i) => {
      const d = parseDate(t.date);
      const left = seatsLeft(t);
      const pct = Math.round(((t.capacity - left) / t.capacity) * 100);
      return `
      <article class="tour" style="animation-delay:${i * 60}ms">
        <div class="date-badge" aria-hidden="true">
          <span class="m">${d.toLocaleString("en-US", { month: "short" })}</span>
          <span class="d">${d.getDate()}</span>
        </div>
        <div>
          <div class="tags">${t.tags.map((g) => `<span class="tag">${g}</span>`).join("")}</div>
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
    }).join("") : `<p class="empty">No tours match that filter yet. Check back soon.</p>`;
  }

  $(".filters").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    $$(".chip").forEach((c) => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    currentFilter = chip.dataset.filter;
    renderTours();
  });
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
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
