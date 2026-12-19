/* Kavya Rajput - Portfolio script (basic JavaScript) */

// Change this to your real email. The contact form opens your mail app with the message filled in.
var MY_EMAIL = "your-email@example.com";

(function () {
  var root = document.documentElement;

  /* 1. Light / dark theme toggle (remembered in the browser) */
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* 2. Smooth page-leave animation before opening another page */
  var links = document.querySelectorAll('a[href$=".html"]');
  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || link.target === "_blank") return;
      e.preventDefault();
      var url = link.getAttribute("href");
      document.body.classList.add("leaving");
      setTimeout(function () { window.location.href = url; }, 280);
    });
  });
  window.addEventListener("pageshow", function () {
    document.body.classList.remove("leaving");
  });

  /* 3. Typing effect on the home page */
  var typed = document.getElementById("typed");
  if (typed) {
    var roles = ["CSE student", "C++ and Python learner", "Web developer in the making", "Data science beginner"];
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      typed.textContent = roles[0];
    } else {
      var r = 0, c = 0, deleting = false;
      (function tick() {
        var word = roles[r];
        typed.textContent = word.substring(0, c);
        if (!deleting && c < word.length) { c++; setTimeout(tick, 80); }
        else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
        else if (c > 0) { c--; setTimeout(tick, 40); }
        else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
      })();
    }
  }

  /* 4. Fill the skill bars once the page has loaded */
  if (document.querySelector(".bar")) {
    setTimeout(function () { document.body.classList.add("loaded"); }, 350);
  }

  /* 5. Contact form validation */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var message = form.elements["message"].value.trim();
      var ok = true;

      function setError(id, text) {
        document.getElementById(id).textContent = text;
        if (text) ok = false;
      }
      setError("nameError", name.length < 2 ? "Enter your name." : "");
      setError("emailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.");
      setError("messageError", message.length < 10 ? "Write at least 10 characters." : "");

      var note = document.getElementById("formNote");
      if (!ok) { note.textContent = ""; return; }

      var subject = encodeURIComponent("Portfolio message from " + name);
      var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
      note.textContent = "Thanks, " + name + ". Opening your email app to send this.";
      window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;
      form.reset();
    });
  }

  /* 6. Click a certificate to view it larger */
  document.querySelectorAll(".cert-img").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<img src="' + btn.getAttribute("data-full") + '" alt="Certificate">';
      function close() { box.remove(); document.removeEventListener("keydown", onKey); }
      function onKey(e) { if (e.key === "Escape") close(); }
      box.addEventListener("click", close);
      document.addEventListener("keydown", onKey);
      document.body.appendChild(box);
    });
  });

  /* 7. Scroll progress bar */
  var bar = document.querySelector(".progress");
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress);
  updateProgress();

  /* 8. Reveal cards and headings as they scroll into view */
  var items = document.querySelectorAll(".section-head, .card, .project, .cert, .portrait");
  items.forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.setProperty("--d", (i % 4) * 0.12 + "s");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          el.classList.add("in");
          io.unobserve(el);
          // after the reveal finishes, remove the helper classes so hover effects work normally
          el.addEventListener("transitionend", function done(ev) {
            if (ev.propertyName === "opacity") {
              el.classList.remove("reveal", "in");
              el.style.removeProperty("--d");
              el.removeEventListener("transitionend", done);
            }
          });
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* 9. Avatar tilts toward the mouse (home page) */
  var stage = document.querySelector(".stage");
  if (stage) {
    var img = stage.querySelector("img");
    stage.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      img.style.transform = "perspective(700px) rotateY(" + x * 14 + "deg) rotateX(" + -y * 14 + "deg) scale(1.03)";
    });
    stage.addEventListener("mouseleave", function () { img.style.transform = ""; });
  }

  /* 10. Soft glow that follows the mouse */
  var glow = document.querySelector(".cursor-glow");
  if (glow) {
    window.addEventListener("mousemove", function (e) {
      glow.style.opacity = 1;
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    });
  }

  /* 11. Count the skill percentages up from 0 */
  var counters = document.querySelectorAll(".count");
  if (counters.length) {
    setTimeout(function () {
      counters.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-to"), 10), n = 0;
        var timer = setInterval(function () {
          n += 2;
          if (n >= target) { n = target; clearInterval(timer); }
          el.textContent = n;
        }, 22);
      });
    }, 450);
  }
})();
