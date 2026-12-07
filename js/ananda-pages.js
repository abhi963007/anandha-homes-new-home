/* Ananda Homes — inner pages behaviour (nav state, filters, reveal, enquiry form). */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("ap-js");

  /* ---- Pill nav: compact once the page is scrolled ---- */
  var navEl = document.querySelector(".nav");
  var menuBtn = document.querySelector(".nav_menu-button");
  var menuEl = document.getElementById("menu");

  if (navEl) {
    var ticking = false;
    var update = function () {
      navEl.classList.toggle("is-scrolled", window.scrollY > 40);
      ticking = false;
    };
    update();
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ---- Full-screen menu: mirror open state on the nav ---- */
  if (menuBtn && menuEl && navEl) {
    var wasOpen = menuBtn.classList.contains("w--open");
    navEl.classList.toggle("is-menu-open", wasOpen);
    new MutationObserver(function () {
      var isOpen = menuBtn.classList.contains("w--open");
      if (isOpen === wasOpen) return;
      wasOpen = isOpen;
      navEl.classList.toggle("is-menu-open", isOpen);
    }).observe(menuBtn, { attributes: true, attributeFilter: ["class"] });

    menuEl.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (menuBtn.classList.contains("w--open")) menuBtn.click();
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".ap_reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* ---- Projects: filter by group ---- */
  var filters = document.querySelectorAll(".ap_filter");
  if (filters.length) {
    var cards = document.querySelectorAll(".ap_pcard[data-group]");
    var titles = document.querySelectorAll("[data-group-title]");

    var apply = function (group) {
      filters.forEach(function (btn) {
        var on = btn.getAttribute("data-filter") === group;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      cards.forEach(function (card) {
        var show = group === "all" || card.getAttribute("data-group") === group;
        card.hidden = !show;
        if (show) card.classList.add("is-in");
      });
      titles.forEach(function (title) {
        var g = title.getAttribute("data-group-title");
        title.hidden = !(group === "all" || g === group);
      });
      var grids = document.querySelectorAll("[data-group-grid]");
      grids.forEach(function (grid) {
        var g = grid.getAttribute("data-group-grid");
        grid.hidden = !(group === "all" || g === group);
      });
    };

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.getAttribute("data-filter");
        apply(group);
        if (history.replaceState) {
          history.replaceState(null, "", group === "all" ? location.pathname : "#" + group);
        }
      });
    });

    var fromHash = (location.hash || "").replace("#", "");
    apply(fromHash === "ongoing" || fromHash === "completed" ? fromHash : "all");
  }

  /* ---- Contact: preselect project from ?project= and compose the enquiry ---- */
  var form = document.getElementById("enquiryForm");
  if (form) {
    try {
      var wanted = new URLSearchParams(location.search).get("project");
      var select = form.elements["project"];
      if (wanted && select) {
        Array.prototype.forEach.call(select.options, function (opt) {
          if (opt.value.toLowerCase() === wanted.toLowerCase()) select.value = opt.value;
        });
      }
    } catch (e) {}

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var get = function (key) {
        return (data.get(key) || "").toString().trim();
      };
      var lines = [
        "Name: " + get("first") + " " + get("last"),
        "Phone: " + get("code") + " " + get("phone"),
        "Email: " + get("email"),
        "Interested project: " + (get("project") || "-"),
        "BHK type: " + (get("bhk") || "-"),
        "Budget: " + (get("budget") || "-"),
        "",
        get("remarks"),
      ];
      var subject = "Enquiry from anandahomes website" + (get("project") ? " — " + get("project") : "");
      window.location.href =
        "mailto:info@anandahomes.co.in?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));
      var status = document.getElementById("enquiryStatus");
      if (status) status.textContent = "Opening your email app with the enquiry filled in…";
    });
  }
})();
