

document.querySelectorAll('form.search-box, form.login-search').forEach((form, index) => {
  const input = form.querySelector('input[name="term"]');
  if (!input) {
    return;
  }

  const suggestions = document.createElement('div');
  suggestions.className = 'line-suggestions';
  suggestions.id = `line-suggestions-${index}`;
  suggestions.hidden = true;
  suggestions.setAttribute('role', 'listbox');
  suggestions.setAttribute('aria-label', 'Sugestões de linhas');

  const message = document.createElement('p');
  message.className = 'line-suggestions-message';
  message.setAttribute('role', 'status');
  message.setAttribute('aria-live', 'polite');
  suggestions.append(message);
  form.append(suggestions);

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-haspopup', 'listbox');
  input.setAttribute('aria-controls', suggestions.id);
  input.setAttribute('aria-expanded', 'false');

  let requestNumber = 0;
  let activeIndex = -1;
  let suggestionLinks = [];

  function closeSuggestions() {
    suggestions.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  }

  function setActive(index) {
    activeIndex = index;
    suggestionLinks.forEach((link, linkIndex) => {
      const active = linkIndex === activeIndex;
      link.classList.toggle('is-active', active);
      link.setAttribute('aria-selected', String(active));
    });

    const activeLink = suggestionLinks[activeIndex];
    if (activeLink) {
      input.setAttribute('aria-activedescendant', activeLink.id);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function renderSuggestions(lines) {
    suggestions.replaceChildren();
    suggestionLinks = [];
    activeIndex = -1;

    if (!lines.length) {
      message.textContent = 'Nenhuma linha encontrada.';
      suggestions.append(message);
      suggestions.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      return;
    }

    message.textContent = '';
    lines.forEach((line) => {
      const link = document.createElement('a');
      link.className = 'line-suggestion';
      link.id = `${suggestions.id}-option-${suggestionLinks.length}`;
      link.href = `/line?number=${encodeURIComponent(line.lineNumber)}`;
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', 'false');

      const badge = document.createElement('span');
      badge.className = 'line-suggestion-number';
      badge.textContent = String(line.lineNumber);
      if (/^#[\da-f]{6}$/i.test(line.color)) {
        badge.style.backgroundColor = line.color;
      }

      const label = document.createElement('span');
      label.className = 'line-suggestion-label';
      label.textContent = `Linha ${line.lineNumber} - ${line.line}`;
      link.append(badge, label);
      suggestions.append(link);
      suggestionLinks.push(link);
    });

    suggestions.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  async function loadSuggestions() {
    const term = input.value.trim();
    const currentRequest = ++requestNumber;
    if (!term) {
      closeSuggestions();
      return;
    }

    suggestions.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    suggestions.replaceChildren(message);
    message.textContent = 'Buscando linhas...';

    try {
      const response = await fetch(`/lines/suggestions?term=${encodeURIComponent(term)}`, {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(`Suggestion request failed with status ${response.status}`);
      }

      const lines = await response.json();
      if (currentRequest === requestNumber) {
        renderSuggestions(Array.isArray(lines) ? lines : []);
      }
    } catch {
      if (currentRequest === requestNumber) {
        suggestionLinks = [];
        suggestions.replaceChildren(message);
        message.textContent = 'Não foi possível carregar as sugestões. Tente novamente.';
        suggestions.hidden = false;
        input.setAttribute('aria-expanded', 'true');
      }
    }
  }

  input.addEventListener('input', loadSuggestions);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' && suggestionLinks.length) {
      event.preventDefault();
      setActive((activeIndex + 1) % suggestionLinks.length);
    } else if (event.key === 'ArrowUp' && suggestionLinks.length) {
      event.preventDefault();
      setActive(activeIndex <= 0 ? suggestionLinks.length - 1 : activeIndex - 1);
    } else if (event.key === 'Enter' && suggestionLinks[activeIndex]) {
      event.preventDefault();
      window.location.assign(suggestionLinks[activeIndex].href);
    } else if (event.key === 'Escape') {
      closeSuggestions();
    }
  });

  suggestions.addEventListener('mousedown', (event) => {
    if (event.target.closest('a')) {
      event.preventDefault();
    }
  });

  document.addEventListener('click', (event) => {
    if (!form.contains(event.target)) {
      closeSuggestions();
    }
  });
});
