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
})();
