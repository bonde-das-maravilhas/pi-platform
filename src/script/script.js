

const themeButtons = [...document.querySelectorAll('.theme-toggle')];
document.querySelectorAll('.dynamic-lines .lines-track').forEach((track) => {
  if (track.querySelector('.line-cards-group')) return;

  const cards = [...track.querySelectorAll('.line-card')];
  if (!cards.length) return;

  const primaryGroup = document.createElement('div');
  primaryGroup.className = 'line-cards-group';
  const duplicateGroup = document.createElement('div');
  duplicateGroup.className = 'line-cards-group';
  duplicateGroup.setAttribute('aria-hidden', 'true');

  cards.forEach((card) => {
    primaryGroup.append(card);
    const duplicate = card.cloneNode(true);
    duplicate.setAttribute('tabindex', '-1');
    duplicateGroup.append(duplicate);
  });
  track.replaceChildren(primaryGroup, duplicateGroup);
});

document.querySelectorAll('button').forEach((button) => {
  if (button.querySelector('img[src*="lua.svg"]') && !button.classList.contains('theme-toggle')) {
    button.classList.add('theme-toggle');
    themeButtons.push(button);
  }
});

const headerIcons = [...document.querySelectorAll('.itens-interact img, .login-actions img')];
headerIcons.forEach((image) => {
  const lightSource = image.getAttribute('src');
  const iconName = lightSource?.split('/').pop();
  const darkSources = {
    'sino.svg': '/src/assets/images/sino-dark.svg',
    'perfil.svg': '/src/assets/images/perfil-dark.svg',
    'lua.svg': '/src/assets/images/sol-dark.svg',
  };

  if (darkSources[iconName]) {
    image.dataset.lightSource = lightSource;
    image.dataset.darkSource = darkSources[iconName];
  }
});

function applyHeaderIcons(isDark) {
  headerIcons.forEach((image) => {
    if (image.dataset.lightSource && image.dataset.darkSource) {
      image.setAttribute('src', isDark ? image.dataset.darkSource : image.dataset.lightSource);
    }
  });
}

function applyTheme(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  localStorage.setItem('keepimov-theme', isDark ? 'dark' : 'light');
  applyHeaderIcons(isDark);
  themeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro');
    if (!button.querySelector('img')) {
      button.textContent = isDark ? 'Tema claro' : 'Tema escuro';
    }
  });
}

const isDarkTheme = localStorage.getItem('keepimov-theme') === 'dark';
document.body.classList.toggle('dark-theme', isDarkTheme);
applyHeaderIcons(isDarkTheme);
themeButtons.forEach((button) => {
  button.setAttribute('aria-pressed', String(isDarkTheme));
  button.setAttribute('aria-label', isDarkTheme ? 'Alternar para tema claro' : 'Alternar para tema escuro');
  if (!button.querySelector('img')) {
    button.textContent = isDarkTheme ? 'Tema claro' : 'Tema escuro';
  }
  button.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark-theme')));
});

async function refreshLineStatuses() {
  const response = await fetch('/lines/statuses', { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`Line status request failed with status ${response.status}`);
  }

  const lines = await response.json();
  const cardLabels = { normal: 'Normal', warning: 'Com atraso', critical: 'Paralisada' };
  const pageLabels = { normal: 'Operação normal', warning: 'Com atraso', critical: 'Paralisada' };
  const statuses = new Map(lines.map((line) => [String(line.lineNumber), line.status]));

  document.querySelectorAll('.line-card').forEach((card) => {
    const number = card.querySelector('.circulo-numero')?.textContent.trim();
    const status = statuses.get(number);
    const label = cardLabels[status];
    if (!label) {
      return;
    }

    const text = card.querySelector('.status-text');
    const dot = card.querySelector('.status-dot');
    if (text) text.textContent = label;
    if (dot) dot.style.backgroundColor = status === 'critical' ? '#dc3545' : status === 'warning' ? '#ffc107' : '#28a745';
  });

  document.querySelectorAll('.home-status-row').forEach((row) => {
    const status = statuses.get(row.dataset.lineNumber);
    if (!pageLabels[status]) return;
    const text = row.querySelector('.home-status-label');
    const dot = row.querySelector('.status-dot');
    if (text) text.textContent = pageLabels[status];
    if (dot) dot.style.backgroundColor = status === 'critical' ? '#dc3545' : status === 'warning' ? '#ffc107' : '#28a745';
  });

  document.querySelectorAll('[data-official-line-status]').forEach((badge) => {
    const status = statuses.get(badge.dataset.lineNumber);
    if (!pageLabels[status]) return;
    badge.textContent = `Status oficial: ${pageLabels[status]}`;
    badge.classList.remove('post-status-normal', 'post-status-warning', 'post-status-critical');
    badge.classList.add(`post-status-${status}`);
  });

  const pageNumber = document.querySelector('.line-page-number')?.textContent.trim();
  const pageStatus = statuses.get(pageNumber);
  const badge = document.querySelector('.line-status-badge');
  if (badge && pageLabels[pageStatus]) {
    badge.textContent = pageLabels[pageStatus];
    badge.classList.remove('is-normal', 'is-warning', 'is-critical');
    badge.classList.add(`is-${pageStatus}`);
  }
}

