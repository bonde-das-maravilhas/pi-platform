



function esc(value) {
  return String(value ?? '')
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatNumber(value) {
  return String(value);
}


function formatWhen(value) {
  return value ? String(value).slice(0, 16) : '';
}

function plural(count, singular, pluralForm) {
  return count === 1 ? singular : pluralForm;
}


function flash(code, messages) {
  const text = code ? messages[code] : undefined;

  
  if (typeof text !== 'string') {
    return '';
  }

  return `<p class="flash">${esc(text)}</p>`;
}

const SVG_ATTRS =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const ICONS = {
  dashboard: `<svg ${SVG_ATTRS}><path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
  members: `<svg ${SVG_ATTRS}><circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M17 6h5M17 10h5M17 14h5"/></svg>`,
  reports: `<svg ${SVG_ATTRS}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="6" rx="1.5"/><rect x="18" y="14" width="4" height="6" rx="1.5"/><path d="M20 20c0 1.5-2 2-5 2"/></svg>`,
  comments: `<svg ${SVG_ATTRS}><path d="M21 12a8 8 0 0 1-11.7 7.1L3 21l1.9-5.6A8 8 0 1 1 21 12z"/></svg>`,
  search: `<svg ${SVG_ATTRS}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
  sort: `<svg ${SVG_ATTRS}><path d="M7 4v16M3 16l4 4 4-4"/><path d="M15 6h6l-6 6h6"/></svg>`,
  menu: `<svg ${SVG_ATTRS}><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
};



function adminLayout({ title, active, user, content }) {
  const items = [
    ['dashboard', '/admin/dashboard', 'Dashboard'],
    ['members', '/admin/members', 'Members'],
    ['reports', '/admin/reports', 'Reports'],
    ['comments', '/admin/comments', 'Comments'],
  ];

  const nav = items
    .map(
      ([key, href, label]) =>
        `<a class="nav-link${key === active ? ' active' : ''}" href="${href}">${ICONS[key]}<span>${label}</span></a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)} · KeepiMov Admin</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
    <link rel="stylesheet" href="/src/styles/admin.css">
    <link rel="stylesheet" href="/src/styles/theme.css">
    <script src="/script/script.js" defer></script>
  </head>
  <body class="admin">
    <input type="checkbox" id="menu-toggle" class="menu-toggle">
    <aside class="sidebar">
      <a class="brand" href="/admin/dashboard">
        <img src="/src/assets/images/train.svg" alt="">
        <span>KeepiMov</span>
      </a>
      <nav class="nav">${nav}</nav>
    </aside>
    <div class="admin-main">
      <header class="topbar">
        <label for="menu-toggle" class="menu-button">${ICONS.menu}<span>Menu</span></label>
        <div class="topbar-right">
          <img class="bell" src="/src/assets/images/sino.svg" alt="">
          <a class="home-link" href="/">Voltar ao site</a>
          <button class="theme-toggle" type="button" aria-label="Alternar tema">Tema</button>
          <div class="user-info"><strong>${esc(user.name)}</strong><span>Admin</span></div>
          <span class="avatar">${esc(user.name.charAt(0).toUpperCase())}</span>
          <form method="POST" action="/admin/logout">
            <button class="logout" type="submit">Sair</button>
          </form>
        </div>
      </header>
      <main class="admin-content">${content}</main>
    </div>
  </body>
</html>`;
}



export function adminLoginPage({ next = '/admin/dashboard', error } = {}) {
  const action = `/admin/login?next=${next}`;

  return `<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login · KeepiMov Admin</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
    <link rel="stylesheet" href="/src/styles/admin.css">
    <link rel="stylesheet" href="/src/styles/theme.css">
    <script src="/script/script.js" defer></script>
  </head>
  <body class="login-body">
    <button class="theme-toggle login-theme-toggle" type="button" aria-label="Alternar tema">Tema</button>
    <main class="login">
      <h1>ADMIN DASHBOARD</h1>
      <form class="login-card" method="POST" action="${esc(action)}">
        <h2>LOGIN</h2>
        <input type="email" name="email" placeholder="User (email)" autocomplete="username" required>
        <input type="password" name="password" placeholder="Password" autocomplete="current-password" required>
        <button type="submit">ENTRAR</button>
        ${error ? `<p class="form-error">${esc(error)}</p>` : ''}
      </form>
    </main>
  </body>
</html>`;
}



const LINE_STATUS = {
  normal: { label: 'Normal', className: 'status-normal' },
  warning: { label: 'Com atraso', className: 'status-warning' },
  critical: { label: 'Paralisada', className: 'status-critical' },
};

const DASHBOARD_MESSAGES = {
  'status-updated': 'Status da linha atualizado.',
};

export function dashboardPage({ user, lines, reports, stats, message }) {
  const lineRows = lines
    .map((line) => {
      const status = LINE_STATUS[line.status] ?? LINE_STATUS.normal;
      const lineColor = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';

      return `<li class="line-row">
        <span class="line-badge" style="background:${lineColor};color:#FFFFFF">${line.lineNumber}</span>
        <span class="line-name">Linha ${line.lineNumber} - ${esc(capitalize(line.line))}</span>
        <span class="line-status ${status.className}"><i class="dot"></i>${status.label}</span>
        <form class="line-status-form" method="POST" action="/admin/lines/${line.id}/status">
          <label class="sr-only" for="line-status-${line.id}">Status da linha ${line.lineNumber}</label>
          <select id="line-status-${line.id}" name="status">
            <option value="normal"${line.status === 'normal' ? ' selected' : ''}>Normal</option>
            <option value="warning"${line.status === 'warning' ? ' selected' : ''}>Com atraso</option>
            <option value="critical"${line.status === 'critical' ? ' selected' : ''}>Paralisada</option>
          </select>
          <button class="btn btn-small btn-primary" type="submit">Salvar</button>
        </form>
      </li>`;
    })
    .join('');

  const tickets = reports.length
    ? reports
        .map(
          (report) => `<li class="ticket">
        <div>
          <strong>${esc(report.userName)}</strong>
          <a href="/admin/reports">Click here details</a>
        </div>
        <span class="ticket-dot ticket-${esc(report.status)}" title="${report.status === 'open' ? 'Aberto' : 'Encerrado'}"></span>
      </li>`
        )
        .join('')
    : '<li class="empty">Nenhum ticket.</li>';

  const content = `
    <section class="card lines-card">
      <h2 class="card-label">Lines</h2>
      ${flash(message, DASHBOARD_MESSAGES)}
      <ul class="line-list">${lineRows}</ul>
    </section>

    <div class="dash-row">
      <section class="card stats-card">
        <div class="stat-row"><span>TOTAL<br>MEMBERS</span><strong>${formatNumber(stats.members)}</strong></div>
        <div class="stat-row"><span>TOTAL<br>ALERTS</span><strong>${formatNumber(stats.alerts)}</strong></div>
        <div class="stat-row"><span>TOTAL<br>POSTS</span><strong>${formatNumber(stats.posts)}</strong></div>
      </section>

      <section class="card tickets-card">
        <h2 class="card-label">SUPPORT TICKETS</h2>
        <ul class="ticket-list">${tickets}</ul>
      </section>
    </div>

    <section class="totals-bar">
      <div><span>TOTAL MEMBERS</span><strong>${formatNumber(stats.members)}</strong></div>
      <div><span>Total Reports</span><strong>${formatNumber(stats.reports)}</strong></div>
    </section>`;

  return adminLayout({ title: 'Dashboard', active: 'dashboard', user, content });
}



const MEMBER_MESSAGES = {
  updated: 'Membro atualizado.',
  deleted: 'Membro excluído, junto com todos os dados vinculados a ele.',
};

export function membersPage({ user, members, search, sort, message }) {
  const nextSort = sort === 'asc' ? 'desc' : 'asc';

  const rows = members
    .map((member) => {
      const favorites = member.favorites.length
        ? member.favorites
            .map(
              (favorite) =>
                `<span class="chip"><i class="dot" style="background:${esc(favorite.color)}"></i>${esc(capitalize(favorite.name))}</span>`
            )
            .join('')
        : '<span class="muted">Nenhuma</span>';

      return `<tr>
        <td>${esc(member.name)}${member.role === 'admin' ? ' <span class="badge">admin</span>' : ''}</td>
        <td>${esc(member.email)}</td>
        <td class="mask" title="A senha é guardada com hash e não pode ser exibida">••••••••</td>
        <td><div class="chips">${favorites}</div></td>
        <td class="actions">
          <a class="btn btn-small" href="/admin/members/${member.id}/edit">Editar</a>
          <a class="btn btn-small btn-danger" href="/admin/members/${member.id}/delete">Excluir</a>
        </td>
      </tr>`;
    })
    .join('');

  const content = `
    <section class="card page-card">
      <div class="searchbar">
        <form class="search-form" method="GET" action="/admin/members">
          ${ICONS.search}
          <input type="search" name="search" placeholder="Search ...." value="${esc(search)}">
          <input type="hidden" name="sort" value="${esc(sort)}">
        </form>
        <form class="sort-form" method="GET" action="/admin/members">
          <input type="hidden" name="search" value="${esc(search)}">
          <button class="sort-link" type="submit" name="sort" value="${nextSort}" title="Ordenar por nome (${nextSort === 'asc' ? 'A-Z' : 'Z-A'})">${ICONS.sort}</button>
        </form>
      </div>
      ${flash(message, MEMBER_MESSAGES)}
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>User</th><th>Email</th><th>Password</th><th>Favorites</th><th>Actions</th></tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="5" class="empty">Nenhum membro encontrado.</td></tr>'}</tbody>
        </table>
      </div>
      <p class="muted footer-note">Exibindo ${members.length} ${plural(members.length, 'membro', 'membros')}</p>
    </section>`;

  return adminLayout({ title: 'Members', active: 'members', user, content });
}

export function memberEditPage({ user, member, lines, selectedIds, error }) {
  const lineOptions = lines
    .map(
      (line) => `<label class="check-chip">
        <input type="checkbox" name="favorite-${line.id}" value="on"${selectedIds.includes(line.id) ? ' checked' : ''}>
        <i class="dot" style="background:${esc(line.color)}"></i>
        Linha ${line.lineNumber} - ${esc(capitalize(line.line))}
      </label>`
    )
    .join('');

  const content = `
    <section class="card page-card">
      <h1 class="page-title">Editar membro</h1>
      <p class="page-subtitle">ID ${member.id} · Cadastro: ${esc(formatWhen(member.createdAt))}</p>
      ${error ? `<p class="form-error">${esc(error)}</p>` : ''}
      <form class="form" method="POST" action="/admin/members/${member.id}/edit">
        <div class="form-grid">
          <label>Nome<input type="text" name="name" value="${esc(member.name)}" maxlength="100" required></label>
          <label>Email<input type="email" name="email" value="${esc(member.email)}" maxlength="150" required></label>
          <label>Nível de acesso
            <select name="role">
              <option value="customer"${member.role === 'customer' ? ' selected' : ''}>customer</option>
              <option value="admin"${member.role === 'admin' ? ' selected' : ''}>admin</option>
            </select>
          </label>
          <label>Nova senha
            <input type="password" name="password" placeholder="Deixe em branco para manter a atual" autocomplete="new-password">
          </label>
        </div>
        <fieldset>
          <legend>Linhas favoritas</legend>
          <div class="check-grid">${lineOptions}</div>
        </fieldset>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">Salvar alterações</button>
          <a class="btn" href="/admin/members">Cancelar</a>
          <a class="btn btn-danger push-right" href="/admin/members/${member.id}/delete">Excluir membro</a>
        </div>
      </form>
    </section>`;

  return adminLayout({ title: 'Editar membro', active: 'members', user, content });
}

export function memberDeletePage({ user, member, linked, blocked }) {
  let body;

  if (blocked) {
    body = `
      <p class="form-error">Você não pode excluir a própria conta.</p>
      <div class="form-actions"><a class="btn" href="/admin/members">Voltar</a></div>`;
  } else {
    const items = [
      [linked.favorites, 'linha favorita', 'linhas favoritas'],
      [linked.posts, 'post na comunidade', 'posts na comunidade'],
      [linked.attachments, 'foto ou vídeo', 'fotos e vídeos'],
      [linked.comments, 'comentário', 'comentários'],
      [linked.reports, 'report', 'reports'],
      [linked.sessions, 'sessão de login', 'sessões de login'],
    ];

    const list = items
      .map(
        ([count, singular, pluralForm]) =>
          `<li class="${count === 0 ? 'zero' : ''}"><strong>${count}</strong> ${plural(count, singular, pluralForm)}</li>`
      )
      .join('');

    body = `
      <p>Ao excluir <strong>${esc(member.name)}</strong> (${esc(member.email)}), também serão apagados, sem volta:</p>
      <ul class="impact-list">${list}</ul>
      <form method="POST" action="/admin/members/${member.id}/delete" class="form-actions">
        <button class="btn btn-danger-solid" type="submit">Excluir tudo</button>
        <a class="btn" href="/admin/members">Cancelar</a>
      </form>`;
  }

  const content = `
    <section class="card page-card narrow">
      <h1 class="page-title">Excluir membro</h1>
      ${body}
    </section>`;

  return adminLayout({ title: 'Excluir membro', active: 'members', user, content });
}



const COMMENT_MESSAGES = {
  verified: 'Comentário verificado.',
  edited: 'Comentário atualizado.',
  deleted: 'Comentário excluído.',
  'invalid-edit': 'O comentário não pode ficar vazio e deve ter até 500 caracteres.',
  'post-edited': 'Publicação atualizada.',
  'invalid-post-edit': 'A publicação não pode ficar vazia e deve ter até 500 caracteres.',
  'attachment-deleted': 'Imagem ou vídeo removido da publicação.',
};

export function commentsPage({ user, comments, posts = [], pending, search, message }) {
  const commentCards = comments
    .map((comment) => {
      const isPending = comment.status === 'pending';

      return `<article class="comment">
        <div class="comment-head">
          <div>
            <strong>${esc(comment.userName)}</strong>
            <span class="muted">${esc(formatWhen(comment.createdAt))}</span>
          </div>
          <span class="status-text ${isPending ? 'is-pending' : 'is-verified'}">${isPending ? 'Pendente' : 'Verificado'}</span>
        </div>
        <form class="comment-edit-form" method="POST" action="/admin/comments/${comment.id}/edit">
          <label class="sr-only" for="edit-comment-${comment.id}">Editar comentário de ${esc(comment.userName)}</label>
          <textarea id="edit-comment-${comment.id}" name="content" maxlength="500" required>${esc(comment.content)}</textarea>
          <button class="btn btn-primary" type="submit">Salvar edição</button>
        </form>
        <div class="comment-actions">
          ${
            isPending
              ? `<form method="POST" action="/admin/comments/${comment.id}/verify"><button class="btn btn-primary" type="submit">Verificar</button></form>`
              : ''
          }
          <form method="POST" action="/admin/comments/${comment.id}/delete">
            <button class="btn btn-danger" type="submit">Excluir</button>
          </form>
        </div>
      </article>`;
    })
    .join('');

  const postCards = posts
    .map((post) => {
      const attachments = post.attachments.map((attachment) => {
        const source = esc(attachment.filePath);
        const preview = attachment.mediaType === 'image'
          ? `<a class="admin-media-link" href="${source}" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagem em tamanho original" title="Abrir imagem em tamanho original">
              <img class="admin-media-preview" src="${source}" alt="Imagem anexada à publicação de ${esc(post.userName)}">
            </a>`
          : `<a class="admin-media-link admin-media-video" href="${source}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vídeo em tamanho original" title="Abrir vídeo em tamanho original">
              <video class="admin-media-preview" muted playsinline preload="metadata" aria-hidden="true">
                <source src="${source}" type="${/\.webm$/i.test(source) ? 'video/webm' : 'video/mp4'}">
              </video>
            </a>`;
        return `<div class="admin-attachment">
          ${preview}
          <form method="POST" action="/admin/posts/${post.id}/attachments/${attachment.id}/delete">
            <button class="btn btn-danger" type="submit">Remover ${attachment.mediaType === 'image' ? 'imagem' : 'vídeo'}</button>
          </form>
        </div>`;
      }).join('');

      const lineLabel = post.lineNumber
        ? `Linha ${post.lineNumber} - ${esc(post.lineName)}`
        : 'Sem linha associada';
      return `<article class="comment admin-publication">
        <div class="comment-head">
          <div>
            <strong>${esc(post.userName)}</strong>
            <span class="muted">${esc(formatWhen(post.createdAt))}</span>
          </div>
          <span class="status-text is-verified">${esc(lineLabel)}</span>
        </div>
        <form class="comment-edit-form" method="POST" action="/admin/posts/${post.id}/edit">
          <label class="sr-only" for="edit-post-${post.id}">Editar publicação de ${esc(post.userName)}</label>
          <textarea id="edit-post-${post.id}" name="content" maxlength="500" required>${esc(post.content)}</textarea>
          <button class="btn btn-primary" type="submit">Salvar publicação</button>
        </form>
        <div class="admin-attachments">
          ${attachments || '<p class="muted">Esta publicação não tem imagem ou vídeo anexado.</p>'}
        </div>
      </article>`;
    })
    .join('');

  const content = `
    <section class="card page-card">
      <form class="searchbar" method="GET" action="/admin/comments">
        ${ICONS.search}
        <input type="search" name="search" placeholder="Buscar comentário ou usuário..." value="${esc(search)}">
      </form>
      <div class="title-row">
        <h1 class="page-title">Publicações e comentários</h1>
        <span class="pending-count">${pending} ${plural(pending, 'pendente', 'pendentes')}</span>
      </div>
      <p class="page-subtitle">Edite relatos, remova anexos e revise os comentários enviados pelos passageiros.</p>
      ${flash(message, COMMENT_MESSAGES)}
      <div class="title-row admin-list-heading">
        <h2 class="section-title">Publicações da tela inicial</h2>
        <span class="muted">${posts.length} ${plural(posts.length, 'publicação', 'publicações')}</span>
      </div>
      <div class="comment-list">${postCards || '<p class="empty">Nenhuma publicação encontrada.</p>'}</div>
      <div class="title-row admin-list-heading">
        <h2 class="section-title">Comentários</h2>
        <span class="muted">${comments.length} ${plural(comments.length, 'comentário', 'comentários')}</span>
      </div>
      <div class="comment-list">${commentCards || '<p class="empty">Nenhum comentário encontrado.</p>'}</div>
      <p class="muted footer-note">Publicações: ${posts.length} · Comentários: ${comments.length}</p>
    </section>`;

  return adminLayout({ title: 'Comentários', active: 'comments', user, content });
}



const REPORT_MESSAGES = {
  closed: 'Report encerrado.',
  deleted: 'Report excluído.',
};

export function reportsPage({ user, reports, message }) {
  const cards = reports
    .map((report) => {
      const isOpen = report.status === 'open';

      return `<article class="comment">
        <div class="comment-head">
          <div>
            <strong>${esc(report.subject)}</strong>
            <span class="muted">${esc(report.userName)} · ${esc(formatWhen(report.createdAt))}</span>
          </div>
          <span class="status-text ${isOpen ? 'is-pending' : 'is-verified'}">${isOpen ? 'Aberto' : 'Encerrado'}</span>
        </div>
        <p>${esc(report.message)}</p>
        <div class="comment-actions">
          ${
            isOpen
              ? `<form method="POST" action="/admin/reports/${report.id}/close"><button class="btn btn-primary" type="submit">Encerrar</button></form>`
              : ''
          }
          <form method="POST" action="/admin/reports/${report.id}/delete">
            <button class="btn btn-danger" type="submit">Excluir</button>
          </form>
        </div>
      </article>`;
    })
    .join('');

  const content = `
    <section class="card page-card">
      <div class="title-row">
        <h1 class="page-title">Reports</h1>
        <span class="pending-count">${reports.length} ${plural(reports.length, 'report', 'reports')}</span>
      </div>
      <p class="page-subtitle">Tickets de suporte enviados pelos membros.</p>
      ${flash(message, REPORT_MESSAGES)}
      <div class="comment-list">${cards || '<p class="empty">Nenhum report.</p>'}</div>
    </section>`;

  return adminLayout({ title: 'Reports', active: 'reports', user, content });
}
