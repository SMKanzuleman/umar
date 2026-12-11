(function () {
  /* ==========================================
     CENTRALIZED PROFILE CONFIG (EDIT ONCE)
  ========================================== */
  var SITE_CONFIG = {
    email: 'umar@example.com', // Replace with your real email address
    github: 'https://github.com/umar', // Replace with your real GitHub URL
    linkedin: 'https://www.linkedin.com/in/umer-%E2%80%8E-0b61b7292/',
    resumeUrl: 'https://drive.google.com/file/d/1nCW730J0juIX9MiNbRnl-KzfY89dXq5N/view?usp=drive_link',
    repos: [
      'https://github.com/umar', // 01 Auth & RBAC repo URL
      'https://github.com/umar', // 02 Inventory & Booking API repo URL
      'https://github.com/umar'  // 03 Full-Stack CRUD repo URL
    ],
    web3formsKey: '1dad9bfb-a81c-4ee4-be6e-0850b4dc519f'
  };

  /* ==========================================
     PARTIAL HTML LOADER (sections/*.html)
  ========================================== */
  function loadSections() {
    var slots = Array.prototype.slice.call(document.querySelectorAll('[data-include]'));
    return Promise.all(
      slots.map(function (slot) {
        var url = slot.getAttribute('data-include');
        return fetch(url)
          .then(function (res) {
            if (!res.ok) throw new Error('Failed to load ' + url);
            return res.text();
          })
          .then(function (html) {
            slot.outerHTML = html;
          });
      })
    );
  }

  function showLocalServerNotice() {
    var main = document.getElementById('main-content');
    if (!main) return;
    main.innerHTML =
      '<div class="page-container" style="padding:120px 24px;text-align:center;">' +
      '<div class="about-card" style="max-width:540px;margin:0 auto;">' +
      '<h1 style="margin:0 0 12px;font-size:1.5rem;font-weight:900;">Open with a Local Server</h1>' +
      '<p style="margin:0;color:var(--ink-body);font-size:0.9375rem;">' +
      'Browsers block loading separate HTML section files over <code>file://</code>. ' +
      'Open this folder with <strong>VS Code Live Server</strong> or run <code>npx serve</code>.' +
      '</p></div></div>';
  }

  function hydrateConfig() {
    document.querySelectorAll('[data-email-link]').forEach(function (el) {
      el.href = 'mailto:' + SITE_CONFIG.email;
    });
    document.querySelectorAll('[data-email-text]').forEach(function (el) {
      el.textContent = SITE_CONFIG.email;
    });
    document.querySelectorAll('[data-email-label]').forEach(function (el) {
      el.textContent = 'Email: ' + SITE_CONFIG.email;
    });
    document.querySelectorAll('[data-copy-email]').forEach(function (el) {
      el.setAttribute('data-copy-email', SITE_CONFIG.email);
      el.setAttribute('aria-label', 'Copy email address ' + SITE_CONFIG.email);
    });
    document.querySelectorAll('[data-github-link]').forEach(function (el) {
      el.href = SITE_CONFIG.github;
    });
    document.querySelectorAll('[data-linkedin-link]').forEach(function (el) {
      el.href = SITE_CONFIG.linkedin;
    });
    document.querySelectorAll('[data-resume-link]').forEach(function (el) {
      el.href = SITE_CONFIG.resumeUrl;
    });
    document.querySelectorAll('[data-repo-index]').forEach(function (el) {
      var idx = Number(el.getAttribute('data-repo-index'));
      el.href = (SITE_CONFIG.repos && SITE_CONFIG.repos[idx]) || SITE_CONFIG.github;
    });
  }

  function initApp() {
    hydrateConfig();

    var docEl = document.documentElement;
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ==========================================
       0. COOKIE HELPERS & LIGHT / DARK THEME TOGGLE
    ========================================== */
    function getCookie(name) {
      var prefix = name + '=';
      var parts = document.cookie ? document.cookie.split('; ') : [];
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].indexOf(prefix) === 0) {
          return decodeURIComponent(parts[i].slice(prefix.length));
        }
      }
      return null;
    }

    function setCookie(name, value, days) {
      var maxAge = days * 24 * 60 * 60;
      document.cookie = name + '=' + encodeURIComponent(value) + '; max-age=' + maxAge + '; path=/; SameSite=Lax';
    }

    function deleteCookie(name) {
      document.cookie = name + '=; max-age=0; path=/; SameSite=Lax';
    }

    var themeToggle = document.getElementById('theme-toggle');
    var themeColorMeta = document.querySelector('meta[name="theme-color"]');

    function getCurrentTheme() {
      return docEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function applyTheme(theme) {
      var isDark = theme === 'dark';
      if (isDark) {
        docEl.setAttribute('data-theme', 'dark');
      } else {
        docEl.removeAttribute('data-theme');
      }
      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#0D0D0D' : '#FAF7F0');
      }
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        themeToggle.setAttribute('title', isDark ? 'Light theme' : 'Dark theme');
      }
      if (getCookie('umar_cookie_consent') === 'accepted') {
        setCookie('umar_theme', theme, 365);
        try {
          window.localStorage.setItem('umar_theme', theme);
        } catch (e) {}
      }
    }

    if (themeToggle) {
      var initialDark = docEl.getAttribute('data-theme') === 'dark';
      themeToggle.setAttribute('aria-pressed', initialDark ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', initialDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeToggle.addEventListener('click', function () {
        var nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
      });
    }

    /* Cookie Consent Banner */
    var cookieBanner = document.getElementById('cookie-banner');
    var cookieAccept = document.getElementById('cookie-accept');
    var cookieDecline = document.getElementById('cookie-decline');

    if (cookieBanner) {
      var hasConsent = getCookie('umar_cookie_consent') === 'accepted';
      var hasDeclined = false;
      try {
        hasDeclined = window.sessionStorage.getItem('umar_cookie_declined') === '1';
      } catch (e) {}

      if (!hasConsent && !hasDeclined) {
        cookieBanner.hidden = false;
      }

      if (cookieAccept) {
        cookieAccept.addEventListener('click', function () {
          var currentTheme = getCurrentTheme();
          setCookie('umar_cookie_consent', 'accepted', 365);
          setCookie('umar_theme', currentTheme, 365);
          try {
            window.localStorage.setItem('umar_theme', currentTheme);
            window.sessionStorage.removeItem('umar_cookie_declined');
          } catch (e) {}
          cookieBanner.hidden = true;
        });
      }

      if (cookieDecline) {
        cookieDecline.addEventListener('click', function () {
          deleteCookie('umar_cookie_consent');
          deleteCookie('umar_theme');
          try {
            window.localStorage.removeItem('umar_theme');
            window.sessionStorage.setItem('umar_cookie_declined', '1');
          } catch (e) {}
          cookieBanner.hidden = true;
        });
      }
    }

    /* ==========================================
       1. SESSION-ONLY PRELOADER
    ========================================== */
    var preloader = document.getElementById('preloader');
    var preloaderFill = document.getElementById('preloader-fill');
    var preloaderPercent = document.getElementById('preloader-percent');
    var preloaderStatus = document.getElementById('preloader-status');

    function finishLoading() {
      docEl.classList.remove('is-loading');
      if (preloader) preloader.classList.add('is-done');
      try {
        window.sessionStorage.setItem('umar_booted', '1');
      } catch (e) {}
      window.setTimeout(function () {
        docEl.classList.add('hero-ready');
      }, 80);
    }

    if (prefersReduced || !preloader || !docEl.classList.contains('is-loading')) {
      docEl.classList.remove('is-loading');
      docEl.classList.add('hero-ready');
    } else {
      var duration = 700;
      var startTime = null;

      function stepLoader(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var raw = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - raw, 3);
        var pct = Math.round(eased * 100);

        preloaderFill.style.width = pct + '%';
        preloaderPercent.textContent = String(pct).padStart(3, '0') + '%';

        if (pct < 45) {
          preloaderStatus.textContent = 'INITIALIZING...';
        } else if (pct < 90) {
          preloaderStatus.textContent = 'LOADING STACK...';
        } else {
          preloaderStatus.textContent = 'READY.';
        }

        if (raw < 1) {
          window.requestAnimationFrame(stepLoader);
        } else {
          window.setTimeout(finishLoading, 120);
        }
      }

      window.requestAnimationFrame(stepLoader);
    }

    /* ==========================================
       2. INNER DOCK SCROLL PROGRESS & ACTIVE NAV
    ========================================== */
    var progressBar = document.getElementById('scroll-progress-bar');
    var navTopBtn = document.getElementById('nav-top-btn');
    var navLinks = document.querySelectorAll('[data-nav-section]');
    var trackedSections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));

    function updateScrollUI() {
      var scrollTop = window.scrollY || docEl.scrollTop;
      if (progressBar) {
        var maxScroll = docEl.scrollHeight - window.innerHeight;
        var progress = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
        progressBar.style.width = (progress * 100).toFixed(2) + '%';
      }
      if (navTopBtn) {
        var showTop = scrollTop > 240;
        navTopBtn.classList.toggle('is-shown', showTop);
        navTopBtn.setAttribute('tabindex', showTop ? '0' : '-1');
      }

      var currentId = '';
      var offset = 160;
      for (var i = 0; i < trackedSections.length; i++) {
        var rect = trackedSections[i].getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = trackedSections[i].id;
        }
      }

      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute('data-nav-section') === currentId;
        link.classList.toggle('is-active', isMatch);
      });
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();

    /* ==========================================
       3. 3D HERO PILL FLIP (PAUSES OFF-SCREEN & HIDDEN TAB)
    ========================================== */
    var stackPill = document.getElementById('hero-stack-pill');
    var heroSection = document.getElementById('hero');
    var stackWords = ['MERN', 'PERN', 'ASP.NET', 'Next.js'];
    var wordIndex = 0;
    var pillHovered = false;
    var heroVisible = true;

    if (stackPill && !prefersReduced) {
      stackPill.addEventListener('mouseenter', function () {
        pillHovered = true;
      });
      stackPill.addEventListener('mouseleave', function () {
        pillHovered = false;
      });

      if (heroSection && 'IntersectionObserver' in window) {
        var heroObserver = new IntersectionObserver(
          function (entries) {
            heroVisible = entries[0] ? entries[0].isIntersecting : true;
          },
          { threshold: 0.1 }
        );
        heroObserver.observe(heroSection);
      }

      window.setInterval(function () {
        if (pillHovered || !heroVisible || document.hidden || docEl.classList.contains('is-loading')) {
          return;
        }

        stackPill.classList.add('is-flip-out');

        window.setTimeout(function () {
          wordIndex = (wordIndex + 1) % stackWords.length;
          stackPill.textContent = stackWords[wordIndex];
          stackPill.classList.remove('is-flip-out');
          stackPill.classList.add('is-flip-prep');

          void stackPill.offsetWidth;
          stackPill.classList.remove('is-flip-prep');
        }, 145);
      }, 3600);
    }

    /* ==========================================
       4. SCROLL-TRIGGERED SECTION REVEALS
    ========================================== */
    var revealTargets = document.querySelectorAll('[data-reveal]');

    if (!prefersReduced && 'IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
      );

      revealTargets.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealTargets.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }

    /* ==========================================
       5. COPY EMAIL WITH FALLBACK
    ========================================== */
    var copyButtons = document.querySelectorAll('[data-copy-email]');
    var announcement = document.getElementById('copy-announcement');

    function copyFallback(text) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      var copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (err) {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    }

    function setCopiedState(button, email) {
      var defaultLabel = button.getAttribute('data-default-label') || 'Copy Email';
      if (button._resetTimer) {
        window.clearTimeout(button._resetTimer);
      }
      button.textContent = 'Copied!';
      button.setAttribute('data-copied', 'true');
      if (announcement) {
        announcement.textContent = email + ' copied to clipboard.';
      }
      button._resetTimer = window.setTimeout(function () {
        button.textContent = defaultLabel;
        button.removeAttribute('data-copied');
      }, 2000);
    }

    copyButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var email = button.getAttribute('data-copy-email');
        if (!email) return;

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(
            function () {
              setCopiedState(button, email);
            },
            function () {
              if (copyFallback(email)) {
                setCopiedState(button, email);
              }
            }
          );
        } else if (copyFallback(email)) {
          setCopiedState(button, email);
        }
      });
    });

    /* ==========================================
       6. LIVE WEB3FORMS CONTACT SUBMISSION
    ========================================== */
    var contactForm = document.getElementById('contact-form');
    var contactSubmit = document.getElementById('contact-submit');
    var contactSuccess = document.getElementById('contact-success');
    var successHeading = document.getElementById('success-heading');
    var successSummary = document.getElementById('success-summary');
    var successReset = document.getElementById('success-reset');
    var bannerError = document.getElementById('form-banner-error');
    var messageInput = document.getElementById('contact-message');
    var messageCounter = document.getElementById('message-counter');

    if (messageInput && messageCounter) {
      messageInput.addEventListener('input', function () {
        messageCounter.textContent = messageInput.value.length + ' / 500';
      });
    }

    if (contactForm) {
      var fields = [
        { input: document.getElementById('contact-name'), wrap: document.getElementById('field-name') },
        { input: document.getElementById('contact-email'), wrap: document.getElementById('field-email') },
        { input: document.getElementById('contact-subject'), wrap: document.getElementById('field-subject') },
        { input: messageInput, wrap: document.getElementById('field-message') }
      ];

      function setInvalid(field, isInvalid) {
        if (!field.wrap || !field.input) return;
        field.wrap.classList.toggle('is-invalid', isInvalid);
        if (isInvalid) {
          field.input.setAttribute('aria-invalid', 'true');
        } else {
          field.input.removeAttribute('aria-invalid');
        }
      }

      fields.forEach(function (field) {
        if (!field.input) return;
        field.input.addEventListener('input', function () {
          setInvalid(field, false);
          if (bannerError) bannerError.classList.remove('is-visible');
        });
      });

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (bannerError) bannerError.classList.remove('is-visible');

        var nameVal = fields[0].input.value.trim();
        var emailVal = fields[1].input.value.trim();
        var subjectVal = fields[2].input.value.trim();
        var messageVal = fields[3].input.value.trim();
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        var badName = !nameVal;
        var badEmail = !emailPattern.test(emailVal);
        var badSubject = !subjectVal;
        var badMessage = messageVal.length < 10;

        setInvalid(fields[0], badName);
        setInvalid(fields[1], badEmail);
        setInvalid(fields[2], badSubject);
        setInvalid(fields[3], badMessage);

        if (badName || badEmail || badSubject || badMessage) {
          var firstBad = contactForm.querySelector('.is-invalid input, .is-invalid textarea');
          if (firstBad) firstBad.focus();
          return;
        }

        var botcheck = contactForm.querySelector('input[name="botcheck"]');
        if (botcheck && botcheck.checked) return;

        contactSubmit.disabled = true;
        contactSubmit.textContent = 'Sending...';

        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: SITE_CONFIG.web3formsKey,
            from_name: 'Umar Portfolio',
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal
          })
        })
          .then(function (res) {
            return res.json().then(function (data) {
              return { ok: res.ok && data.success, data: data };
            });
          })
          .then(function (result) {
            if (!result.ok) {
              throw new Error((result.data && result.data.message) || 'Submission failed');
            }

            if (successSummary) {
              successSummary.textContent =
                'From: ' + nameVal + ' (' + emailVal + ')\n' +
                'Subject: ' + subjectVal + '\n\n' +
                messageVal;
            }

            contactForm.classList.add('is-hidden');
            if (contactSuccess) {
              contactSuccess.classList.add('is-visible');
              if (successHeading) successHeading.focus();
            }
          })
          .catch(function () {
            if (bannerError) {
              bannerError.textContent = '';
              bannerError.appendChild(document.createTextNode('Could not send right now. Please try again or email '));
              var fallbackLink = document.createElement('a');
              fallbackLink.href = 'mailto:' + SITE_CONFIG.email;
              fallbackLink.textContent = SITE_CONFIG.email;
              fallbackLink.style.textDecoration = 'underline';
              bannerError.appendChild(fallbackLink);
              bannerError.appendChild(document.createTextNode(' directly.'));
              bannerError.classList.add('is-visible');
            }
          })
          .finally(function () {
            contactSubmit.disabled = false;
            contactSubmit.innerHTML = 'Send Message &rarr;';
          });
      });

      if (successReset) {
        successReset.addEventListener('click', function () {
          contactForm.reset();
          fields.forEach(function (f) {
            setInvalid(f, false);
          });
          if (messageCounter) messageCounter.textContent = '0 / 500';
          contactForm.classList.remove('is-hidden');
          if (contactSuccess) contactSuccess.classList.remove('is-visible');
          fields[0].input.focus();
        });
      }
    }
  }

  /* Boot: load HTML section partials, then initialize app */
  loadSections()
    .then(initApp)
    .catch(function () {
      document.documentElement.classList.remove('is-loading');
      var pl = document.getElementById('preloader');
      if (pl) pl.classList.add('is-done');
      showLocalServerNotice();
    });
})();