if (document.querySelector('.line-card, .line-page-number')) {
  refreshLineStatuses().catch((error) => console.error(error));
  window.setInterval(() => refreshLineStatuses().catch((error) => console.error(error)), 30000);
}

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

document.querySelectorAll('[data-route-planner]').forEach((form) => {
  const inputs = [...form.querySelectorAll('[data-station-input]')];
  const result = document.querySelector('[data-route-result]');
  const submitButton = form.querySelector('[type="submit"]');

  function applyStation(input, station) {
    const wrapper = input.closest('.station-autocomplete');
    const hidden = wrapper.querySelector('input[type="hidden"]');
    const suggestions = wrapper.querySelector('.station-suggestions');
    input.value = station.name;
    hidden.value = station.id;
    suggestions.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  }

  inputs.forEach((input, inputIndex) => {
    const wrapper = input.closest('.station-autocomplete');
    const hidden = wrapper.querySelector('input[type="hidden"]');
    const suggestions = wrapper.querySelector('.station-suggestions');
    suggestions.id = `station-suggestions-${inputIndex}`;
    input.setAttribute('aria-controls', suggestions.id);
    input.setAttribute('aria-expanded', 'false');
    let requestNumber = 0;

    input.addEventListener('input', async () => {
      hidden.value = '';
      const term = input.value.trim();
      const currentRequest = ++requestNumber;
      if (term.length < 2) {
        suggestions.replaceChildren();
        suggestions.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        return;
      }

      suggestions.replaceChildren();
      const status = document.createElement('p');
      status.textContent = 'Buscando estações...';
      suggestions.append(status);
      suggestions.hidden = false;
      input.setAttribute('aria-expanded', 'true');

      try {
        const response = await fetch(`/network/stations?term=${encodeURIComponent(term)}`, {
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`Station search failed with status ${response.status}`);
        }
        const stations = await response.json();
        if (currentRequest !== requestNumber) return;

        suggestions.replaceChildren();
        if (!stations.length) {
          status.textContent = 'Nenhuma estação encontrada.';
          suggestions.append(status);
          return;
        }
        stations.forEach((station) => {
          const option = document.createElement('button');
          option.type = 'button';
          option.className = 'station-suggestion';
          option.setAttribute('role', 'option');
          option.textContent = `${station.name} · Linha${station.lineNumbers.length === 1 ? '' : 's'} ${station.lineNumbers.join(', ')}`;
          option.addEventListener('click', () => applyStation(input, station));
          suggestions.append(option);
        });
      } catch (error) {
        if (currentRequest !== requestNumber) return;
        console.error(error);
        status.textContent = 'Não foi possível buscar estações. Tente novamente.';
        suggestions.replaceChildren(status);
      }
    });

    document.addEventListener('click', (event) => {
      if (!wrapper.contains(event.target)) {
        suggestions.hidden = true;
        input.setAttribute('aria-expanded', 'false');
      }
    });
  });

  form.querySelector('[data-route-swap]')?.addEventListener('click', () => {
    const [first, second] = inputs;
    const firstHidden = first.closest('.station-autocomplete').querySelector('input[type="hidden"]');
    const secondHidden = second.closest('.station-autocomplete').querySelector('input[type="hidden"]');
    [first.value, second.value] = [second.value, first.value];
    [firstHidden.value, secondHidden.value] = [secondHidden.value, firstHidden.value];
  });

  form.querySelectorAll('[data-clear-station]').forEach((button) => {
    button.addEventListener('click', () => {
      const wrapper = button.closest('.station-autocomplete');
      const input = wrapper.querySelector('[data-station-input]');
      const hidden = wrapper.querySelector('input[type="hidden"]');
      const suggestions = wrapper.querySelector('.station-suggestions');
      input.value = '';
      hidden.value = '';
      suggestions.replaceChildren();
      suggestions.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      result.replaceChildren();
      input.focus();
    });
  });

  document.querySelectorAll('[data-map-station]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = inputs.find((input) => !input.closest('.station-autocomplete').querySelector('input[type="hidden"]').value) ?? inputs[0];
      applyStation(target, { id: button.dataset.mapStation, name: button.dataset.stationName });
      target.focus();
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const [origin, destination] = inputs.map((input) => input.closest('.station-autocomplete').querySelector('input[type="hidden"]').value);
    if (!origin || !destination) {
      result.textContent = 'Selecione uma estação válida para origem e destino.';
      return;
    }

    submitButton.disabled = true;
    result.replaceChildren();
    const loading = document.createElement('p');
    loading.textContent = 'Calculando trajeto...';
    result.append(loading);

    try {
      const response = await fetch(`/network/route?${new URLSearchParams({ from: origin, to: destination })}`, {
        headers: { Accept: 'application/json' },
      });
      const route = await response.json();
      if (!response.ok) {
        throw new Error(route.error || `Route request failed with status ${response.status}`);
      }
      result.replaceChildren();

      if (!route.available) {
        const reasonLabels = {
          'station-not-found': 'As estações não fazem parte das conexões cadastradas.',
          'origin-closed': 'Todas as linhas da estação de origem estão paralisadas.',
          'network-disrupted': 'Não há trajeto disponível devido a linhas paralisadas.',
          'no-connection': 'Não existe uma conexão cadastrada entre essas estações.',
        };
        const unavailable = document.createElement('p');
        unavailable.textContent = reasonLabels[route.reason] || 'Não foi possível encontrar uma rota.';
        result.append(unavailable);
        return;
      }

      const summary = document.createElement('p');
      summary.className = 'route-summary';
      summary.textContent = `${route.stops} estação(ões) · ${route.transfers} transferência(s)`;
      result.append(summary);
      const lines = document.createElement('div');
      lines.className = 'route-result-lines';
      route.lines.forEach((line) => {
        const badge = document.createElement('span');
        badge.className = `route-line-badge post-status-${line.status}`;
        badge.textContent = `Linha ${line.lineNumber} - ${line.name}${line.status === 'warning' ? ' (com atraso)' : ''}`;
        if (/^#[\da-f]{6}$/i.test(line.color)) badge.style.borderColor = line.color;
        lines.append(badge);
      });
      result.append(lines);
      const stationList = document.createElement('ol');
      stationList.className = 'route-station-list';
      route.stations.forEach((station) => {
        const item = document.createElement('li');
        item.textContent = station.name;
        stationList.append(item);
      });
      result.append(stationList);
    } catch (error) {
      console.error(error);
      result.replaceChildren();
      const failure = document.createElement('p');
      failure.textContent = 'Não foi possível calcular a rota agora. Tente novamente.';
      result.append(failure);
    } finally {
      submitButton.disabled = false;
    }
  });
});

