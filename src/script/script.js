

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

document.querySelectorAll('.dynamic-lines .lines-container').forEach((container) => {
  const track = container.querySelector('.lines-track');
  if (!track) return;

  let pointerId = null;
  let startX = 0;
  let startOffset = 0;
  let moved = false;
  let suppressClick = false;

  container.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startOffset = Number.parseFloat(getComputedStyle(track).getPropertyValue('--manual-drag-offset')) || 0;
    moved = false;
    container.classList.add('is-dragging');
  });

  document.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointerId) return;
    const delta = event.clientX - startX;
    if (!moved && Math.abs(delta) < 4) return;
    moved = true;
    event.preventDefault();
    track.style.setProperty('--manual-drag-offset', `${startOffset + delta}px`);
  }, { passive: false });

  const finishDrag = (event) => {
    if (event.pointerId !== pointerId) return;
    pointerId = null;
    container.classList.remove('is-dragging');
    if (moved) {
      suppressClick = true;
      window.setTimeout(() => { suppressClick = false; }, 0);
    }
  };

  document.addEventListener('pointerup', finishDrag);
  document.addEventListener('pointercancel', finishDrag);
  container.addEventListener('click', (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);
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
  document.documentElement.classList.toggle('dark-theme', isDark);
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
document.documentElement.classList.toggle('dark-theme', isDarkTheme);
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
  const overviewLabels = { normal: 'Normal', warning: 'Com atraso', critical: 'Paralisada' };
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

  document.querySelectorAll('.network-status-card .status-row').forEach((row) => {
    const number = row.dataset.lineNumber ?? row.querySelector('.line-number')?.textContent.trim();
    const status = statuses.get(number);
    const label = overviewLabels[status];
    if (!label) return;

    const statusGroup = row.querySelector('.line-status');
    const text = statusGroup?.querySelector('.status-text');
    const dot = statusGroup?.querySelector('.status-dot');
    if (text) text.textContent = label;
    if (dot) dot.style.backgroundColor = status === 'critical' ? '#dc3545' : status === 'warning' ? '#ffc107' : '#28a745';
    statusGroup?.classList.remove('line-status-normal', 'line-status-warning', 'line-status-critical');
    statusGroup?.classList.add(`line-status-${status}`);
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

if (document.querySelector('.line-card, .line-page-number, .network-status-card')) {
  refreshLineStatuses().catch((error) => console.error(error));
  window.setInterval(() => refreshLineStatuses().catch((error) => console.error(error)), 30000);
}

document.querySelectorAll('[data-footer-email-clear]').forEach((button) => {
  const container = button.closest('.att');
  const input = container.querySelector('input[type="email"]');
  const status = container.querySelector('[data-footer-email-status]');

  button.addEventListener('click', () => {
    input.value = '';
    status.hidden = false;
    status.textContent = 'Campo limpo.';
    input.focus();
  });
});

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

  function clearRouteHighlights() {
    document.querySelectorAll('.network-line-card.is-route-line').forEach((card) => {
      card.classList.remove('is-route-line');
      card.style.removeProperty('--route-line-color');
    });
    document.querySelectorAll('[data-map-station].is-route-station').forEach((button) => {
      button.classList.remove('is-route-station', 'is-route-origin', 'is-route-destination');
      button.removeAttribute('data-route-step');
      button.style.removeProperty('--route-line-color');
    });
  }

  function highlightRoute(route) {
    const linesByNumber = new Map(route.lines.map((line) => [String(line.lineNumber), line]));
    const routeStationKeys = new Set(route.segments.flatMap((segment) =>
      segment.stations.map((station) => `${segment.lineNumber}:${station.id}`)
    ));
    const stepNumbers = new Map(route.stations.map((station, index) => [String(station.id), index + 1]));

    document.querySelectorAll('.network-line-card').forEach((card) => {
      const line = linesByNumber.get(card.dataset.lineNumber);
      if (!line) return;
      card.classList.add('is-route-line');
      if (/^#[\da-f]{6}$/i.test(line.color)) {
        card.style.setProperty('--route-line-color', line.color);
      }
    });

    document.querySelectorAll('[data-map-station]').forEach((button) => {
      const lineNumber = button.closest('.network-line-card')?.dataset.lineNumber;
      const stationId = button.dataset.mapStation;
      if (!routeStationKeys.has(`${lineNumber}:${stationId}`)) return;

      button.classList.add('is-route-station');
      button.dataset.routeStep = String(stepNumbers.get(stationId));
      if (String(route.origin.id) === stationId) button.classList.add('is-route-origin');
      if (String(route.destination.id) === stationId) button.classList.add('is-route-destination');
      const line = linesByNumber.get(lineNumber);
      if (/^#[\da-f]{6}$/i.test(line?.color ?? '')) {
        button.style.setProperty('--route-line-color', line.color);
      }
    });
  }

  function createRouteMap(route) {
    const routeMap = document.createElement('section');
    routeMap.className = 'route-result-map';
    routeMap.setAttribute('aria-label', 'Mapa esquemático do caminho');

    const heading = document.createElement('h4');
    heading.textContent = 'Caminho no mapa';
    const note = document.createElement('p');
    note.className = 'route-map-note';
    note.textContent = 'Diagrama esquemático da rede ilustrativa.';
    routeMap.append(heading, note);

    route.segments.forEach((segment, segmentIndex) => {
      const segmentElement = document.createElement('div');
      segmentElement.className = 'route-map-segment';
      if (/^#[\da-f]{6}$/i.test(segment.color)) {
        segmentElement.style.setProperty('--route-line-color', segment.color);
      }

      const lineLabel = document.createElement('span');
      lineLabel.className = 'route-map-line';
      lineLabel.textContent = `Linha ${segment.lineNumber} - ${segment.name}`;

      const stations = document.createElement('ol');
      stations.className = 'route-map-stations';
      segment.stations.forEach((station, stationIndex) => {
        const stop = document.createElement('li');
        stop.className = 'route-map-stop';
        if (segmentIndex === 0 && stationIndex === 0) stop.classList.add('is-origin');
        if (segmentIndex === route.segments.length - 1 && stationIndex === segment.stations.length - 1) {
          stop.classList.add('is-destination');
        }

        const marker = document.createElement('span');
        marker.className = 'route-map-marker';
        marker.setAttribute('aria-hidden', 'true');
        const name = document.createElement('span');
        name.textContent = station.name;
        stop.append(marker, name);
        stations.append(stop);
      });

      segmentElement.append(lineLabel, stations);
      routeMap.append(segmentElement);

      if (segmentIndex < route.segments.length - 1) {
        const transfer = document.createElement('p');
        transfer.className = 'route-map-transfer';
        transfer.textContent = `Transferência em ${segment.stations[segment.stations.length - 1].name}`;
        routeMap.append(transfer);
      }
    });

    return routeMap;
  }

  function applyStation(input, station) {
    clearRouteHighlights();
    result.replaceChildren();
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
      clearRouteHighlights();
      result.replaceChildren();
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
          option.textContent = `${station.name} · ${station.lineLabels.join(' · ')}`;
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
    clearRouteHighlights();
    result.replaceChildren();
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
      clearRouteHighlights();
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
    clearRouteHighlights();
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

      result.append(createRouteMap(route));
      const saveRoute = document.createElement('button');
      saveRoute.type = 'button';
      saveRoute.className = 'save-planned-route';
      const planner = form.closest('[data-route-save-authenticated]');
      if (planner?.dataset.routeSaveAuthenticated !== 'true') {
        saveRoute.textContent = 'Entre para salvar esta rota';
        saveRoute.addEventListener('click', () => {
          window.location.href = `/login?next=${encodeURIComponent(window.location.pathname + window.location.hash)}`;
        });
      } else {
        saveRoute.textContent = 'Salvar rota';
        saveRoute.addEventListener('click', async () => {
          saveRoute.disabled = true;
          try {
            const response = await fetch('/network/saved-routes', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
              body: new URLSearchParams({ originId: origin, destinationId: destination }),
            });
            const saved = await response.json();
            if (!response.ok) throw new Error(saved.error || 'Não foi possível salvar a rota.');
            saveRoute.textContent = 'Rota salva';
          } catch (error) {
            saveRoute.textContent = error.message;
            saveRoute.disabled = false;
          }
        });
      }
      result.append(saveRoute);
      highlightRoute(route);
      document.querySelector('.network-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  document.querySelectorAll('[data-route-suggestion]').forEach((button) => {
    button.addEventListener('click', () => {
      applyStation(inputs[0], {
        id: button.dataset.originId,
        name: button.dataset.originName,
      });
      applyStation(inputs[1], {
        id: button.dataset.destinationId,
        name: button.dataset.destinationName,
      });
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.requestSubmit();
    });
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
