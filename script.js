(function () {
  "use strict";

  var STORAGE_KEY = "gp-workshop-language";
  var registrationEmail = "leon@geekypunks.com";

  var footerLabels = {
    en: "Stay connected:",
    lt: "Likime ryšyje:",
    es: "Mantente en contacto:",
  };

  // Language -> registration city mapping.
  var registerCityByLang = {
    en: "London",
    lt: "Vilnius",
    es: "Valencia",
  };

  var registerCopy = {
    en: {
      eyebrow: "Workshop registration",
      title: "Reserve a spot",
      subtitle: "Confidential registration form.",
      metaPrefix: "City:",
      back: "Back to workshop page",
      formTitle: "Registration form",
      privacyPrefix:
        "Information is confidential. Submitting this form opens your email app and sends your registration to",
      fullName: "Full name",
      age: "Age",
      genderLegend: "Male or female",
      male: "Male",
      female: "Female",
      submit: "Send registration",
      fallback:
        "If your mail app does not open, email leon@geekypunks.com and include your full name, age, and male/female.",
    },
    lt: {
      eyebrow: "Registracija į dirbtuves",
      title: "Rezervuoti vietą",
      subtitle: "Konfidenciali registracijos forma.",
      metaPrefix: "Miestas:",
      back: "Atgal į dirbtuvių puslapį",
      formTitle: "Registracijos forma",
      privacyPrefix:
        "Informacija yra konfidenciali. Pateikus formą bus atidaryta el. pašto programa ir registracija bus išsiųsta į",
      fullName: "Vardas ir pavardė",
      age: "Amžius",
      genderLegend: "Vyras ar moteris",
      male: "Vyras",
      female: "Moteris",
      submit: "Siųsti registraciją",
      fallback:
        "Jei el. pašto programa neatsidaro, parašykite leon@geekypunks.com ir nurodykite vardą, amžių ir vyras/moteris.",
    },
    es: {
      eyebrow: "Inscripción al taller",
      title: "Reservar plaza",
      subtitle: "Formulario de inscripción confidencial.",
      metaPrefix: "Ciudad:",
      back: "Volver a la página del taller",
      formTitle: "Formulario de inscripción",
      privacyPrefix:
        "La información es confidencial. Al enviar el formulario se abrirá tu correo y se enviará la inscripción a",
      fullName: "Nombre completo",
      age: "Edad",
      genderLegend: "Hombre o mujer",
      male: "Hombre",
      female: "Mujer",
      submit: "Enviar inscripción",
      fallback:
        "Si tu correo no se abre, escribe a leon@geekypunks.com e incluye nombre completo, edad y hombre/mujer.",
    },
  };

  function isSupportedLang(lang) {
    return lang === "en" || lang === "lt" || lang === "es";
  }

  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var lang = params.get("lang");
      return isSupportedLang(lang) ? lang : null;
    } catch (error) {
      return null;
    }
  }

  function setUrlLang(lang) {
    if (!window.history || typeof window.history.replaceState !== "function") {
      return;
    }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (error) {
      /* Ignore URL update issues. */
    }
  }

  function getStoredLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return isSupportedLang(stored) ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Ignore storage restrictions. */
    }
  }

  function getActiveLang() {
    return getUrlLang() || getStoredLang() || "en";
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) {
      el.textContent = value;
    }
  }

  function setRegisterCopyForLang(lang) {
    var registerRoot = document.querySelector('[data-page="register"]');
    if (!registerRoot) {
      return;
    }

    var city = registerCityByLang[lang] || registerCityByLang.en;
    var copy = registerCopy[lang] || registerCopy.en;

    setText("reg-eyebrow", copy.eyebrow);
    setText("reg-title", copy.title);
    setText("reg-subtitle", copy.subtitle);
    setText("reg-meta", copy.metaPrefix + " " + city);

    var backLink = document.getElementById("reg-back");
    if (backLink) {
      backLink.textContent = copy.back;
      backLink.setAttribute("href", "index.html?lang=" + lang);
    }

    setText("reg-form-title", copy.formTitle);
    setText("label-full-name", copy.fullName);
    setText("label-age", copy.age);
    setText("label-gender", copy.genderLegend);
    setText("gender-male", copy.male);
    setText("gender-female", copy.female);
    setText("reg-submit", copy.submit);

    var privacy = document.getElementById("reg-privacy");
    if (privacy) {
      privacy.innerHTML =
        copy.privacyPrefix +
        " " +
        '<a href="mailto:' +
        registrationEmail +
        '">' +
        registrationEmail +
        "</a>.";
    }

    setText("reg-fallback", copy.fallback);
  }

  function setLanguage(lang) {
    var next = isSupportedLang(lang) ? lang : "en";

    var panels = document.querySelectorAll(".lang-panel");
    for (var i = 0; i < panels.length; i += 1) {
      var panel = panels[i];
      panel.hidden = panel.getAttribute("data-lang") !== next;
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < buttons.length; j += 1) {
      var button = buttons[j];
      var isActive = button.getAttribute("data-lang") === next;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    }

    document.documentElement.lang = next;

    var footerLabel = document.querySelector(".footer-label");
    if (footerLabel && footerLabels[next]) {
      footerLabel.textContent = footerLabels[next];
    }

    setRegisterCopyForLang(next);
    setStoredLang(next);
    setUrlLang(next);
  }

  function setupLanguageButtons() {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i += 1) {
      (function (button) {
        button.addEventListener("click", function () {
          setLanguage(button.getAttribute("data-lang"));
        });
      })(buttons[i]);
    }
  }

  function setupRegistrationForm() {
    var form = document.getElementById("registration-form");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var lang = getActiveLang();
      var city = registerCityByLang[lang] || registerCityByLang.en;

      var fullNameEl = document.getElementById("full-name");
      var ageEl = document.getElementById("age");
      var genderEl = form.querySelector('input[name="gender"]:checked');

      var fullName = (fullNameEl && fullNameEl.value ? fullNameEl.value : "").trim();
      var age = (ageEl && ageEl.value ? ageEl.value : "").trim();
      var gender = genderEl ? genderEl.value : "";

      if (!fullName || !age || !gender) {
        if (typeof form.reportValidity === "function") {
          form.reportValidity();
        }
        return;
      }

      var subject = "Workshop registration - " + city;
      var body = [
        "Confidential workshop registration",
        "",
        "City: " + city,
        "Language: " + lang.toUpperCase(),
        "",
        "Full name: " + fullName,
        "Age: " + age,
        "Male/Female: " + gender,
      ].join("\n");

      var mailto =
        "mailto:" +
        encodeURIComponent(registrationEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = mailto;
    });
  }

  setupLanguageButtons();
  setupRegistrationForm();
  setLanguage(getActiveLang());
})();