document.querySelectorAll('[data-char-counter]').forEach((counter) => {
  const textarea = counter.closest('form').querySelector('textarea[name="content"]');
  const update = () => {
    counter.textContent = `${textarea.value.length}/500`;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };
  textarea.addEventListener('input', update);
  update();
});

document.querySelectorAll('.comment-form textarea, .inline-comment-form textarea').forEach((textarea) => {
  const resize = () => {
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };
  textarea.addEventListener('input', resize);
  resize();
});

document.querySelectorAll('[data-reaction-form]').forEach((form) => {
  const buttons = [...form.querySelectorAll('button[name="reaction"]')];
  const message = form.querySelector('[data-reaction-message]');

  form.addEventListener('submit', async (event) => {
    const submitter = event.submitter ?? buttons[0];
    if (!submitter || !buttons.includes(submitter)) return;
    event.preventDefault();

    buttons.forEach((button) => { button.disabled = true; });
    message.hidden = false;
    message.className = 'reaction-message';
    message.textContent = 'Salvando reação...';

    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => {
        if (typeof value === 'string') body.append(key, value);
      });
      body.set('reaction', submitter.value);

      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body,
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || `Reaction request failed with status ${response.status}`);
      }

      form.querySelector('[data-reaction-count="like"]').textContent = String(result.likes);
      form.querySelector('[data-reaction-count="dislike"]').textContent = String(result.dislikes);
      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.value === result.userReaction));
      });
      message.classList.add('comment-success');
      message.textContent = 'Reação salva.';
    } catch (error) {
      console.error(error);
      message.classList.add('comment-error');
      message.textContent = 'Não foi possível salvar sua reação. Tente novamente.';
    } finally {
      buttons.forEach((button) => { button.disabled = false; });
    }
  });
});

document.querySelectorAll('.post-composer-form').forEach((form) => {
  const mediaInputs = [...form.querySelectorAll('.media-picker input[type="file"]')];
  const selectedFiles = form.querySelector('[data-selected-media-list]');

  function renderSelectedFiles() {
    selectedFiles.replaceChildren();
    mediaInputs.forEach((input) => {
      const file = input.files[0];
      if (!file) return;

      const item = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = `${input.name === 'photo' ? 'Foto' : 'Vídeo'}: ${file.name}`;

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'selected-media-remove';
      removeButton.textContent = 'Remover';
      removeButton.setAttribute('aria-label', `Remover ${file.name}`);
      removeButton.addEventListener('click', () => {
        input.value = '';
        renderSelectedFiles();
      });

      item.append(name, removeButton);
      selectedFiles.append(item);
    });
    selectedFiles.hidden = selectedFiles.childElementCount === 0;
  }

  mediaInputs.forEach((input) => input.addEventListener('change', renderSelectedFiles));

  form.addEventListener('submit', (event) => {
    const files = [...form.querySelectorAll('input[type="file"]')].flatMap((input) => [...input.files]);
    const tooLarge = files.some((file) => file.size > 20 * 1024 * 1024);
    let message = form.querySelector('[data-upload-message]');
    if (!message) {
      message = document.createElement('p');
      message.dataset.uploadMessage = '';
      message.className = 'comment-error';
      message.setAttribute('role', 'alert');
      form.append(message);
    }
    if (tooLarge) {
      event.preventDefault();
      message.textContent = 'Cada arquivo deve ter no máximo 20 MB.';
    } else {
      message.remove();
    }
  });
});
