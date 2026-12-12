(function () {
  var docEl = document.documentElement;
  var PALETTE_BG = {
    classic: { light: '#FAF7F0', dark: '#0D0D0D' },
    blueprint: { light: '#F2F6FA', dark: '#070F1C' },
    concrete: { light: '#EFEFEF', dark: '#111111' },
    marine: { light: '#F2F6F8', dark: '#08141A' },
    'cobalt-acid': { light: '#F5F7FA', dark: '#081026' }
  };

  var themeToggle = document.getElementById('theme-toggle');
  var paletteDropdown = document.getElementById('palette-dropdown');
  var paletteToggle = document.getElementById('palette-toggle');
  var paletteMenu = document.getElementById('palette-menu');
  var paletteOptions = document.querySelectorAll('[data-palette-value]');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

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

  function getCurrentMode() {
    return docEl.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
  }

  function getCurrentPalette() {
    var p = docEl.getAttribute('data-palette');
    return PALETTE_BG[p] ? p : 'classic';
  }

  function updateThemeMeta() {
    if (!themeColorMeta) return;
    themeColorMeta.setAttribute('content', PALETTE_BG[getCurrentPalette()][getCurrentMode()]);
  }

  function syncPaletteMenuUI(activePalette) {
    paletteOptions.forEach(function (opt) {
      var isMatch = opt.getAttribute('data-palette-value') === activePalette;
      opt.classList.toggle('is-active', isMatch);
      opt.setAttribute('aria-checked', isMatch ? 'true' : 'false');
    });
  }

  function applyMode(mode) {
    var isDark = mode === 'dark';
    if (isDark) {
      docEl.setAttribute('data-mode', 'dark');
    } else {
      docEl.removeAttribute('data-mode');
    }
    updateThemeMeta();
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', isDark ? 'Light mode' : 'Dark mode');
    }
    if (getCookie('umar_cookie_consent') === 'accepted') {
      setCookie('umar_theme', mode, 365);
      try {
        window.localStorage.setItem('umar_theme', mode);
      } catch (e) {}
    }
  }

  function applyPalette(palette) {
    var next = PALETTE_BG[palette] ? palette : 'classic';
    if (next === 'classic') {
      docEl.removeAttribute('data-palette');
    } else {
      docEl.setAttribute('data-palette', next);
    }
    updateThemeMeta();
    syncPaletteMenuUI(next);
    if (getCookie('umar_cookie_consent') === 'accepted') {
      setCookie('umar_palette', next, 365);
      try {
        window.localStorage.setItem('umar_palette', next);
      } catch (e) {}
    }
  }

  if (themeToggle) {
    var initialDark = getCurrentMode() === 'dark';
    themeToggle.setAttribute('aria-pressed', initialDark ? 'true' : 'false');
    themeToggle.setAttribute('aria-label', initialDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.addEventListener('click', function () {
      applyMode(getCurrentMode() === 'dark' ? 'light' : 'dark');
    });
  }

  function setPaletteMenuOpen(isOpen) {
    if (!paletteMenu || !paletteToggle) return;
    paletteMenu.hidden = !isOpen;
    paletteToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  syncPaletteMenuUI(getCurrentPalette());

  if (paletteToggle && paletteMenu) {
    paletteToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setPaletteMenuOpen(paletteMenu.hidden);
    });

    paletteOptions.forEach(function (opt) {
      opt.addEventListener('click', function () {
        applyPalette(opt.getAttribute('data-palette-value'));
        setPaletteMenuOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (paletteDropdown && !paletteDropdown.contains(e.target)) {
        setPaletteMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !paletteMenu.hidden) {
        setPaletteMenuOpen(false);
        paletteToggle.focus();
      }
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInline(text) {
    var escaped = escapeHtml(text);
    escaped = escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
    escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    escaped = escaped.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return escaped;
  }

  function renderMarkdown(md) {
    var lines = md.replace(/\r\n/g, '\n').split('\n');
    var html = [];
    var inCode = false;
    var codeLines = [];
    var listType = null;

    function closeList() {
      if (listType) {
        html.push('</' + listType + '>');
        listType = null;
      }
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];

      if (/^```/.test(line.trim())) {
        closeList();
        if (!inCode) {
          inCode = true;
          codeLines = [];
        } else {
          html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
          inCode = false;
        }
        continue;
      }

      if (inCode) {
        codeLines.push(line);
        continue;
      }

      var trimmed = line.trim();
      if (!trimmed) {
        closeList();
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        closeList();
        html.push('<hr />');
        continue;
      }

      var hMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
      if (hMatch) {
        closeList();
        var level = hMatch[1].length;
        html.push('<h' + level + '>' + formatInline(hMatch[2]) + '</h' + level + '>');
        continue;
      }

      var ulMatch = line.match(/^\s*[-*]\s+(.+)$/);
      if (ulMatch) {
        if (listType !== 'ul') {
          closeList();
          listType = 'ul';
          html.push('<ul>');
        }
        html.push('<li>' + formatInline(ulMatch[1]) + '</li>');
        continue;
      }

      var olMatch = line.match(/^\s*\d+\.\s+(.+)$/);
      if (olMatch) {
        if (listType !== 'ol') {
          closeList();
          listType = 'ol';
          html.push('<ol>');
        }
        html.push('<li>' + formatInline(olMatch[1]) + '</li>');
        continue;
      }

      closeList();
      html.push('<p>' + formatInline(trimmed) + '</p>');
    }

    closeList();
    if (inCode && codeLines.length) {
      html.push('<pre><code>' + escapeHtml(codeLines.join('\n')) + '</code></pre>');
    }
    return html.join('\n');
  }

  var promptCard = document.getElementById('prompt-card');
  var promptLock = document.getElementById('prompt-lock');
  var lockForm = document.getElementById('prompt-lock-form');
  var lockField = document.getElementById('prompt-lock-field');
  var lockInput = document.getElementById('prompt-lock-input');
  var renderedEl = document.getElementById('prompt-rendered');
  var copyTextBtn = document.getElementById('copy-prompt-text');
  var copyMdBtn = document.getElementById('copy-prompt-md');
  var announcement = document.getElementById('copy-announcement');
  var rawMarkdown = '';

  function loadPromptMarkdown() {
    fetch('prompt.md')
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load prompt.md');
        return res.text();
      })
      .then(function (md) {
        rawMarkdown = md;
        if (renderedEl) {
          renderedEl.innerHTML = renderMarkdown(md);
        }
      })
      .catch(function () {
        if (renderedEl) {
          renderedEl.innerHTML = '<p>Could not load <code>prompt.md</code>. Open this folder with a local server (e.g. VS Code Live Server or <code>npx serve</code>).</p>';
        }
      });
  }

  function unlockPromptPage() {
    if (promptLock) promptLock.hidden = true;
    if (promptCard) promptCard.hidden = false;
    loadPromptMarkdown();
  }

  var isUnlocked = false;
  try {
    isUnlocked = window.sessionStorage.getItem('umar_prompt_unlocked') === '1';
  } catch (e) {}

  if (isUnlocked) {
    unlockPromptPage();
  } else {
    if (promptLock) promptLock.hidden = false;
    if (lockInput) lockInput.focus();
  }

  if (lockInput && lockField) {
    lockInput.addEventListener('input', function () {
      lockField.classList.remove('is-invalid');
    });
  }

  if (lockForm && lockInput) {
    lockForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (lockInput.value.trim() === '711') {
        try {
          window.sessionStorage.setItem('umar_prompt_unlocked', '1');
        } catch (err) {}
        unlockPromptPage();
      } else {
        if (lockField) lockField.classList.add('is-invalid');
        lockInput.focus();
        lockInput.select();
      }
    });
  }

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
    } catch (e) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  function setCopiedState(btn, msg) {
    var labelEl = btn.querySelector('.prompt-copy-label');
    var defaultLabel = btn.getAttribute('data-default-label') || 'Copy';
    if (btn._resetTimer) window.clearTimeout(btn._resetTimer);
    if (labelEl) labelEl.textContent = 'Copied!';
    btn.setAttribute('data-copied', 'true');
    if (announcement) announcement.textContent = msg;
    btn._resetTimer = window.setTimeout(function () {
      if (labelEl) labelEl.textContent = defaultLabel;
      btn.removeAttribute('data-copied');
    }, 2000);
  }

  function copyValue(btn, text, msg) {
    if (!text) return;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          setCopiedState(btn, msg);
        },
        function () {
          if (copyFallback(text)) setCopiedState(btn, msg);
        }
      );
    } else if (copyFallback(text)) {
      setCopiedState(btn, msg);
    }
  }

  if (copyTextBtn) {
    copyTextBtn.addEventListener('click', function () {
      var plain = renderedEl ? renderedEl.innerText.trim() : '';
      copyValue(copyTextBtn, plain, 'Rendered prompt text copied to clipboard.');
    });
  }

  if (copyMdBtn) {
    copyMdBtn.addEventListener('click', function () {
      copyValue(copyMdBtn, rawMarkdown, 'Raw Markdown copied to clipboard.');
    });
  }
})();
