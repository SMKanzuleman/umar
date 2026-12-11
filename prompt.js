(function () {
  var docEl = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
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
      var nextTheme = docEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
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

  var renderedEl = document.getElementById('prompt-rendered');
  var copyTextBtn = document.getElementById('copy-prompt-text');
  var copyMdBtn = document.getElementById('copy-prompt-md');
  var announcement = document.getElementById('copy-announcement');
  var rawMarkdown = '';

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
