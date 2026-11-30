(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  window.requestAnimationFrame(function () {
    document.body.classList.add("is-loaded");
  });

  /* Floating glow squares in the hero */
  var squares = document.getElementById("hero-squares");
  if (squares && !reduceMotion) {
    var colors = [
      "rgba(0, 121, 203, 0.45)",
      "rgba(34, 211, 238, 0.35)",
      "rgba(139, 92, 246, 0.35)",
      "rgba(255, 255, 255, 0.14)"
    ];
    var count = window.innerWidth < 700 ? 10 : 20;
    for (var i = 0; i < count; i++) {
      var sq = document.createElement("span");
      var size = 10 + Math.round(Math.random() * 22);
      sq.style.left = (Math.random() * 100).toFixed(2) + "%";
      sq.style.top = (Math.random() * 100).toFixed(2) + "%";
      sq.style.setProperty("--s", size + "px");
      sq.style.setProperty("--c", colors[i % colors.length]);
      sq.style.setProperty("--t", (6 + Math.random() * 6).toFixed(2) + "s");
      sq.style.setProperty("--delay", (-Math.random() * 10).toFixed(2) + "s");
      sq.style.setProperty("--o", (0.35 + Math.random() * 0.45).toFixed(2));
      squares.appendChild(sq);
    }
  }

  /* Header state, back-to-top, timeline progress, active nav */
  var header = document.getElementById("site-header");
  var toTop = document.getElementById("to-top");
  var timeline = document.getElementById("timeline");
  var tlFill = document.getElementById("tl-fill");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var navSections = navLinks.map(function (link) {
    var id = link.getAttribute("data-nav");
    return { link: link, el: id === "top" ? document.body : document.getElementById(id) };
  }).filter(function (item) {
    return item.el;
  });

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (toTop) {
      toTop.classList.toggle("is-shown", y > 700);
    }

    if (timeline && tlFill) {
      var rect = timeline.getBoundingClientRect();
      var anchor = window.innerHeight * 0.6;
      var progress = (anchor - rect.top) / rect.height;
      progress = Math.max(0, Math.min(1, progress));
      tlFill.style.setProperty("--p", progress.toFixed(4));
    }

    var marker = window.innerHeight * 0.35;
    var current = navSections[0];
    navSections.forEach(function (item) {
      if (item.el !== document.body && item.el.getBoundingClientRect().top <= marker) {
        current = item;
      }
    });
    navSections.forEach(function (item) {
      item.link.classList.toggle("is-active", item === current);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) {
      return;
    }
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* Subtle education-card emphasis as each item enters the reading area. */
  var educationCards = Array.prototype.slice.call(document.querySelectorAll("#education .degree-card"));
  if ("IntersectionObserver" in window && educationCards.length) {
    var educationObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          educationCards.forEach(function (card) { card.classList.toggle("is-current", card === entry.target); });
        }
      });
    }, { rootMargin: "-25% 0px -45% 0px", threshold: 0.1 });
    educationCards.forEach(function (card) { educationObserver.observe(card); });
  }

  /* Scroll reveal and count-up */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target) || reduceMotion) {
      return;
    }
    var start = null;
    var duration = 1600;
    function step(ts) {
      if (start === null) {
        start = ts;
      }
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
      if (t < 1) {
        window.requestAnimationFrame(step);
      }
    }
    el.textContent = "0";
    window.requestAnimationFrame(step);
  }

  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        Array.prototype.forEach.call(entry.target.querySelectorAll("[data-count]"), countUp);
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Contact form: send in the background without opening an email app.
     Configure data-recipient-email on #contact-form with the owner's inbox.
     FormSubmit will ask the owner to verify that address on first use. */
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    var contactStatus = document.getElementById("contact-status");
    var contactSubmit = document.getElementById("contact-submit");
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var recipient = (contactForm.getAttribute("data-recipient-email") || "").trim();
      if (!recipient || recipient === "YOUR_EMAIL@example.com") {
        if (contactStatus) {
          contactStatus.textContent = "The contact form is ready. The site owner needs to add a destination email address before messages can be delivered.";
        }
        return;
      }

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.setAttribute("aria-busy", "true");
      }
      if (contactStatus) {
        contactStatus.textContent = "Sending your message...";
      }

      var payload = new FormData(contactForm);
      payload.delete("_honey");
      payload.set("_subject", "Portfolio contact: " + (payload.get("subject") || "New message"));
      payload.set("_template", "table");

      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(recipient), {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: payload
      })
        .then(function (response) {
          if (!response.ok) { throw new Error("Message service returned an error."); }
          return response.json();
        })
        .then(function (result) {
          if (result.success === "true" || result.success === true) {
            contactForm.reset();
            contactStatus.textContent = "Thanks! Your message has been sent successfully.";
          } else {
            throw new Error(result.message || "The message could not be sent.");
          }
        })
        .catch(function () {
          contactStatus.textContent = "Sorry, your message could not be sent right now. Please try again later or use the contact details beside this form.";
        })
        .finally(function () {
          if (contactSubmit) {
            contactSubmit.disabled = false;
            contactSubmit.removeAttribute("aria-busy");
          }
        });
    });
  }

  /* Cursor spotlight on cards */
  if (finePointer) {
    Array.prototype.forEach.call(document.querySelectorAll(".spot"), function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* 3D tilt on the hero card stack */
  var stack = document.getElementById("stack");
  if (stack && finePointer && !reduceMotion) {
    var visual = stack.parentElement;
    visual.addEventListener("pointermove", function (e) {
      var r = visual.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      stack.style.setProperty("--ry", (px * 14).toFixed(2) + "deg");
      stack.style.setProperty("--rx", (-py * 12).toFixed(2) + "deg");
    });
    visual.addEventListener("pointerleave", function () {
      stack.style.setProperty("--ry", "0deg");
      stack.style.setProperty("--rx", "0deg");
    });
  }

  /* Mobile menu */
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("mobile-menu");
  var closeTimer = null;

  function openMenu() {
    if (!menu || !menuBtn) {
      return;
    }
    window.clearTimeout(closeTimer);
    menu.hidden = false;
    document.body.classList.add("menu-open");
    menuBtn.setAttribute("aria-expanded", "true");
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        menu.classList.add("is-open");
        var first = menu.querySelector(".menu-close");
        if (first) {
          first.focus();
        }
      });
    });
  }

  function closeMenu(returnFocus) {
    if (!menu || !menuBtn || menu.hidden) {
      return;
    }
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
    closeTimer = window.setTimeout(function () {
      menu.hidden = true;
    }, 450);
    if (returnFocus) {
      menuBtn.focus();
    }
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", openMenu);
    Array.prototype.forEach.call(menu.querySelectorAll("[data-close]"), function (el) {
      el.addEventListener("click", function () {
        closeMenu(el.classList.contains("menu-close"));
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMenu(true);
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080) {
        closeMenu(false);
      }
    });
  }
})();
