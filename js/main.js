// Ember & Olive — demo site interactions
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Menu tab switching
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tabs .tab"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
        var panel = document.getElementById("panel-" + t.dataset.tab);
        if (panel) {
          panel.classList.remove("is-active");
          panel.hidden = true;
        }
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      var activePanel = document.getElementById("panel-" + tab.dataset.tab);
      if (activePanel) {
        activePanel.classList.add("is-active");
        activePanel.hidden = false;
      }
    });
  });

  // Reservation form — client-side validation + confirmation message
  var form = document.getElementById("reservation-form");
  var message = document.getElementById("form-message");
  if (form && message) {
    // Don't allow bookings in the past
    var dateInput = document.getElementById("date");
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = document.getElementById("name").value.trim();
      var date = document.getElementById("date").value;
      var time = document.getElementById("time").value;
      var guests = document.getElementById("guests").value;

      if (!name || !date || !time || !guests) {
        message.className = "form-message error";
        message.textContent =
          "Please fill in your name, date, time, and number of guests so we can hold your table.";
        return;
      }

      var niceDate = new Date(date + "T00:00:00").toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      message.className = "form-message success";
      message.textContent =
        "Thank you, " + name.split(" ")[0] + "! Your table for " + guests +
        " on " + niceDate + " at " + time +
        " has been requested. We will confirm shortly — we look forward to welcoming you to Ember & Olive.";
      form.reset();
    });
  }
})();
