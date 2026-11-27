(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  // Footer year
  var year = doc.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Sticky header shadow
  var header = doc.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile navigation
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("site-nav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setNav(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 1200) setNav(false); });

  // Scroll reveal with a light stagger inside grids
  var items = doc.querySelectorAll(".reveal");
  items.forEach(function (el) {
    var siblings = el.parentElement.querySelectorAll(":scope > .reveal");
    var i = Array.prototype.indexOf.call(siblings, el);
    if (siblings.length > 1) el.style.setProperty("--d", (i % 3) * 0.1 + "s");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Products page: category chips + search. Without JS every product stays visible.
  var search = doc.getElementById("product-search");
  if (search) {
    var chips = doc.querySelectorAll(".chip[data-cat]");
    var products = doc.querySelectorAll(".product[data-cat]");
    var groups = doc.querySelectorAll(".cat-group[data-cat]");
    var count = doc.getElementById("result-count");
    var empty = doc.getElementById("no-results");
    var activeCat = "all";

    var applyFilter = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      products.forEach(function (p) {
        var okCat = activeCat === "all" || p.dataset.cat === activeCat;
        var okText = !q || p.dataset.search.indexOf(q) !== -1;
        var show = okCat && okText;
        p.hidden = !show;
        if (show) shown++;
      });
      groups.forEach(function (g) {
        g.hidden = !g.querySelector(".product:not([hidden])");
      });
      count.textContent = "Showing " + shown + " of " + products.length + " add-ons";
      empty.hidden = shown !== 0;
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeCat = chip.dataset.cat;
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        applyFilter();
      });
    });
    search.addEventListener("input", applyFilter);
    applyFilter();

    // Deep link to a product (e.g. products.html#excel-import): make sure it is revealed and in view.
    if (location.hash) {
      var target = doc.getElementById(location.hash.slice(1));
      if (target && target.classList.contains("product")) {
        target.classList.add("in");
        setTimeout(function () { target.scrollIntoView({ block: "center" }); }, 60);
      }
    }
  }

  // Contact page: slide the navy panel between "write to us" and "call or visit us".
  // Below 901px both panes are simply stacked, so nothing is hidden.
  var card = doc.getElementById("split-card");
  if (card) {
    var wide = window.matchMedia("(min-width: 901px)");
    var paneForm = doc.getElementById("pane-form"), paneCall = doc.getElementById("pane-call");
    var setMode = function (mode, focus) {
      card.dataset.mode = mode;
      var covered = wide.matches ? (mode === "message" ? paneCall : paneForm) : null;
      [paneForm, paneCall].forEach(function (p) {
        var hide = p === covered;
        if (hide) { p.setAttribute("inert", ""); p.setAttribute("aria-hidden", "true"); }
        else { p.removeAttribute("inert"); p.removeAttribute("aria-hidden"); }
      });
      if (focus) {
        var t = mode === "call" ? doc.querySelector("#pane-call a") : (doc.getElementById("c-name") || doc.querySelector("#pane-form a"));
        setTimeout(function () { if (t) t.focus({ preventScroll: true }); }, 450);
      }
    };
    doc.getElementById("to-call").addEventListener("click", function () { setMode("call", true); });
    doc.getElementById("to-message").addEventListener("click", function () { setMode("message", true); });
    wide.addEventListener("change", function () { setMode(card.dataset.mode, false); });
    setMode(location.hash === "#call" ? "call" : "message", false);
  }

  // Contact page form.
  // NOTE: this project has no backend or form service, so nothing is sent to a server.
  // On submit we validate the fields and open the visitor's email app with the enquiry
  // prefilled for info@unimisk.com. To receive enquiries directly, replace the mailto
  // handler below with a request to a form endpoint (and update the note on the page).
  var form = doc.getElementById("contact-form");
  if (form) {
    var status = doc.getElementById("form-status");
    var TO = "info@unimisk.com";
    var field = function (id) { return doc.getElementById(id); };
    var setError = function (inputId, errId, bad) {
      var input = field(inputId), err = field(errId);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) { input.setAttribute("aria-describedby", errId); } else { input.removeAttribute("aria-describedby"); }
      err.hidden = !bad;
      return bad;
    };

    // ?topic=Product+name pre-fills the message so "Enquire" links carry context.
    var topic = new URLSearchParams(location.search).get("topic");
    var msg = field("c-message");
    if (topic && !msg.value) msg.value = "I'd like to know more about: " + topic + "\n\n";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = field("c-name").value.trim();
      var email = field("c-email").value.trim();
      var phone = field("c-phone").value.trim();
      var message = msg.value.trim();

      var badName = setError("c-name", "e-name", !name);
      var badEmail = setError("c-email", "e-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
      var badPhone = setError("c-phone", "e-phone", phone !== "" && !/^[+\d][\d\s()-]{6,}$/.test(phone));
      var badMsg = setError("c-message", "e-message", !message);

      if (badName || badEmail || badPhone || badMsg) {
        status.textContent = "Please fix the highlighted fields.";
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }

      var body = [
        "Full name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "-"),
        "Company: " + (field("c-company").value.trim() || "-"),
        "",
        message
      ].join("\n");

      var href = "mailto:" + TO +
        "?subject=" + encodeURIComponent("Enquiry from " + name) +
        "&body=" + encodeURIComponent(body);

      status.textContent = "Opening your email app. Nothing has been sent yet. Please press send there, or call +91 80008 45035.";
      window.location.href = href;
    });
  }
})();
