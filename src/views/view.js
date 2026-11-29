function layout(title, content, { bodyClass = '', showFooter = true } = {}) {
  const pageStyles = {
    '404': '/src/styles/404.css',
    'Cadastro': '/src/styles/cadastro.css',
    'Alertas': '/src/styles/alerts.css',
    'Login': '/src/styles/login.css',
    'Perfil': '/src/styles/profile.css',
    'Comentários': '/src/styles/comentarios.css',
    'Esqueceu a senha': '/src/styles/esqueceu.css',
    'Linhas': '/src/styles/line.css',
  };
  const pageStyle = title.startsWith('Linha ') ? '/src/styles/line.css' : pageStyles[title];

  return `
    <!DOCTYPE html>
    <html lang="pt-br">
      <head>
      
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${escapeHtml(title)}</title>
      
      <link rel="stylesheet" href="/src/styles/reset.css">
      <link rel="stylesheet" href="/src/styles/style.css">
      ${pageStyle ? `<link rel="stylesheet" href="${pageStyle}">` : ''}
      <link rel="stylesheet" href="/src/styles/enhancements.css">
      <link rel="stylesheet" href="/src/styles/theme.css">

      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
      <script src="/script/script.js" defer></script>
      

      </head>
      <body class="${bodyClass}">
        ${content}
        ${showFooter ? publicFooter() : ''}
      </body>
    </html>
  `;
}

function sitePageHeader() {
  return `
    <header class="site-page-header">
      <section class="top-itens">
        <a href="/" class="header-brand">
          <img src="/src/assets/images/Icon.svg" alt="">
          <div class="header-brand-text">
            <h1>KeepiMov</h1>
            <p>O metrô de SP com você!</p>
          </div>
        </a>
        <form class="search-box" action="/lines/search" method="GET">
          <img src="/src/assets/images/lupa-azul.svg" alt="">
          <input type="search" name="term" placeholder="Para qual linha você quer ir?" aria-label="Buscar linha">
        </form>
        <div class="itens-interact">
          <a href="/community" aria-label="Comunidade"><img src="/src/assets/images/megafone.svg" alt=""></a>
          <button class="theme-toggle" type="button" aria-label="Alternar tema"><img src="/src/assets/images/lua.svg" alt=""></button>
          <a href="/perfil" aria-label="Perfil"><img src="/src/assets/images/perfil.svg" alt=""></a>
        </div>
      </section>
    </header>
  `;
}

function publicFooter() {
  return `
    <footer class="site-footer">
      <a href="/" class="header-brand footer">
        <img src="/src/assets/images/Icon.svg" alt="">
        <div class="header-brand-text">
          <h1>KeepiMov</h1>
          <p>O metrô de SP com você!</p>
        </div>
      </a>
      <div class="info">
        <p class="info-p">Navegação</p>
        <a href="/map" class="footer-info">Mapa</a>
        <a href="/#route-planner" class="footer-info">Rotas</a>
        <a href="/alerts" class="footer-info">Alertas</a>
        <a href="/community" class="footer-info">Comunidade</a>
        <a href="/perfil/rotas" class="footer-info">Favoritos</a>
        <a href="/perfil" class="footer-info">Perfil</a>
      </div>
      <div class="info">
        <p class="info-p">Sobre</p>
        <a href="/about&amp;us" class="footer-info">Quem somos</a>
        <a href="/Useful&amp;Questions" class="footer-info">Perguntas Frequentes</a>
        <a href="/Use&amp;terms" class="footer-info">Termos de uso</a>
        <a href="/policy&amp;terms" class="footer-info">Política de privacidade</a>
      </div>
      <div class="follow-us-att">
        <div class="follow-us">
          <p class="p-footer">Siga a gente</p>
          <div class="social-media">
            <a href="#" aria-label="Instagram"><img src="/src/assets/images/instagram.svg" alt=""></a>
            <a href="#" aria-label="X"><img src="/src/assets/images/x.svg" alt=""></a>
            <a href="#" aria-label="TikTok"><img src="/src/assets/images/tiktok.svg" alt=""></a>
            <a href="#" aria-label="YouTube"><img src="/src/assets/images/youtube.svg" alt=""></a>
          </div>
        </div>
        <div class="att">
          <p class="p-footer">E-mail</p>
          <div class="email-footer" role="group" aria-label="Campo de e-mail">
            <input type="email" placeholder="Seu email" aria-label="Seu email" autocomplete="email">
            <button type="button" data-footer-email-clear aria-label="Limpar email">
              <img src="/src/assets/images/white-arrow.svg" alt="">
            </button>
          </div>
          <p class="footer-email-status" data-footer-email-status role="status" aria-live="polite" hidden></p>
        </div>
      </div>
    </footer>
  `;
}

function legacyHomePage() {
  return layout('Home', `
    <header>
        <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="/alerts">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="/community">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>

        <section class="lines">
            <div class="lines-container">
                <div class="lines-track">


                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>

    </header>

    <main>

        <section class="main-left">
            <div class="map">

            </div>

            <div class="route-planner">
                <div class="route-title">
                    <img src="/src/assets/images/train.svg" alt="icone de metrô azul">
                    <h3>Planeje sua rota</h3>
                </div>

                <div class="route">
                    <div class="route-field">
                        <label class="field-label" for="origin">
                            <img src="/src/assets/images/pin-blue.svg" alt="icone de localização">
                            De
                        </label>
                        <div class="field-input">
                            <input type="text" id="origin" placeholder="Digite uma estação">
                            <button type="button" class="clear-field" aria-label="Limpar origem">X</button>
                        </div>
                    </div>

                    <button type="button" class="swap-button" aria-label="Inverter origem e destino">
                        <img src="/src/assets/images/arrows.svg" alt="icone de inverção">
                    </button>

                    <div class="route-field">
                        <label class="field-label" for="destination">
                            <img src="/src/assets/images/pin-blue.svg" alt="icone de localização">
                            Para
                        </label>
                        <div class="field-input">
                            <input type="text" id="destination" placeholder="Digite uma estação">
                            <button type="button" class="clear-field" aria-label="Limpar destino">X</button>
                        </div>
                    </div>
                </div>

                <button type="button" class="find-route">
                    <img src="/src/assets/images/lupa-branca.svg" alt=" icone de lupa branca">
                    Encontrar melhor rota
                </button>
            </div>

            <div class="suggested-routes">
                <div class="suggested-title">
                    <img src="/src/assets/images/route.svg" alt="icone rotas">
                    <h3>Sugestão de Rotas</h3>
                </div>

                <div class="cards-suggested-row">
                    
                    <div class="suggested-card">
                        <div class="condition-route">
                            Mais rápida
                        </div>
                        <div class="line-route-suggested">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <img src="/src/assets/images/arrow-black.svg" alt="seta preta">
                            <div class="line-number three">
                                3
                            </div>
                        </div>
                        <p class="place-to-place">Praça da Árvore → Santa Cecilia</p>
                        <p class="time-route">10 min</p>
                        <div class="transfer">
                            <img src="/src/assets/images/transfer.svg" alt="icone transfer">
                            <p> 1 transferência</p>
                        </div>
                        <button class="route-button-seggested">
                            Ver rota
                            <img src="/src/assets/images/vector.svg" alt="">
                        </button>

                    </div>
                    <div class="suggested-card">
                        <div class="condition-route">
                            Mais rápida
                        </div>
                        <div class="line-route-suggested">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <img src="/src/assets/images/arrow-black.svg" alt="seta preta">
                            <div class="line-number three">
                                3
                            </div>
                        </div>
                        <p class="place-to-place">Praça da Árvore → Santa Cecilia</p>
                        <p class="time-route">10 min</p>
                        <div class="transfer">
                            <img src="/src/assets/images/transfer.svg" alt="icone transfer">
                            <p> 1 transferência</p>
                        </div>
                        <button class="route-button-seggested">
                            Ver rota
                            <img src="/src/assets/images/vector.svg" alt="">
                        </button>

                    </div>
                    <div class="suggested-card">
                        <div class="condition-route">
                            Mais rápida
                        </div>
                        <div class="line-route-suggested">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <img src="/src/assets/images/arrow-black.svg" alt="seta preta">
                            <div class="line-number three">
                                3
                            </div>
                        </div>
                        <p class="place-to-place">Praça da Árvore → Santa Cecilia</p>
                        <p class="time-route">10 min</p>
                        <div class="transfer">
                            <img src="/src/assets/images/transfer.svg" alt="icone transfer">
                            <p> 1 transferência</p>
                        </div>
                        <button class="route-button-seggested">
                            Ver rota
                            <img src="/src/assets/images/vector.svg" alt="">
                        </button>

                    </div>
                </div>



            </div>

            <div class="share-update">

                <div class="share-update-title">
                    <img src="/src/assets/images/add-balloon.svg"
                        alt="Ícone de um balão de conversa com um sinal de mais">
                    <div class="text-top-update">
                        <h3>Compartilhe uma atualização</h3>
                        <p>Ajude outros usuários a se manterem informados sobre o metrô!</p>
                    </div>
                </div>


                <div class="share-selectors-row">
                    <div class="select-group">
                        <label for="wich-line">Sobre qual linha você está falando?</label>
                        <select class="wich-line" id="wich-line">
                            <option value="">Selecione a linha...</option>
                            <option value="">Linha 1 - Azul</option>
                            <option value="">Linha 2 - Verde</option>
                            <option value="">Linha 3 - Vermelha</option>
                            <option value="">Linha 4 - Amarela</option>
                            <option value="">Linha 5 - Lilás</option>
                            <option value="">Linha 6 - Laranja</option>
                            <option value="">Linha 7 - Rubi</option>
                            <option value="">Linha 8 - Diamante</option>
                            <option value="">Linha 9 - Esmeralda</option>
                            <option value="">Linha 10 - Turquesa</option>
                            <option value="">Linha 11 - Coral</option>
                            <option value="">Linha 12 - Safira</option>
                            <option value="">Linha 13 - Jade</option>
                            <option value="">Linha 15 - Prata</option>
                            <option value="">Linha 17 - Ouro</option>
                        </select>
                    </div>

                    <div class="select-group">
                        <label for="situation-line">Qual é a situação?</label>
                        <select class="situation-line" id="situation-line">
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                        </select>
                    </div>
                </div>

                <div class="textarea-container">
                    <textarea placeholder="Conte o que está acontecendo na estação trem ou linha..."></textarea>
                    <span class="char-counter">0/500</span>
                </div>

                <div class="share-footer-actions">
                    <div class="media-buttons">
                        <button type="button" class="btn-media">
                            <img src="/src/assets/images/foto.svg" alt="Ícone de imagem/galeria para adicionar foto">
                            Adicionar foto
                        </button>
                        <button type="button" class="btn-media">
                            <img src="/src/assets/images/video.svg"
                                alt="Ícone de câmera de vídeo para adicionar vídeo">
                            Adicionar vídeo
                        </button>
                    </div>

                    <button type="button" class="btn-publish">
                        <img src="/src/assets/images/publish.svg" alt="Ícone de avião de papel para publicar">
                        PUBLICAR
                    </button>
                </div>
            </div>

        </section>

        <section class="main-right">
            <div class="alert">
                <div class="alert-top-itens">
                    <div class="alert-title">
                        <img src="/src/assets/images/alert.svg" alt="icone de alerta vermelho">
                        <h3>Alertas recentes</h3>
                    </div>
                    <a href="/alerts">Ver todos</a>
                </div>

                <div class="card-alert">
                    <div class="top-card-alert">
                        <div class="line-title">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <p class="line">Linha 4 - Amarela</p>
                            <p class="hour">16:45</p>
                        </div>
                        <div class="signaling">
                            Interrupção
                        </div>
                    </div>
                    <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                        começando a ficar mais
                        lotada.</p>
                    <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
                </div>
                <div class="card-alert">
                    <div class="top-card-alert">
                        <div class="line-title">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <p class="line">Linha 4 - Amarela</p>
                            <p class="hour">16:45</p>
                        </div>
                        <div class="signaling">
                            Interrupção
                        </div>
                    </div>
                    <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                        começando a ficar mais
                        lotada.</p>
                    <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
                </div>
                <div class="card-alert">
                    <div class="top-card-alert">
                        <div class="line-title">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <p class="line">Linha 4 - Amarela</p>
                            <p class="hour">16:45</p>
                        </div>
                        <div class="signaling">
                            Interrupção
                        </div>
                    </div>
                    <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                        começando a ficar mais
                        lotada.</p>
                    <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
                </div>
                <div class="card-alert">
                    <div class="top-card-alert">
                        <div class="line-title">
                            <div class="line-number" style="color: #231F20;">
                                4
                            </div>
                            <p class="line">Linha 4 - Amarela</p>
                            <p class="hour">16:45</p>
                        </div>
                        <div class="signaling">
                            Interrupção
                        </div>
                    </div>
                    <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                        começando a ficar mais
                        lotada.</p>
                    <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
                </div>
            </div>

            <div class="community">
                <div class="community-top-itens">
                    <div class="community-title">
                        <img src="/src/assets/images/community.svg" alt="icone de alerta vermelho">
                        <h3>Comunidade</h3>
                    </div>
                    <a href="/community">Ver todos</a>
                </div>

                <div class="post">

                    <div class="post-top-itens">
                        <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                        <a href="">user_67</a>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="post-content">

                        <div class="line-title line-post">
                            <div class="line-number ">
                                4
                            </div>
                            <p class="line">Linha 5 - Lilas</p>
                        </div>
                        <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                            como se mexer aqui.</p>
                        <div class="like-deslike">
                            <div class="like-deslike">
                                <label class="like">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                        alt="icone de curtir">
                                    12
                                </label>

                                <label class="deslike">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;"
                                        src="/src/assets/images/deslike-red.svg" alt="icone de não curtir">
                                    3
                                </label>

                                <a href="/comentarios" class="comments-link">
                                    <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                    2,4K
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                <div class="post">

                    <div class="post-top-itens">
                        <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                        <a href="">user_67</a>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="post-content">

                        <div class="line-title line-post">
                            <div class="line-number ">
                                4
                            </div>
                            <p class="line">Linha 5 - Lilas</p>
                        </div>
                        <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                            como se mexer aqui.</p>
                        <div class="like-deslike">
                            <div class="like-deslike">
                                <label class="like">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                        alt="icone de curtir">
                                    12
                                </label>

                                <label class="deslike">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;"
                                        src="/src/assets/images/deslike-red.svg" alt="icone de não curtir">
                                    3
                                </label>

                                <a href="/comentarios" class="comments-link">
                                    <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                    2,4K
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                <div class="post">

                    <div class="post-top-itens">
                        <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                        <a href="">user_67</a>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="post-content">

                        <div class="line-title line-post">
                            <div class="line-number ">
                                4
                            </div>
                            <p class="line">Linha 5 - Lilas</p>
                        </div>
                        <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                            como se mexer aqui.</p>
                        <div class="like-deslike">
                            <div class="like-deslike">
                                <label class="like">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                        alt="icone de curtir">
                                    12
                                </label>

                                <label class="deslike">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;"
                                        src="/src/assets/images/deslike-red.svg" alt="icone de não curtir">
                                    3
                                </label>

                                <a href="/comentarios" class="comments-link">
                                    <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                    2,4K
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                <div class="post">

                    <div class="post-top-itens">
                        <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                        <a href="">user_67</a>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="post-content">

                        <div class="line-title line-post">
                            <div class="line-number ">
                                4
                            </div>
                            <p class="line">Linha 5 - Lilas</p>
                        </div>
                        <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                            como se mexer aqui.</p>
                        <div class="like-deslike">
                            <div class="like-deslike">
                                <label class="like">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                        alt="icone de curtir">
                                    12
                                </label>

                                <label class="deslike">
                                    <input type="checkbox">
                                    <img style="background-color: transparent;"
                                        src="/src/assets/images/deslike-red.svg" alt="icone de não curtir">
                                    3
                                </label>

                                <a href="/comentarios" class="comments-link">
                                    <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                    2,4K
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                

            </div>
        </section>

    </main>

    <footer>

        <a href="/" class="header-brand footer">
            <img src="/src/assets/images/Icon.svg" alt="logo image">
            <div class="header-brand-text">
                <h1>KeepiMov</h1>
                <p>O metro de SP com você!</p>
            </div>
        </a>

        <div class="info">
            <p class="info-p">Navegação</p>
            <a href="/map" class="footer-info">Mapas</a>
            <a href="/lines" class="footer-info">Rotas</a>
            <a href="/alerts" class="footer-info">Alertas</a>
            <a href="/community" class="footer-info">Comunidade</a>
            <span class="footer-info">Rotas salvas (em breve)</span>
            <a href="/perfil" class="footer-info">Perfil</a>
        </div>

        <div class="info">
            <p class="info-p">Sobre</p>
            <a href="/about&amp;us" class="footer-info">Quem somos</a>
            <a href="/Useful&amp;Questions" class="footer-info">Perguntas frequentes</a>
            <a href="/Use&amp;terms" class="footer-info">Termos de uso</a>
            <a href="/policy&amp;terms" class="footer-info">Política de privacidade</a>
        </div>

        <div class="follow-us-att">
            <div class="follow-us">
                <p class="p-footer">Siga a gente</p>
                <div class="social-media">
                    <a href="">
                        <img src="/src/assets/images/instagram.svg" alt="logo Instagram">
                    </a>
                    <a href="">
                        <img src="/src/assets/images/x.svg" alt="logo X">
                    </a>

                    <a href="">
                        <img src="/src/assets/images/tiktok.svg" alt="logo do Tiktok">
                    </a>
                    <a href="">
                        <img src="/src/assets/images/youtube.svg" alt="logo do Youtube">
                    </a>
                </div>


            </div>

            <div class="att">
                <p class="p-footer">Receba Atualizações</p>
                <div class="email-footer">
                    <input type="email" placeholder="Seu email">
                    <button>
                        <img src="/src/assets/images/white-arrow.svg" alt="icone de seta branca">
                    </button>
                </div>
            </div>



        </div>

    </footer>
    `, { showFooter: false });
}

const SITUATION_LABELS = {
  normal: 'Operação normal',
  warning: 'Com atraso',
  critical: 'Paralisada',
};

const FEED_MESSAGES = {
  'post-created': 'Publicação enviada.',
  'invalid-upload': 'Não foi possível enviar a mídia. Confira o formato e o limite de 20 MB.',
  'invalid-post': 'Preencha a linha, a situação e um relato de até 500 caracteres.',
  'reaction-updated': 'Sua reação foi atualizada.',
  'invalid-reaction': 'A reação selecionada não é válida.',
};

function messageBanner(message) {
  const text = FEED_MESSAGES[message];
  return text ? `<p class="feed-message" role="status">${escapeHtml(text)}</p>` : '';
}

function lineRail(lines) {
  const renderCards = (duplicate = false) => lines.map((line) => {
    const status = SITUATION_LABELS[line.status] ? line.status : 'normal';
    const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
    return `<a class="line-card"${duplicate ? ' tabindex="-1"' : ''} href="/line?number=${Number(line.lineNumber)}">
      <span class="circulo-numero" style="background-color:${color}">${Number(line.lineNumber)}</span>
      <span class="line-info">
        <span class="line-name">Linha ${Number(line.lineNumber)} - ${escapeHtml(line.line)}</span>
        <span class="line-status line-status-${status}"><span class="status-dot" style="background-color:${status === 'critical' ? '#dc3545' : status === 'warning' ? '#ffc107' : '#28a745'}"></span>
          <span class="status-text">${escapeHtml(SITUATION_LABELS[status])}</span>
        </span>
      </span>
    </a>`;
  }).join('');
  const cards = renderCards();
  const duplicateCards = renderCards(true);

  return `<section class="lines dynamic-lines" aria-label="Status das linhas">
    <div class="lines-container"><div class="lines-track">
      <div class="line-cards-group">${cards}</div>
      <div class="line-cards-group" aria-hidden="true">${duplicateCards}</div>
    </div></div>
  </section>`;
}

function routePlannerMarkup() {
  return `<section id="route-planner" class="route-planner route-planner-live" aria-labelledby="route-planner-title">
    <div class="route-title"><img src="/src/assets/images/train.svg" alt=""><h3 id="route-planner-title">Planeje sua rota</h3></div>
    <p class="network-simulation-notice" role="note">Demonstração: nomes de estações reais, mas conexões e trajetos ilustrativos; não use como informação operacional.</p>
    <form class="route" data-route-planner>
      <div class="route-field">
        <label class="field-label" for="origin"><img src="/src/assets/images/pin-blue.svg" alt="">De</label>
        <div class="field-input station-autocomplete">
          <input type="hidden" name="originId">
          <input type="search" id="origin" data-station-input autocomplete="off" placeholder="Digite uma estação" aria-autocomplete="list" required>
          <button type="button" class="clear-field" data-clear-station aria-label="Limpar origem">×</button>
          <div class="station-suggestions" role="listbox" hidden></div>
        </div>
      </div>
      <button type="button" class="swap-button" data-route-swap aria-label="Inverter origem e destino"><img src="/src/assets/images/arrows.svg" alt=""></button>
      <div class="route-field">
        <label class="field-label" for="destination"><img src="/src/assets/images/pin-blue.svg" alt="">Para</label>
        <div class="field-input station-autocomplete">
          <input type="hidden" name="destinationId">
          <input type="search" id="destination" data-station-input autocomplete="off" placeholder="Digite uma estação" aria-autocomplete="list" required>
          <button type="button" class="clear-field" data-clear-station aria-label="Limpar destino">×</button>
          <div class="station-suggestions" role="listbox" hidden></div>
        </div>
      </div>
      <button class="find-route" type="submit"><img src="/src/assets/images/lupa-branca.svg" alt="">Encontrar melhor rota</button>
    </form>
    <div class="route-result" data-route-result role="status" aria-live="polite"></div>
  </section>`;
}

function homeNetworkMap(network = { lines: [], stations: [] }) {
  const mappedLines = (network.lines ?? []).map((line) => ({
    ...line,
    color: /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0',
    stations: (line.stations ?? []).filter((station) =>
      station.latitude !== null && station.latitude !== undefined &&
      station.longitude !== null && station.longitude !== undefined &&
      Number.isFinite(Number(station.latitude)) && Number.isFinite(Number(station.longitude))
    ),
  })).filter((line) => line.stations.length > 1);

  if (!mappedLines.length) {
    return `<a class="home-map-preview is-placeholder" href="/map" aria-label="Abrir o mapa da rede">
      <svg viewBox="0 0 640 360" role="img" aria-labelledby="home-map-title">
        <title id="home-map-title">Ilustração vetorial de linhas de transporte</title>
        <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="8">
          <path d="M-20 276 126 222 208 146 318 166 432 98 670 72" stroke="#0053A0"/>
          <path d="M28 12 128 90 208 146 270 266 386 318 512 348" stroke="#EF4135"/>
          <path d="M76 372 176 284 270 266 356 198 470 208 660 142" stroke="#00A859"/>
          <path d="M168 -20 228 60 318 166 356 198 408 278 532 302" stroke="#FFDE00"/>
          <path d="M-30 128 104 154 208 146 310 92 430 98 558 34" stroke="#7A3FA3"/>
          <path d="M92 360 142 300 176 284 208 222 270 266 318 306" stroke="#F7931E"/>
        </g>
        <g fill="#F4F9FF" stroke="#6E6F72" stroke-width="3">
          <circle cx="128" cy="90" r="7"/><circle cx="208" cy="146" r="7"/>
          <circle cx="270" cy="266" r="7"/><circle cx="318" cy="166" r="7"/>
          <circle cx="356" cy="198" r="7"/><circle cx="432" cy="98" r="7"/>
          <circle cx="470" cy="208" r="7"/><circle cx="532" cy="302" r="7"/>
        </g>
      </svg>
      <span class="home-map-caption">Ilustração da rede · <strong>abrir mapa</strong></span>
    </a>`;
  }

  const stations = mappedLines.flatMap((line) => line.stations);
  const latitudes = stations.map((station) => Number(station.latitude));
  const longitudes = stations.map((station) => Number(station.longitude));
  const minLatitude = Math.min(...latitudes);
  const maxLatitude = Math.max(...latitudes);
  const minLongitude = Math.min(...longitudes);
  const maxLongitude = Math.max(...longitudes);
  const latitudeSpan = Math.max(maxLatitude - minLatitude, 0.000001);
  const longitudeSpan = Math.max(maxLongitude - minLongitude, 0.000001);
  const pointFor = (station) => {
    const x = 20 + ((Number(station.longitude) - minLongitude) / longitudeSpan) * 600;
    const y = 20 + ((maxLatitude - Number(station.latitude)) / latitudeSpan) * 320;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  };
  const paths = mappedLines.map((line) =>
    `<polyline points="${line.stations.map(pointFor).join(' ')}" stroke="${line.color}"><title>Linha ${Number(line.lineNumber)} - ${escapeHtml(line.name)}</title></polyline>`
  ).join('');
  const stops = [...new Map(stations.map((station) => [station.id, station])).values()]
    .map((station) => `<circle cx="${pointFor(station).split(',')[0]}" cy="${pointFor(station).split(',')[1]}" r="4"><title>${escapeHtml(station.name)}</title></circle>`)
    .join('');

  return `<a class="home-map-preview" href="/map" aria-label="Abrir o mapa da rede">
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="home-map-title">
      <title id="home-map-title">Mapa vetorial das linhas e estações cadastradas</title>
      <g class="home-map-lines">${paths}</g>
      <g class="home-map-stations">${stops}</g>
    </svg>
    <span class="home-map-caption">Mapa da rede · <strong>abrir mapa</strong></span>
  </a>`;
}

function routeSuggestionsMarkup(network = { lines: [] }) {
  const hasNetworkStations = (network.lines ?? [])
    .some((line) => (line.stations?.length ?? 0) > 1);
  const suggestions = (network.lines ?? [])
    .filter((line) => line.status !== 'critical' && (line.stations?.length ?? 0) > 1)
    .slice(0, 3);

  const cards = suggestions.map((line) => {
    const origin = line.stations[0];
    const destination = line.stations[line.stations.length - 1];
    const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
    const number = Number(line.lineNumber);
    const stopCount = line.stations.length - 1;
    return `<article class="suggested-card">
      <span class="condition-route">Direta</span>
      <div class="line-route-suggested">
        <span class="line-number" style="background-color:${color}">${number}</span>
        <img src="/src/assets/images/arrow-black.svg" alt="">
        <span class="line-number" style="background-color:${color}">${number}</span>
      </div>
      <p class="place-to-place">${escapeHtml(origin.name)} → ${escapeHtml(destination.name)}</p>
      <p class="time-route">${stopCount} ${stopCount === 1 ? 'estação' : 'estações'}</p>
      <div class="transfer"><img src="/src/assets/images/transfer.svg" alt=""><p>Sem transferência</p></div>
      <button class="route-button-seggested" type="button" data-route-suggestion
        data-origin-id="${Number(origin.id)}" data-origin-name="${escapeHtml(origin.name)}"
        data-destination-id="${Number(destination.id)}" data-destination-name="${escapeHtml(destination.name)}">
        Ver rota <img src="/src/assets/images/vector.svg" alt="">
      </button>
    </article>`;
  }).join('');

  return `<section class="suggested-routes" aria-labelledby="suggested-routes-title">
    <div class="suggested-title">
      <img src="/src/assets/images/route.svg" alt="">
      <h3 id="suggested-routes-title">Sugestão de rotas</h3>
    </div>
    ${cards
      ? `<div class="cards-suggested-row">${cards}</div>`
      : `<p class="route-suggestions-empty">${hasNetworkStations
        ? 'Não há trajetos diretos disponíveis agora. Use o planejador para buscar uma rota.'
        : 'As sugestões aparecerão quando houver estações e conexões cadastradas na rede.'}</p>`}
  </section>`;
}

function postComposer({ lines = [], user, returnTo = '/community' } = {}) {
  const title = `<div class="share-update-title">
    <img src="/src/assets/images/add-balloon.svg" alt="">
    <div class="text-top-update">
      <h3>Compartilhe uma atualização</h3>
      <p>Ajude outros usuários a se manterem informados sobre o metrô!</p>
    </div>
  </div>`;
  if (!user) {
    return `<section class="share-update post-composer">${title}
      <p class="comment-login-note">Faça <a href="/login">login</a> para publicar e reagir.</p>
    </section>`;
  }

  const lineOptions = lines.map((line) =>
    `<option value="${Number(line.id)}">Linha ${Number(line.lineNumber)} - ${escapeHtml(line.line)}</option>`
  ).join('');
  return `<section class="share-update post-composer" aria-labelledby="post-composer-title">
    ${title}
    <form action="/posts" method="POST" enctype="multipart/form-data" class="post-composer-form">
      <input type="hidden" name="returnTo" value="${returnTo}">
      <div class="share-selectors-row">
        <div class="select-group">
          <label for="post-line">Sobre qual linha você está falando?</label>
          <select id="post-line" name="lineId" required>
            <option value="" selected disabled>Selecione a linha...</option>${lineOptions}
          </select>
        </div>
        <div class="select-group">
          <label for="post-situation">Qual é a situação?</label>
          <select id="post-situation" name="situation" required>
            <option value="" selected disabled>Selecione a situação...</option>
            <option value="normal">Operação normal</option>
            <option value="warning">Com atraso</option>
            <option value="critical">Paralisada</option>
          </select>
        </div>
      </div>
      <div class="textarea-container">
        <textarea id="post-content" name="content" maxlength="500" required placeholder="Conte o que está acontecendo na estação, trem ou linha..." data-auto-grow></textarea>
        <span class="char-counter" data-char-counter>0/500</span>
      </div>
      <div class="share-footer-actions post-share-footer-actions">
        <div class="post-media-controls">
          <div class="media-buttons">
            <div class="media-picker">
              <label class="btn-media" for="post-image">
                <img src="/src/assets/images/foto.svg" alt="">
                Adicionar foto
              </label>
              <input id="post-image" class="media-file-input" type="file" name="photo" accept="image/jpeg,image/png,image/webp" aria-label="Selecionar foto">
            </div>
            <div class="media-picker">
              <label class="btn-media" for="post-video">
                <img src="/src/assets/images/video.svg" alt="">
                Adicionar vídeo
              </label>
              <input id="post-video" class="media-file-input" type="file" name="video" accept="video/mp4,video/webm" aria-label="Selecionar vídeo">
            </div>
          </div>
          <ul class="selected-media-list" data-selected-media-list aria-live="polite" hidden></ul>
        </div>
        <button type="submit" class="btn-publish" ${lines.length ? '' : 'disabled'}>
          <img src="/src/assets/images/publish.svg" alt="">
          PUBLICAR
        </button>
      </div>
      <p class="post-composer-note">Até uma foto e um vídeo; limite de 20 MB por arquivo.</p>
      ${lines.length ? '' : '<p class="comment-empty-state">Nenhuma linha está disponível para selecionar.</p>'}
    </form>
  </section>`;
}

function reactionControls(post, user, returnTo) {
  if (!user) {
    return `<p class="comment-login-note"><a href="/login">Entre</a> para reagir. Curtidas: ${Number(post.likes) || 0} · Não curtidas: ${Number(post.dislikes) || 0}</p>`;
  }

  return `<form class="post-reactions" action="/posts/${Number(post.id)}/reaction" method="POST" data-reaction-form data-post-id="${Number(post.id)}">
    <input type="hidden" name="returnTo" value="${returnTo}">
    <button type="submit" class="like" name="reaction" value="like" aria-pressed="${post.userReaction === 'like'}">
      <img src="/src/assets/images/like-blue.svg" alt=""> <span data-reaction-count="like">${Number(post.likes) || 0}</span>
    </button>
    <button type="submit" class="deslike" name="reaction" value="dislike" aria-pressed="${post.userReaction === 'dislike'}">
      <img src="/src/assets/images/deslike-red.svg" alt=""> <span data-reaction-count="dislike">${Number(post.dislikes) || 0}</span>
    </button>
    <p class="reaction-message" data-reaction-message role="status" aria-live="polite" hidden></p>
  </form>`;
}

function postMediaMarkup(attachments = []) {
  return attachments.map((attachment) => {
    const source = escapeHtml(attachment.filePath);
    const isImage = attachment.mediaType === 'image';
    return isImage
      ? `<a class="post-media-link" href="${source}" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagem em tamanho original" title="Abrir imagem em tamanho original">
          <img src="${source}" alt="Imagem anexada à publicação">
        </a>`
      : `<a class="post-media-link post-media-video" href="${source}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vídeo em tamanho original" title="Abrir vídeo em tamanho original">
          <video muted playsinline preload="metadata" aria-hidden="true">
            <source src="${source}" type="${/\.webm$/i.test(source) ? 'video/webm' : 'video/mp4'}">
          </video>
        </a>`;
  }).join('');
}

function postCard(post, user, returnTo = '/community') {
  const situation = SITUATION_LABELS[post.situation] ? post.situation : 'normal';
  const lineColor = /^#[\da-f]{6}$/i.test(post.lineColor) ? post.lineColor : '#0053A0';
  const hasLine = Number(post.lineNumber) > 0 && Boolean(post.lineName);
  const media = postMediaMarkup(post.attachments);
  return `<article class="post community-feed-post">
    <div class="post-top-itens">
      <img src="/src/assets/images/perfil.svg" alt="">
      <a href="/perfil">${escapeHtml(post.userName)}</a>
      <time class="hour">${escapeHtml(post.createdAt)}</time>
    </div>
    <div class="post-content">
      <div class="line-title line-post">
        <span class="line-number" style="background-color:${lineColor}">${hasLine ? Number(post.lineNumber) : '•'}</span>
        <p class="line"${hasLine ? ` style="color:${lineColor}"` : ''}>${hasLine ? `Linha ${Number(post.lineNumber)} - ${escapeHtml(post.lineName)}` : 'Publicação da comunidade'}</p>
        <span class="signaling post-situation post-situation-${situation}">${escapeHtml(SITUATION_LABELS[situation])}</span>
      </div>
      <p class="post-text">${escapeHtml(post.content)}</p>
      ${media ? `<div class="post-media">${media}</div>` : ''}
      <div class="like-deslike post-actions">
        ${reactionControls(post, user, returnTo)}
        <a class="comments-link" href="/comentarios?postId=${Number(post.id)}">
          <img src="/src/assets/images/coments.svg" alt="">${Number(post.commentCount) || 0}
        </a>
      </div>
    </div>
  </article>`;
}

function statusCards(lines) {
  const alerts = lines
    .filter((line) => ['warning', 'critical'].includes(line.status))
    .slice(0, 4);
  if (!alerts.length) {
    return '<p class="comment-empty-state">Não há alertas ativos no momento.</p>';
  }

  return alerts.map((line) => {
    const status = line.status;
    const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
    return `<article class="card-alert">
      <div class="top-card-alert">
        <a class="line-title" href="/line?number=${Number(line.lineNumber)}">
          <span class="line-number" style="background-color:${color}">${Number(line.lineNumber)}</span>
          <span class="line">${escapeHtml(line.line)}</span>
        </a>
        <span class="signaling post-status-${status}" data-official-line-status data-line-number="${Number(line.lineNumber)}">Status oficial: ${escapeHtml(SITUATION_LABELS[status])}</span>
      </div>
      <p class="post-text">A linha está ${escapeHtml(SITUATION_LABELS[status].toLowerCase())}.</p>
      <p class="affects"><a href="/line?number=${Number(line.lineNumber)}">Ver detalhes da linha</a></p>
    </article>`;
  }).join('');
}

export function homePage({ lines = [], posts = [], network = { lines: [], stations: [] }, user, message } = {}) {
  return layout('Home', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="home-page">
      <section class="main-left">
          ${messageBanner(message)}
          ${homeNetworkMap(network)}
          ${routePlannerMarkup()}
          ${routeSuggestionsMarkup(network)}
          ${postComposer({ lines, user, returnTo: '/' })}
      </section>
      <section class="main-right">
        <div class="alert">
          <div class="alert-top-itens">
            <div class="alert-title"><img src="/src/assets/images/alert.svg" alt=""><h3>Alertas recentes</h3></div>
            <a href="/alerts">Ver todos</a>
          </div>
          ${statusCards(lines)}
        </div>
        <div class="community">
          <div class="community-top-itens">
            <div class="community-title"><img src="/src/assets/images/community.svg" alt=""><h3>Comunidade</h3></div>
            <a href="/community">Ver todos</a>
          </div>
          ${posts.slice(0, 4).map((post) => postCard(post, user, '/')).join('') || '<p class="comment-empty-state">Ainda não há publicações.</p>'}
        </div>
      </section>
    </main>
  `);
}

export function linePage(line, lines = []) {
  const lineNumber = Number(line.lineNumber);
  const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
  const status = ['normal', 'warning', 'critical'].includes(line.status) ? line.status : 'normal';
  const statusLabels = SITUATION_LABELS;
  const statusIcon = status === 'normal' ? 'verify.svg' : 'alert.svg';
  const stations = Array.isArray(line.stations) ? line.stations : [];
  const mapAssets = {
    1: 'linha-1-azul.png',
    2: 'linha-2-verde.png',
    3: 'linha-3-vermelha.png',
    4: 'linha-4-amarela.png',
    5: 'linha-5-lilas.png',
    6: 'linha-6-laranja.png',
    7: 'linha-7-rubi.png',
    8: 'linha-8-diamante.png',
    9: 'linha-9-esmeralda.png',
    10: 'linha-10-turquesa.png',
    11: 'linha-11-coral.png',
    12: 'linha-12-safira.png',
    13: 'linha-13-jade.png',
    15: 'linha-15-prata.png',
    17: 'linha-17-ouro.png',
  };
  const mapContent = mapAssets[lineNumber]
    ? `<img class="line-map-img" src="/src/assets/images/${mapAssets[lineNumber]}" alt="Mapa da Linha ${lineNumber} - ${escapeHtml(line.line)}">`
    : `<p class="line-empty-state">O mapa da Linha ${lineNumber} ainda não está disponível.</p>`;
  const stationItems = stations.length
    ? stations.map((station, index) => `<li class="integration-item">
        <span class="line-number" style="background-color:${color}">${lineNumber}</span>
        <strong>${escapeHtml(station.name)}</strong>
        <span class="integration-line">Estação ${index + 1}</span>
      </li>`).join('')
    : '<li class="line-empty-state">Estações ainda não cadastradas para esta linha.</li>';

  const routeMetrics = {
    1: { distance: 20.2, minutes: 44 },
    2: { distance: 14.7, minutes: 26.5, duration: '~25 a 28 minutos', speed: '~31 a 33 km/h' },
    3: { distance: 22, minutes: 51 },
    4: { distance: 12.8, minutes: 20 },
    5: { distance: 20, minutes: 32 },
    6: { distance: 5.2, minutes: 20, extension: '~5,2 km (trecho atual)' },
    7: { distance: 56.8, minutes: 64 },
    8: { distance: 41.6, minutes: 61 },
    9: { distance: 37.3, minutes: 36 },
    10: { distance: 40, minutes: 61 },
    11: { distance: 50.6, minutes: 58 },
    12: { distance: 38.82, minutes: 54 },
    13: { distance: 12.2, minutes: 13 },
    15: { distance: 14.6, minutes: 34 },
    17: { distance: 6.7, minutes: 21 },
  };
  const lineDescriptions = {
    1: 'Liga Jabaquara a Tucuruvi, passando pelo centro de São Paulo. São 23 estações.',
    2: 'Corta o coração financeiro da capital passando por baixo da Avenida Paulista. Tem 14 estações e conecta a Vila Prudente à Vila Madalena.',
    3: 'Liga Corinthians-Itaquera a Palmeiras-Barra Funda, com 18 estações.',
    4: 'Liga Luz a Vila Sônia, com 11 estações.',
    5: 'Liga Capão Redondo a Chácara Klabin, com 17 estações.',
    6: 'Trecho atualmente em operação assistida entre João Paulo I e Perdizes, com seis estações.',
    7: 'Liga Palmeiras-Barra Funda a Jundiaí, com 17 estações.',
    8: 'Liga Júlio Prestes a Amador Bueno, com 23 estações.',
    9: 'Liga Osasco a Varginha, com 21 estações.',
    10: 'Liga Palmeiras-Barra Funda a Rio Grande da Serra, com 15 estações.',
    11: 'Liga Palmeiras-Barra Funda a Estudantes, com 17 estações.',
    12: 'Liga Brás a Calmon Viana, com 13 estações.',
    13: 'Liga Engenheiro Goulart ao Aeroporto de Guarulhos, com três estações.',
    15: 'Liga Vila Prudente a Jardim Colonial, com 11 estações.',
    17: 'Liga Morumbi a Congonhas e Washington Luís, com oito estações.',
  };
  const route = routeMetrics[lineNumber];
  const lineInfo = route
    ? {
        description: lineDescriptions[lineNumber] ?? `Linha ${lineNumber} - ${line.line}.`,
        extension: route.extension ?? `${route.distance.toLocaleString('pt-BR')} km`,
        duration: route.duration ?? `~${route.minutes} minutos`,
        speed: route.speed ?? `~${(route.distance * 60 / route.minutes).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km/h`,
      }
    : {
        description: `Informações detalhadas da Linha ${lineNumber} ainda não estão disponíveis.`,
        extension: 'Não informada',
        duration: 'Não informado',
        speed: 'Não informada',
      };
  return layout(`Linha ${lineNumber} - ${line.line}`, `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="line-page-main">
      <h1><span class="line-page-number" style="background-color:${color}">${lineNumber}</span><span style="color:${color}">Bem-vindo à Linha ${lineNumber} – ${escapeHtml(line.line)}!</span></h1>

      <section class="line-page-card">
        <div class="section-title">
          <img src="/src/assets/images/real-time-situation.svg" alt="">
          <h2>Situação em tempo real</h2>
        </div>
        <div class="status-grid">
          <div class="status-item">
            <img src="/src/assets/images/${statusIcon}" alt="">
            <div class="status-text-group">
              <span class="status-label">Status oficial</span>
              <strong class="status-value line-status-badge is-${status}">${escapeHtml(statusLabels[status])}</strong>
            </div>
          </div>
          <div class="status-item">
            <img src="/src/assets/images/community.svg" alt="">
            <div class="status-text-group">
              <span class="status-label">Lotação</span>
              <strong class="status-value">Sem relatos suficientes</strong>
            </div>
          </div>
          <div class="status-item">
            <img src="/src/assets/images/line-time.svg" alt="">
            <div class="status-text-group">
              <span class="status-label">Atrasos</span>
              <strong class="status-value">${status === 'warning' ? 'Com atraso' : status === 'critical' ? 'Linha paralisada' : 'Sem alertas oficiais'}</strong>
            </div>
          </div>
        </div>
      </section>

      <div class="line-content-columns">
        <div class="line-col-left">
          <section class="line-page-card">
            <div class="section-title">
              <img src="/src/assets/images/pin-blue.svg" alt="">
              <h2>Mapa da linha</h2>
            </div>
          ${mapContent}
            ${stations.length ? `<ol class="line-station-list">${stations.map((station) => `<li>${escapeHtml(station.name)}</li>`).join('')}</ol>` : ''}
          </section>
        </div>
        <div class="line-col-right">
          <section class="line-page-card">
            <div class="section-title">
              <img src="/src/assets/images/train.svg" alt="">
              <h2>Informações da linha</h2>
            </div>
            <p class="line-description"><strong>Linha ${lineNumber} - ${escapeHtml(line.line)}:</strong> ${escapeHtml(lineInfo.description)}</p>
            <div class="metrics-list">
              <div class="metric-item">
                <img src="/src/assets/images/line-route.svg" alt="">
                <div class="metric-text"><span class="metric-label">Extensão</span><strong class="metric-value">${escapeHtml(lineInfo.extension)}</strong></div>
              </div>
              <div class="metric-item">
                <img src="/src/assets/images/line-time.svg" alt="">
                <div class="metric-text"><span class="metric-label">Tempo de percurso</span><strong class="metric-value">${escapeHtml(lineInfo.duration)}</strong></div>
              </div>
              <div class="metric-item">
                <img src="/src/assets/images/line-speed.svg" alt="">
                <div class="metric-text"><span class="metric-label">Velocidade média</span><strong class="metric-value">${escapeHtml(lineInfo.speed)}</strong></div>
              </div>
            </div>
            <p class="line-info-note">Percurso de ponta a ponta; velocidade média calculada a partir da extensão e do tempo estimado.</p>
          </section>
          <section class="line-page-card">
            <div class="section-title">
              <img src="/src/assets/images/transfer.svg" alt="">
              <h2>Estações atendidas</h2>
            </div>
            <div class="integrations-grid">
              <ul class="integrations-column">${stationItems}</ul>
            </div>
          </section>
          <section class="line-page-card">
            <div class="section-title">
              <img src="/src/assets/images/info.svg" alt="">
              <h2>Informações úteis</h2>
            </div>
            <div class="useful-grid">
              <div class="useful-item">
                <img src="/src/assets/images/useful-accessibility.svg" alt="">
                <h3>Acessibilidade</h3>
                <p>Elevadores, rampas e banheiros adaptados em diversas estações</p>
              </div>
              <div class="useful-item">
                <img src="/src/assets/images/useful-clock.svg" alt="">
                <h3>Horários</h3>
                <p>Funcionamento diário das 4h40 às 00h.</p>
              </div>
              <div class="useful-item">
                <img src="/src/assets/images/useful-money.svg" alt="">
                <h3>Valor da Passagem</h3>
                <p><strong>R$ 5,40</strong> (aproximação pelo Bilhete Único)</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  `);
}

export function commentPage() {
  return layout('Comentários', `
    
    <header>
        <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="/alerts">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="/community">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>

        <section class="lines">
            <div class="lines-container">
                <div class="lines-track">


                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    </header>

    <main class="comment-page">
      <a class="back-link" href="/community"><span aria-hidden="true">←</span> Voltar à comunidade</a>
      <section class="comment-card">
        <article class="main-post">
          <div class="post-top-itens">
            <img src="/src/assets/images/perfil.svg" alt="">
            <a href="/perfil">Comunidade KeepiMov</a>
            <p class="hour">Atualização recente</p>
          </div>
          <div class="post-content">
            <p>Acompanhe aqui a conversa sobre as condições das linhas e compartilhe informações úteis para quem está viajando.</p>
            <div class="like-deslike">
              <a class="reply-link" href="/login">Entre para responder</a>
            </div>
          </div>
        </article>
        <div class="replies-title">
          <img src="/src/assets/images/coments.svg" alt="">
          <h2>Comentários</h2>
        </div>
        <article class="comment-reply">
          <div class="post-top-itens">
            <img src="/src/assets/images/perfil.svg" alt="">
            <a href="/perfil">Passageiro KeepiMov</a>
            <p class="hour">há alguns minutos</p>
          </div>
          <div class="post-content"><p>Obrigado por compartilhar. Consulte os alertas da linha antes de sair.</p></div>
        </article>
        <article class="comment-reply">
          <div class="post-top-itens">
            <img src="/src/assets/images/perfil.svg" alt="">
            <a href="/perfil">Comunidade KeepiMov</a>
            <p class="hour">há alguns minutos</p>
          </div>
          <div class="post-content"><p>Se tiver uma atualização mais recente, publique na comunidade para ajudar outros passageiros.</p></div>
        </article>
        <a class="content-button" href="/community">Ver publicações da comunidade</a>
      </section>
    </main>
    `);
}

export function commentDetailPage({ post, comments = [], lines = [], user, error, value = '', message } = {}) {
  const lineColor = /^#[\da-f]{6}$/i.test(post?.lineColor) ? post.lineColor : '#0053A0';
  const postContent = post
    ? `<article class="main-post">
        <div class="post-top-itens">
          <img src="/src/assets/images/perfil.svg" alt="">
          <a href="/perfil">${escapeHtml(post.userName)}</a>
          <p class="hour">${escapeHtml(post.createdAt)}</p>
        </div>
        <div class="post-content">
          ${post.lineNumber ? `<div class="line-title line-post">
            <span class="line-number" style="background-color:${/^#[\da-f]{6}$/i.test(post.lineColor) ? post.lineColor : '#0053A0'}">${Number(post.lineNumber)}</span>
            <p class="line" style="color:${lineColor}">Linha ${Number(post.lineNumber)} - ${escapeHtml(post.lineName)}</p>
          </div>` : ''}
          <p>${escapeHtml(post.content)}</p>
          ${post.attachments?.length ? `<div class="post-media">${postMediaMarkup(post.attachments)}</div>` : ''}
          <div class="like-deslike post-actions">
            ${reactionControls(post, user, `/comentarios?postId=${Number(post.id)}`)}
            <a class="reply-link" href="${user ? '#comment-content' : '/login'}">
              <img src="/src/assets/images/coments.svg" alt=""> Responder
            </a>
          </div>
        </div>
      </article>`
    : '<p class="comment-empty-state">Ainda não há publicações para comentar.</p>';

  const commentItems = comments.map((comment) => `
    <article class="post comment-reply${comment.status === 'pending' ? ' is-pending' : ''}">
      <div class="post-top-itens">
        <img src="/src/assets/images/perfil.svg" alt="">
        <a href="/perfil">${escapeHtml(comment.userName)}</a>
        <p class="hour">${escapeHtml(comment.createdAt)}</p>
      </div>
      <div class="post-content">
        <p>${escapeHtml(comment.content)}</p>
        ${comment.status === 'pending' ? '<span class="comment-pending-note">Aguardando revisão do administrador</span>' : ''}
      </div>
    </article>
  `).join('');

  const commentForm = post
    ? user
      ? `<form class="comment-form" method="POST" action="/comentarios">
          <input type="hidden" name="postId" value="${Number(post.id)}">
          <div class="reply-box">
            <img class="reply-avatar" src="/src/assets/images/perfil.svg" alt="">
            <div class="reply-form">
              <label for="comment-content">Escreva seu comentário</label>
              <div class="textarea-container">
                <textarea id="comment-content" name="content" maxlength="500" required data-auto-grow>${escapeHtml(value)}</textarea>
                <span class="char-counter" data-char-counter>0/500</span>
              </div>
              <p class="comment-form-hint">Seu comentário ficará visível após a revisão do administrador.</p>
              <div class="share-footer-actions">
                <button class="btn-publish" type="submit"><img src="/src/assets/images/publish.svg" alt="">PUBLICAR</button>
              </div>
            </div>
          </div>
        </form>`
      : '<p class="comment-login-note">Faça <a href="/login">login</a> para comentar nesta publicação.</p>'
    : '';

  return layout('Comentários', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="comment-page">
      <a class="back-link" href="/community"><span aria-hidden="true">←</span> Voltar à comunidade</a>
      <section class="comment-card">
        ${message === 'created' ? '<p class="comment-success" role="status">Comentário enviado para revisão.</p>' : ''}
        ${message === 'reaction-updated' ? '<p class="comment-success" role="status">Sua reação foi atualizada.</p>' : ''}
        ${error ? `<p class="comment-error" role="alert">${escapeHtml(error)}</p>` : ''}
        ${postContent}
        <div class="replies-title">
          <img src="/src/assets/images/coments.svg" alt="">
          <h3>Comentários (${comments.length})</h3>
        </div>
        <div class="replies">${commentItems || '<p class="comment-empty-state">Ainda não há comentários aprovados nesta publicação.</p>'}</div>
        ${commentForm}
      </section>
    </main>
  `);
}

function profileSummary(user) {
  const name = escapeHtml(user ? user.name : 'Visitante');
  return `<section class="perfil-topo">
    <div class="avatar"><img src="/src/assets/images/perfil.svg" alt=""></div>
    <div class="boas-vindas"><p>Bem-vindo,</p><h1>${name}</h1></div>
    <ul class="numeros">
      <li><img src="/src/assets/images/verify.svg" alt=""><strong>—</strong>Posts confirmados</li>
      <li><img src="/src/assets/images/bookmark.svg" alt=""><strong>—</strong>Rotas salvas</li>
      <li><img src="/src/assets/images/community.svg" alt=""><strong>—</strong>Comunidade</li>
    </ul>
  </section>`;
}

export function profilePage(user) {
  const profileName = escapeHtml(user ? user.name : 'Visitante');
  const profileEmail = user ? escapeHtml(user.email) : '';
  return layout('Perfil', `
    <header>
         <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>

        <section class="lines">
            <div class="lines-container">
                <div class="lines-track">


                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    </header>

    <main class="perfil">
      ${profileSummary(user)}
      ${user ? '' : '<p class="profile-login-note">Faça <a href="/login">login</a> para acessar suas informações pessoais.</p>'}
      <section class="perfil-card">
        <nav class="abas" aria-label="Seções do perfil">
          <a class="aba" href="/perfil" aria-current="page">Perfil</a>
          <a class="aba" href="/perfil/rotas">Rotas salvas</a>
          <a class="aba" href="/perfil/posts">Post</a>
        </nav>
        <section class="painel">
          <div class="perfil-info">
          <section>
            <h2>Informações</h2>
            <div class="info-item"><p class="info-rotulo">Localização</p><p class="info-valor">Não informada</p></div>
            <div class="info-item"><p class="info-rotulo">Membro desde</p><p class="info-valor">${user?.createdAt ? escapeHtml(new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(new Date(user.createdAt))) : 'Não informado'}</p></div>
            <div class="info-item"><p class="info-rotulo">Email</p><p class="info-valor">${profileEmail || 'Entre para ver suas informações'}</p></div>
          </section>
          <section>
            <h2>Sobre mim</h2>
            <p>Este espaço reúne suas informações e atividades na comunidade KeepiMov.</p>
          </section>
          </div>
          ${user ? '<form class="profile-logout" method="POST" action="/logout"><button class="content-button" type="submit">Sair da conta</button></form>' : ''}
        </section>
      </section>
    </main>
    `);
}

export function profilePostsPage(user, lines = [], posts = []) {
  const postCards = posts.map((post) => postCard(post, user, '/perfil/posts')).join('');
  return layout('Perfil', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="perfil">
      ${profileSummary(user)}
      <section class="perfil-card">
        <nav class="abas" aria-label="Seções do perfil">
          <a class="aba" href="/perfil">Perfil</a>
          <a class="aba" href="/perfil/rotas">Rotas salvas</a>
          <a class="aba" href="/perfil/posts" aria-current="page">Post</a>
        </nav>
        <section class="painel">
          <div class="painel-post">
            <div class="post-coluna">
              <div class="community-title">
                <img src="/src/assets/images/community.svg" alt="">
                <h3>Meus Posts</h3>
              </div>
              <div class="posts">
                ${user ? postCards || '<p class="comment-empty-state">Você ainda não publicou atualizações.</p>' : '<p class="profile-login-note">Faça <a href="/login">login</a> para ver suas publicações.</p>'}
              </div>
            </div>
          </div>
        </section>
      </section>
      <aside class="profile-alerts">
          <div class="alert">
            <div class="alert-top-itens">
              <div class="alert-title"><img src="/src/assets/images/alert.svg" alt=""><h3>Alertas recentes</h3></div>
              <a href="/alerts">Ver todos</a>
            </div>
            ${statusCards(lines)}
          </div>
      </aside>
    </main>
  `);
}

export function profileRoutesPage(user, lines = []) {
  const routes = ['Casa → Trabalho', 'Casa → Centro', 'Casa → Estudos'];
  const routeCards = routes.map((route) => `
    <article class="suggested-card profile-route-card">
      <div class="route-local-save"><h3>${route}</h3><img src="/src/assets/images/bookmark.svg" alt=""></div>
      <div class="line-route-suggested">
        <span class="line-number" style="background-color:#004B87">1</span>
        <img src="/src/assets/images/arrow-black.svg" alt="">
        <span class="line-number three">3</span>
      </div>
      <div class="route-details">
        <div class="transfer"><img src="/src/assets/images/transfer.svg" alt=""><p>1 transferência</p></div>
        <div class="transfer"><img src="/src/assets/images/clock.svg" alt=""><p>30 min</p></div>
      </div>
      <a class="route-button-seggested" href="/map">Ver rota <img src="/src/assets/images/vector.svg" alt=""></a>
    </article>
  `).join('');

  return layout('Perfil', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="perfil">
      ${profileSummary(user)}
      <section class="perfil-card">
        <nav class="abas" aria-label="Seções do perfil">
          <a class="aba" href="/perfil">Perfil</a>
          <a class="aba" href="/perfil/rotas" aria-current="page">Rotas salvas</a>
          <a class="aba" href="/perfil/posts">Post</a>
        </nav>
        <section class="painel">
          <div class="save-routes-tittle">
            <img src="/src/assets/images/bookmark.svg" alt="">
            <h2>Rotas salvas</h2>
          </div>
          <p class="profile-demo-note">Exemplos visuais; o salvamento de rotas ainda não está integrado.</p>
          <div class="rotas">${routeCards}</div>
        </section>
      </section>
    </main>
  `);
}

export function forgotPasswordPage({ lines = [] } = {}) {
  return layout('Esqueceu a senha', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="container-login">
      <section class="login-card">
        <div class="login-form-area">
          <h2 class="title-login">Esqueceu a senha?</h2>
          <p class="form-notice" role="status">A recuperação por email ainda não está configurada.</p>
          <form class="login-form">
            <div class="form-group">
              <label for="recovery-email">E-mail de cadastro</label>
              <input type="email" id="recovery-email" name="email" placeholder="Digite seu e-mail" disabled>
            </div>
            <div class="form-group">
              <label for="confirmar-email">Confirmar e-mail</label>
              <input type="email" id="confirmar-email" name="confirmar-email" placeholder="Confirme seu e-mail" disabled>
            </div>
            <button type="button" class="botao-enviar" disabled>Enviar</button>
          </form>
          <p class="login-link"><a href="/login">Voltar ao login</a></p>
        </div>
      </section>
    </main>
  `, { bodyClass: 'forgot-password-page' });
}

export function faqPage() {
  return layout('Perguntas frequentes', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Ajuda</p><h1>Perguntas frequentes</h1><p>Informações para usar o KeepiMov.</p></section>
      <section class="content-card faq-list">
        <details><summary>Como encontro uma linha?</summary><p>Digite o número ou o nome da linha na busca do cabeçalho e escolha uma sugestão para abrir os detalhes.</p></details>
        <details><summary>Onde vejo avisos de operação?</summary><p>Acesse a página de <a href="/alerts">alertas</a> para consultar as informações publicadas.</p></details>
        <details><summary>Como participo da comunidade?</summary><p>Entre na sua conta e visite a <a href="/community">comunidade</a> para acompanhar as publicações.</p></details>
      </section>
    </main>
  `);
}

export function termsPage() {
  return layout('Termos de uso', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading">
        <p class="content-eyebrow">KeepiMov</p>
        <h1>Termos de uso</h1>
        <p>Última atualização: 26 de novembro de 2026</p>
      </section>
      <section class="content-card legal-copy">
        <p>Ao acessar ou usar o KeepiMov, você concorda com estes termos. Se não concordar, não use os recursos que exigem uma conta.</p>

        <h2>1. Sobre o serviço</h2>
        <p>O KeepiMov reúne informações sobre linhas de transporte, oferece ferramentas de consulta e planejamento de rotas e permite que passageiros publiquem relatos, comentários e reações. O serviço é independente e não representa o Metrô de São Paulo nem as operadoras de transporte.</p>

        <h2>2. Informações de transporte</h2>
        <p>Os status, alertas, rotas e relatos podem estar incompletos, atrasados ou desatualizados. O planejador depende das linhas e estações cadastradas no sistema. Antes de viajar ou tomar uma decisão importante, confirme as informações nos canais oficiais das operadoras. O KeepiMov não garante a continuidade do serviço, a exatidão dos relatos nem a disponibilidade de uma rota.</p>

        <h2>3. Conta e segurança</h2>
        <p>Para publicar e reagir, é necessário criar uma conta com informações corretas. Você é responsável por manter suas credenciais em sigilo e pelas atividades realizadas na sua conta. Avise a equipe responsável pelo projeto se suspeitar de uso não autorizado.</p>

        <h2>4. Publicações e comentários</h2>
        <p>Você mantém os direitos sobre o conteúdo que cria. Ao enviar texto, foto ou vídeo, autoriza o KeepiMov, de forma não exclusiva e limitada à operação do serviço, a armazenar, reproduzir e exibir esse material nas páginas da plataforma. Publicações e anexos da comunidade podem ficar visíveis publicamente, associados ao nome exibido da sua conta.</p>
        <p>Publique apenas conteúdo que tenha direito de compartilhar. Não inclua dados pessoais de terceiros sem autorização, nem conteúdo ilegal, ameaçador, discriminatório, enganoso, abusivo, spam ou que viole direitos autorais e de imagem. Comentários podem passar por verificação. A equipe responsável pode editar ou remover publicações e anexos e restringir contas que violem estes termos.</p>

        <h2>5. Uso responsável</h2>
        <p>Não tente comprometer a segurança ou o funcionamento do site, acessar contas ou dados de outras pessoas, automatizar ações de forma abusiva ou usar o serviço para fins ilícitos. Não use relatos para se passar por uma operadora ou por uma fonte oficial.</p>

        <h2>6. Disponibilidade e alterações</h2>
        <p>Recursos podem ser corrigidos, alterados ou ficar temporariamente indisponíveis para manutenção ou por limitações técnicas. Estes termos também podem ser atualizados; a data no início da página indica a revisão mais recente.</p>

        <h2>7. Privacidade e contato</h2>
        <p>O tratamento de dados é explicado na <a href="/policy&amp;terms">Política de privacidade</a>. Para dúvidas ou solicitações, procure a equipe responsável pelo KeepiMov pelos canais oficiais do projeto. Estes termos não limitam direitos que a legislação aplicável assegura a você.</p>
      </section>
    </main>
  `);
}

export function privacyPage() {
  return layout('Política de privacidade', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading">
        <p class="content-eyebrow">Seus dados</p>
        <h1>Política de privacidade</h1>
        <p>Última atualização: 26 de novembro de 2026</p>
      </section>
      <section class="content-card legal-copy">
        <p>Esta política descreve como o KeepiMov trata informações ao oferecer páginas de linhas, planejamento de rotas e recursos de comunidade. O projeto é independente; o responsável pelo serviço é a equipe que mantém o KeepiMov.</p>

        <h2>1. Informações tratadas</h2>
        <p><strong>Conta:</strong> nome, email e credencial de acesso. A senha é armazenada como um hash, não como texto legível.</p>
        <p><strong>Atividade na comunidade:</strong> publicações, linha e situação selecionadas, comentários, reações, anexos enviados e datas associadas. Esse conteúdo é necessário para exibir a comunidade, contar interações e realizar moderação.</p>
        <p><strong>Uso do planejador:</strong> estação de origem e destino informadas por você para calcular uma rota. A interface atual não solicita sua localização por GPS.</p>
        <p><strong>Sessão e preferências:</strong> um cookie técnico mantém sua sessão autenticada, com validade configurada de até sete dias. A preferência de tema claro ou escuro é salva no armazenamento local do navegador.</p>

        <h2>2. Como usamos as informações</h2>
        <p>Usamos os dados para criar e proteger contas, manter sessões, apresentar linhas e rotas, publicar conteúdo, registrar reações e comentários, verificar relatos e responder a problemas de segurança ou funcionamento.</p>

        <h2>3. Conteúdo público</h2>
        <p>Publicações da comunidade e seus anexos podem ser vistos por qualquer visitante e aparecem associados ao nome exibido da conta. Comentários verificados podem ser exibidos na página da publicação; comentários pendentes ficam disponíveis para o autor e para a moderação. Evite publicar informações pessoais suas ou de outras pessoas em textos, fotos e vídeos.</p>

        <h2>4. Cookies, armazenamento local e serviços externos</h2>
        <p>O cookie de sessão é usado para autenticação e configurado como HttpOnly e SameSite=Lax. O tema escolhido é guardado localmente no seu navegador e não é necessário para autenticar você. As páginas carregam fontes do Google Fonts; ao solicitar essas fontes, seu navegador se conecta à infraestrutura do Google, sujeita às políticas desse serviço.</p>

        <h2>5. Compartilhamento</h2>
        <p>O conteúdo público é compartilhado dentro do próprio serviço. A equipe responsável pode acessar dados necessários para administrar contas, moderar conteúdo e manter a plataforma. A aplicação atual não possui recurso de venda de dados pessoais nem publicidade direcionada. A infraestrutura de hospedagem e banco de dados também processa informações para manter o serviço funcionando.</p>

        <h2>6. Conservação e segurança</h2>
        <p>Os dados são mantidos enquanto necessários às finalidades descritas, à moderação e ao cumprimento de obrigações aplicáveis. Publicações e comentários permanecem no sistema até serem removidos pela equipe responsável. Adotamos medidas técnicas para proteger contas e dados, mas nenhum serviço conectado à internet pode garantir segurança absoluta.</p>

        <h2>7. Seus direitos e solicitações</h2>
        <p>Você pode solicitar informações sobre o tratamento, acesso, correção ou exclusão de dados pessoais, observadas as obrigações legais e os registros necessários à segurança. Procure a equipe responsável pelo KeepiMov pelos canais oficiais do projeto e informe o email da conta e o pedido desejado. A aplicação ainda não possui um formulário específico de privacidade.</p>

        <h2>8. Atualizações desta política</h2>
        <p>Esta política pode mudar quando o serviço ou suas práticas forem alterados. A data no início da página indica a revisão mais recente. Se houver uma mudança relevante, a equipe deve atualizar este texto antes de aplicá-la.</p>
      </section>
    </main>
  `);
}

export function aboutPage() {
  return layout('Sobre nós', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading">
        <p class="content-eyebrow">Mobilidade e comunidade</p>
        <h1>Sobre o KeepiMov</h1>
        <p>Informação sobre a rede e relatos de quem está viajando.</p>
      </section>
      <section class="content-card legal-copy">
        <h2>Um apoio para a viagem</h2>
        <p>O KeepiMov é um projeto digital independente criado para reunir informações sobre linhas de transporte de São Paulo e facilitar o planejamento de deslocamentos. A plataforma combina dados cadastrados sobre linhas e estações com atualizações compartilhadas pela comunidade.</p>

        <h2>O que você pode fazer</h2>
        <p>Consulte o status das linhas e alertas, explore as estações cadastradas, planeje um trajeto e acompanhe publicações de passageiros. Com uma conta, você também pode compartilhar um relato com texto, foto ou vídeo, comentar e reagir às publicações.</p>

        <h2>Um projeto independente</h2>
        <p>O KeepiMov não é um canal oficial do Metrô de São Paulo nem das operadoras. Os status e relatos podem não refletir a situação mais recente; para decisões de viagem, confirme sempre os avisos nos canais oficiais do transporte.</p>

        <p>Conheça a <a href="/map">rede cadastrada</a> ou participe da <a href="/community">comunidade</a>.</p>
      </section>
    </main>
  `);
}

export function mapPage(network = { lines: [], stations: [] }) {
  const lines = network.lines ?? [];
  const lineTracks = lines.map((line) => {
    const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
    const status = SITUATION_LABELS[line.status] ? line.status : 'normal';
    return `<article class="network-line-card" data-line-number="${Number(line.lineNumber)}">
      <header class="network-line-heading">
        <span class="network-line-number" style="--line-color:${color}">${Number(line.lineNumber)}</span>
        <div><h2>Linha ${Number(line.lineNumber)} - ${escapeHtml(line.name)}</h2>
          <span class="post-status post-status-${status}">${escapeHtml(SITUATION_LABELS[status])}</span>
        </div>
        <a href="/line?number=${Number(line.lineNumber)}">Detalhes</a>
      </header>
      ${line.stations.length
        ? `<ol class="network-station-track">${line.stations.map((station) => `
            <li><button type="button" data-map-station="${Number(station.id)}" data-station-name="${escapeHtml(station.name)}">${escapeHtml(station.name)}</button></li>
          `).join('')}</ol>`
        : '<p class="comment-empty-state">Esta linha ainda não possui estações cadastradas.</p>'}
    </article>`;
  }).join('');
  return layout('Mapa', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Rede de transporte</p><h1>Mapa das linhas</h1><p>Diagrama demonstrativo com nomes de estações reais e conexões ilustrativas. Clique em uma estação para adicioná-la ao planejador.</p></section>
      ${routePlannerMarkup()}
      <section class="network-map" aria-label="Diagrama da rede">
        ${lineTracks || '<p class="comment-empty-state">Nenhuma linha cadastrada.</p>'}
        ${network.stations?.length ? '' : '<p class="comment-empty-state">O mapa aguarda o cadastro de estações e suas conexões.</p>'}
      </section>
    </main>
  `);
}

export function communityFeedPage({ posts = [], lines = [], user, message } = {}) {
  return layout('Comunidade', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="community-feed-page">
      <section class="main-left">
        ${messageBanner(message)}
        <div class="community-title"><img src="/src/assets/images/community.svg" alt=""><h3>Comunidade</h3></div>
        ${postComposer({ lines, user })}
        <div class="community-feed" aria-label="Publicações da comunidade">
          ${posts.map((post) => postCard(post, user)).join('') || '<p class="comment-empty-state">Ainda não há publicações na comunidade.</p>'}
        </div>
      </section>
      <section class="main-right">
        <div class="alert">
          <div class="alert-top-itens">
            <div class="alert-title"><img src="/src/assets/images/alert.svg" alt=""><h3>Alertas recentes</h3></div>
            <a href="/alerts">Ver todos</a>
          </div>
          ${statusCards(lines)}
        </div>
      </section>
    </main>
  `);
}

export function communityPage() {
  return layout('Comunidade', `
    <header>
        <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>

        <section class="lines">
            <div class="lines-container">
                <div class="lines-track">


                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    </header>

    <main>

        <section class="main-left">
            <div class="community-title">
                <img src="/src/assets/images/community.svg" alt="icone de alerta vermelho">
                <h3>Comunidade</h3>
            </div>

            <div class="page-community">

            </div>

            <div class="share-update">

                <div class="share-update-title">
                    <img src="/src/assets/images/add-balloon.svg"
                        alt="Ícone de um balão de conversa com um sinal de mais">
                    <div class="text-top-update">
                        <h3>Compartilhe uma atualização</h3>
                        <p>Ajude outros usuários a se manterem informados sobre o metrô!</p>
                    </div>
                </div>


                <div class="share-selectors-row">
                    <div class="select-group">
                        <label for="wich-line">Sobre qual linha você está falando?</label>
                        <select class="wich-line" id="wich-line">
                            <option value="">Selecione a linha...</option>
                            <option value="">Linha 1 - Azul</option>
                            <option value="">Linha 2 - Verde</option>
                            <option value="">Linha 3 - Vermelha</option>
                            <option value="">Linha 4 - Amarela</option>
                            <option value="">Linha 5 - Lilás</option>
                            <option value="">Linha 6 - Laranja</option>
                            <option value="">Linha 7 - Rubi</option>
                            <option value="">Linha 8 - Diamante</option>
                            <option value="">Linha 9 - Esmeralda</option>
                            <option value="">Linha 10 - Turquesa</option>
                            <option value="">Linha 11 - Coral</option>
                            <option value="">Linha 12 - Safira</option>
                            <option value="">Linha 13 - Jade</option>
                            <option value="">Linha 15 - Prata</option>
                            <option value="">Linha 17 - Ouro</option>
                        </select>
                    </div>

                    <div class="select-group">
                        <label for="situation-line">Qual é a situação?</label>
                        <select class="situation-line" id="situation-line">
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                            <option value="">Selecione a situação...</option>
                        </select>
                    </div>
                </div>

                <div class="textarea-container">
                    <textarea placeholder="Conte o que está acontecendo na estação trem ou linha..."></textarea>
                    <span class="char-counter">0/500</span>
                </div>

                <div class="share-footer-actions">
                    <div class="media-buttons">
                        <button type="button" class="btn-media">
                            <img src="/src/assets/images/foto.svg" alt="Ícone de imagem/galeria para adicionar foto">
                            Adicionar foto
                        </button>
                        <button type="button" class="btn-media">
                            <img src="/src/assets/images/video.svg"
                                alt="Ícone de câmera de vídeo para adicionar vídeo">
                            Adicionar vídeo
                        </button>
                    </div>

                    <button type="button" class="btn-publish">
                        <img src="/src/assets/images/publish.svg" alt="Ícone de avião de papel para publicar">
                        PUBLICAR
                    </button>
                </div>
            </div>

            <div class="post">

                <div class="post-top-itens">
                    <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                    <a href="">user_67</a>
                    <p class="hour">16:45</p>
                </div>
                <div class="post-content">

                    <div class="line-title line-post">
                        <div class="line-number ">
                            4
                        </div>
                        <p class="line">Linha 5 - Lilas</p>
                    </div>
                    <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                        como se mexer aqui.</p>
                    <div class="like-deslike">
                        <div class="like-deslike">
                            <label class="like">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                    alt="icone de curtir">
                                12
                            </label>

                            <label class="deslike">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/deslike-red.svg"
                                    alt="icone de não curtir">
                                3
                            </label>

                            <a href="/comentarios" class="comments-link">
                                <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                2,4K
                            </a>

                        </div>
                    </div>
                </div>

            </div>
            <div class="post">

                <div class="post-top-itens">
                    <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                    <a href="">user_67</a>
                    <p class="hour">16:45</p>
                </div>
                <div class="post-content">

                    <div class="line-title line-post">
                        <div class="line-number ">
                            4
                        </div>
                        <p class="line">Linha 5 - Lilas</p>
                    </div>
                    <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                        como se mexer aqui.</p>
                    <div class="like-deslike">
                        <div class="like-deslike">
                            <label class="like">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                    alt="icone de curtir">
                                12
                            </label>

                            <label class="deslike">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/deslike-red.svg"
                                    alt="icone de não curtir">
                                3
                            </label>

                            <a href="/comentarios" class="comments-link">
                                <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                2,4K
                            </a>

                        </div>
                    </div>
                </div>

            </div>
            <div class="post">

                <div class="post-top-itens">
                    <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                    <a href="">user_67</a>
                    <p class="hour">16:45</p>
                </div>
                <div class="post-content">

                    <div class="line-title line-post">
                        <div class="line-number ">
                            4
                        </div>
                        <p class="line">Linha 5 - Lilas</p>
                    </div>
                    <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                        como se mexer aqui.</p>
                    <div class="like-deslike">
                        <div class="like-deslike">
                            <label class="like">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                    alt="icone de curtir">
                                12
                            </label>

                            <label class="deslike">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/deslike-red.svg"
                                    alt="icone de não curtir">
                                3
                            </label>

                            <a href="/comentarios" class="comments-link">
                                <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                2,4K
                            </a>

                        </div>
                    </div>
                </div>

            </div>
            <div class="post">

                <div class="post-top-itens">
                    <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                    <a href="">user_67</a>
                    <p class="hour">16:45</p>
                </div>
                <div class="post-content">

                    <div class="line-title line-post">
                        <div class="line-number ">
                            4
                        </div>
                        <p class="line">Linha 5 - Lilas</p>
                    </div>
                    <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                        como se mexer aqui.</p>
                    <div class="like-deslike">
                        <div class="like-deslike">
                            <label class="like">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                    alt="icone de curtir">
                                12
                            </label>

                            <label class="deslike">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/deslike-red.svg"
                                    alt="icone de não curtir">
                                3
                            </label>

                            <a href="/comentarios" class="comments-link">
                                <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                2,4K
                            </a>

                        </div>
                    </div>
                </div>

            </div>
            <div class="post">

                <div class="post-top-itens">
                    <img src="/src/assets/images/perfil.svg" alt=" icone perfil">
                    <a href="">user_67</a>
                    <p class="hour">16:45</p>
                </div>
                <div class="post-content">

                    <div class="line-title line-post">
                        <div class="line-number ">
                            4
                        </div>
                        <p class="line">Linha 5 - Lilas</p>
                    </div>
                    <p>Estou na linha lilas na estação largo treze e o metro não anda de tão lotado que tá, não tem
                        como se mexer aqui.</p>
                    <div class="like-deslike">
                        <div class="like-deslike">
                            <label class="like">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/like-blue.svg"
                                    alt="icone de curtir">
                                12
                            </label>

                            <label class="deslike">
                                <input type="checkbox">
                                <img style="background-color: transparent;" src="/src/assets/images/deslike-red.svg"
                                    alt="icone de não curtir">
                                3
                            </label>

                            <a href="/comentarios" class="comments-link">
                                <img src="/src/assets/images/coments.svg" alt="icone comentários">
                                2,4K
                            </a>

                        </div>
                    </div>
                </div>

            </div>

            
        </section>

        <section class="main-right">
            <div class="alert" style="margin-top: 80px;">
            <div class="alert-top-itens">
                <div class="alert-title">
                    <img src="/src/assets/images/alert.svg" alt="icone de alerta vermelho">
                    <h3>Alertas recentes</h3>
                </div>
                <a href="/alerts">Ver todos</a>
            </div>

            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
            <div class="card-alert">
                <div class="top-card-alert">
                    <div class="line-title">
                        <div class="line-number" style="color: #231F20;">
                            4
                        </div>
                        <p class="line">Linha 4 - Amarela</p>
                        <p class="hour">16:45</p>
                    </div>
                    <div class="signaling">
                        Interrupção
                    </div>
                </div>
                <p class="post-text">Atraso de 8 minutos entre Pinheiros e Faria Lima com isso estação está
                    começando a ficar mais
                    lotada.</p>
                <p class="affects">Afeta : Taboão da Serra → Faria Lima</p>
            </div>
        </div>
        </section>

    </main>
    `);
}

export function alertsPage(lines = []) {
  const statusLabels = { normal: 'Normal', warning: 'Com atraso', critical: 'Paralisada' };
  const statusColors = { normal: '#28a745', warning: '#ffc107', critical: '#dc3545' };
  const overviewRows = lines.map((line) => {
    const lineNumber = Number(line.lineNumber);
    const status = Object.hasOwn(statusLabels, line.status) ? line.status : 'normal';
    const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';

    return `<div class="status-row" data-line-number="${lineNumber}">
      <div class="line-info-group">
        <span class="line-number" style="background-color: ${color}${lineNumber === 4 ? '; color: #231F20' : ''}">${lineNumber}</span>
        <span class="line-name">Linha ${lineNumber} - ${escapeHtml(line.line)}</span>
      </div>
      <div class="line-status line-status-${status}">
        <span class="status-dot" style="background-color: ${statusColors[status]}"></span>
        <span class="status-text">${statusLabels[status]}</span>
      </div>
    </div>`;
  }).join('');

  return layout('Alertas', `
    
    <header>
        <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>

        <section class="lines">
            <div class="lines-container">
                <div class="lines-track">


                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #004B87;">1</span>
                        <div class="line-info">
                            <span class="line-name">Linha 1 - Azul</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #008060;">2</span>
                        <div class="line-info">
                            <span class="line-name">Linha 2 - Verde</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #EE3E33;">3</span>
                        <div class="line-info">
                            <span class="line-name">Linha 3 - Vermelha</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #ffc107;"></span>
                                <span class="status-text">Velocidade Reduzida</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #FFDE00; color: #231F20;">4</span>
                        <div class="line-info">
                            <span class="line-name">Linha 4 - Amarela</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7A3FA3;">5</span>
                        <div class="line-info">
                            <span class="line-name">Linha 5 - Lilás</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #dc3545;"></span>
                                <span class="status-text">Paralisada</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F7931E;">6</span>
                        <div class="line-info">
                            <span class="line-name">Linha 6 - Laranja</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9A145C;">7</span>
                        <div class="line-info">
                            <span class="line-name">Linha 7 - Rubi</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9C9E9F;">8</span>
                        <div class="line-info">
                            <span class="line-name">Linha 8 - Diamante</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A9A5;">9</span>
                        <div class="line-info">
                            <span class="line-name">Linha 9 - Esmeralda</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #007681;">10</span>
                        <div class="line-info">
                            <span class="line-name">Linha 10 - Turquesa</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #F37032;">11</span>
                        <div class="line-info">
                            <span class="line-name">Linha 11 - Coral</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #0B3A70;">12</span>
                        <div class="line-info">
                            <span class="line-name">Linha 12 - Safira</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #00A859;">13</span>
                        <div class="line-info">
                            <span class="line-name">Linha 13 - Jade</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #7D8285;">15</span>
                        <div class="line-info">
                            <span class="line-name">Linha 15 - Prata</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>

                    <a class="line-card" href="/alerts">
                        <span class="circulo-numero" style="background-color: #9D8A4E;">17</span>
                        <div class="line-info">
                            <span class="line-name">Linha 17 - Ouro</span>
                            <div class="line-status">
                                <span class="status-dot" style="background-color: #28a745;"></span>
                                <span class="status-text">Normal</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    </header>

    <main class="alerts-dashboard">
        <section class="main-left">
            <div class="alert-title">
                <img src="/src/assets/images/alert.svg" alt="icone de alerta vermelho">
                <h2>Alertas Recentes</h2>
            </div>

           <div class="alerts-grid">
                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Operação normalizada na Linha 2 - Verde</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-1">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-1" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 2 - Verde</h3>
                        <p class="alert-description">Operação normalizada na Linha 2 - Verde</p>
                        <h5>Ocorrência e Impacto Operacional</h5>
                        <p class="detail-info">O incidente teve início por volta das 7h15, período de pico da manhã,
                            quando uma oscilação na rede de energia auxiliar comprometeu temporariamente a comunicação
                            entre o centro de controle operacional e os trens que trafegavam no trecho subterrâneo. Como
                            medida de segurança para evitar aproximações indesejadas e garantir a integridade dos
                            usuários, os trens passaram a circular com velocidade reduzida e intervalos maiores entre as
                            estações Vila Madalena e Vila Prudente.</p>
                        <h5>Retorno à Normalidade</h5>
                        <p class="detail-info">Por volta das 10h00, o Metrô emitiu um comunicado oficial informando que os intervalos entre
                            os trens haviam retornado à média padrão da linha. A situação nos terminais de integração
                            estabilizou-se rapidamente, e o fluxo de passageiros flui sem retenções desde então. A
                            companhia reforçou que o sistema de sinalização passará por uma verificação preventiva
                            adicional durante a próxima madrugada para garantir a estabilidade contínua da operação.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-1"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-critico">Atraso Crítico</span>
                        <span class="time-alerts">Há 12 min</span>
                    </div>
                    <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-5">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-5" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-critico">Atraso Crítico</span>
                            <span class="time-alerts">Há 12 min</span>
                        </div>
                        <h3>Linha 3 - Vermelha</h3>
                        <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-5"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-alerta">Velocidade Reduzida</span>
                        <span class="time-alerts">Há 15 min</span>
                    </div>
                    <p class="alert-description">Lentidão e maior tempo de parada na Estação Luz</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-2">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-2" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-alerta">Velocidade Reduzida</span>
                            <span class="time-alerts">Há 15 min</span>
                        </div>
                        <h3>Estação Luz</h3>
                        <p class="alert-description">Lentidão e maior tempo de parada na Estação Luz</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-2"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-3">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-3" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 4 - Amarela</h3>
                        <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-3"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-critico">Atraso Crítico</span>
                        <span class="time-alerts">Há 12 min</span>
                    </div>
                    <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-5">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-5" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-critico">Atraso Crítico</span>
                            <span class="time-alerts">Há 12 min</span>
                        </div>
                        <h3>Linha 3 - Vermelha</h3>
                        <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-5"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Operação normalizada na Linha 2 - Verde</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-4">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-4" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 2 - Verde</h3>
                        <p class="alert-description">Operação normalizada na Linha 2 - Verde</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-4"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-3">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-3" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 4 - Amarela</h3>
                        <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-3"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-critico">Atraso Crítico</span>
                        <span class="time-alerts">Há 12 min</span>
                    </div>
                    <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-5">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-5" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-critico">Atraso Crítico</span>
                            <span class="time-alerts">Há 12 min</span>
                        </div>
                        <h3>Linha 3 - Vermelha</h3>
                        <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-5"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-alerta">Velocidade Reduzida</span>
                        <span class="time-alerts">Há 15 min</span>
                    </div>
                    <p class="alert-description">Lentidão e maior tempo de parada na Estação Luz</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-6">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-6" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-alerta">Velocidade Reduzida</span>
                            <span class="time-alerts">Há 15 min</span>
                        </div>
                        <h3>Estação Luz</h3>
                        <p class="alert-description">Lentidão e maior tempo de parada na Estação Luz</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-6"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-3">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-3" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 4 - Amarela</h3>
                        <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-3"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                 <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-critico">Atraso Crítico</span>
                        <span class="time-alerts">Há 12 min</span>
                    </div>
                    <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-5">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-5" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-critico">Atraso Crítico</span>
                            <span class="time-alerts">Há 12 min</span>
                        </div>
                        <h3>Linha 3 - Vermelha</h3>
                        <p class="alert-description">Falha técnica na linha 3 Vermelha Estações Brás e Sé</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-5"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>

                <div class="recents-alerts-card">
                    <div class="top-card-page-alerts">
                        <span class="incident status-normal">Serviço Normal</span>
                        <span class="time-alerts">Há 5 min</span>
                    </div>
                    <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                    <div class="verified-tag">
                        <img src="/src/assets/images/verify.svg" alt="">
                        <span>Verificado por 12 pessoas</span>
                    </div>
                    <div class="card-actions">
                        <button type="button" class="btn-details" popovertarget="alerta-detalhes-7">Ver
                            Detalhes</button>
                        <a href="/community" class="btn-att">Reportar Atualização</a>
                    </div>

                    <div id="alerta-detalhes-7" popover class="details-popover">
                        <div class="top-card-page-alerts">
                            <span class="incident status-normal">Serviço Normal</span>
                            <span class="time-alerts">Há 5 min</span>
                        </div>
                        <h3>Linha 4 - Amarela</h3>
                        <p class="alert-description">Circulação totalmente normalizada na Linha 4-Amarela</p>
                        <p class="detail-info">Aqui entram as informações extras deste alerta.</p>
                        <div class="verified-tag">
                            <img src="/src/assets/images/verify.svg" alt="">
                            <span>Verificado por 12 pessoas</span>
                        </div>
                        <button type="button" class="btn-close" popovertarget="alerta-detalhes-7"
                            popovertargetaction="hide">Fechar</button>
                    </div>
                </div>
            </div>
        </section>

        <section class="main-right">
            <div class="network-status-card">
                <div class="status-header">
                    <h3>Status da Rede - Visão Geral</h3>
                </div>

                <div class="status-table">
                    <div class="status-table-header">
                        <span>Linhas</span>
                        <span>Status</span>
                    </div>
                    ${overviewRows}
                </div>
            </div>
        </section>

    </main>

    `);
}

export function linesPage(list) {
  const items = list
    .map((item) => {
      const lineNumber = Number(item.lineNumber);
      if (!Number.isSafeInteger(lineNumber) || lineNumber < 1) {
        return '';
      }

      const color = /^#[\da-f]{6}$/i.test(item.color) ? item.color : '#0053A0';
      return `<a class="map-line-link" href="/line?number=${lineNumber}" style="--line-color:${color}">
        <span>${lineNumber}</span><strong>Linha ${lineNumber} - ${escapeHtml(item.line)}</strong><span aria-hidden="true">›</span>
      </a>`;
    })
    .join('');

  return layout('Linhas', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Metrô de São Paulo</p><h1>Linhas</h1><p>Escolha uma linha para consultar informações e alertas.</p></section>
      <section class="content-card map-lines-list">${items || '<p class="line-empty-state">Nenhuma linha encontrada.</p>'}</section>
    </main>
  `);
}

export function registerPage({ lines = [], error } = {}) {
  return layout('Cadastro', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="container-cadastro">
      <section class="cadastro-card">
        <h2 class="title-cadastro">Cadastro</h2>
        ${error ? `<p class="form-error" role="alert">${escapeHtml(error)}</p>` : ''}
        <form class="cadastro-form" method="POST" action="/register">
          <div class="form-line">
            <div>
              <label for="nome">NOME</label>
              <input type="text" placeholder="Insira seu nome" id="nome" name="nome" maxlength="100" required>
            </div>
          </div>
          <div class="form-line">
            <div>
              <label for="email">E-MAIL</label>
              <input type="email" placeholder="Insira seu email" id="email" name="email" maxlength="150" required>
            </div>
            <div>
              <label for="confirmar-email">CONFIRMAR E-MAIL</label>
              <input type="email" placeholder="Confirme o email" id="confirmar-email" name="confirmar-email" maxlength="150" required>
            </div>
          </div>
          <div class="form-line">
            <div>
              <label for="senha">SENHA</label>
              <input type="password" placeholder="Insira sua senha" id="senha" name="senha" minlength="6" maxlength="72" autocomplete="new-password" required>
            </div>
            <div>
              <label for="confirmar-senha">CONFIRMAR SENHA</label>
              <input type="password" placeholder="Confirme a senha" id="confirmar-senha" name="confirmar-senha" minlength="6" maxlength="72" autocomplete="new-password" required>
            </div>
          </div>
          <button type="submit" class="botao-cadastrar">CADASTRAR</button>
          <p class="login-link">Já possui uma conta? <a href="/login">Entrar</a></p>
          <div class="form-divider"><span>ou</span></div>
          <div class="social-login">
            <button type="button" class="botao-social" disabled title="Cadastro com Google em breve">
              <img src="/src/assets/images/google.svg" alt="">Google (em breve)
            </button>
            <button type="button" class="botao-social" disabled title="Cadastro com GitHub em breve">
              <img src="/src/assets/images/github.svg" alt="">GitHub (em breve)
            </button>
          </div>
        </form>
      </section>
    </main>
  `);
}

function escapeHtml(value) {
  return String(value ?? '')
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

export function loginPage({ lines = [], next = '/perfil', error } = {}) {
  const action = `/login?next=${escapeHtml(next)}`;
  return layout('Login', `
    ${sitePageHeader()}
    ${lineRail(lines)}
    <main class="container-login">
      <section class="login-card">
        <div class="login-form-area">
          <h2 class="title-login" id="login-title">LOGIN</h2>
          <form class="login-form" method="POST" action="${escapeHtml(action)}">
            <div class="form-group">
              <label for="login-email">USUÁRIO</label>
              <input id="login-email" type="email" name="email" placeholder="Digite seu email" autocomplete="username" required>
            </div>
            <div class="form-group">
              <label for="login-password">SENHA</label>
              <input id="login-password" type="password" name="password" placeholder="Digite sua senha" autocomplete="current-password" required>
              <div class="form-helpers">
                <p class="login-link">Esqueceu a senha? <a href="/esqueceu">Recuperar senha</a></p>
              </div>
            </div>
            ${error ? `<p class="form-error login-error" role="alert">${escapeHtml(error)}</p>` : ''}
            <button type="submit" class="botao-entrar">ENTRAR</button>
            <p class="cadastro-redirect">Ainda não possui um login? <a href="/register">Cadastre-se</a></p>
          </form>
          <div class="divider"><span>ou</span></div>
          <div class="social-login">
            <button type="button" class="botao-social" disabled title="Login com Google em breve">
              <img src="/src/assets/images/google.svg" alt="">Google
            </button>
            <button type="button" class="botao-social" disabled title="Login com GitHub em breve">
              <img src="/src/assets/images/github.svg" alt="">GitHub
            </button>
          </div>
        </div>
      </section>
    </main>
  `, { bodyClass: 'login-page' });
}

export function accountStatusPage(user) {
  const loggedIn = Boolean(user);
  const content = `
    <header class="account-header">
      <a class="account-brand" href="/">
        <img src="/src/assets/images/Icon.svg" alt="">
        <span>KeepiMov</span>
      </a>
    </header>
    <main class="account-status">
      <section class="account-card">
        <h1>Perfil</h1>
        <p class="account-state ${loggedIn ? 'is-logged-in' : 'is-logged-out'}">${loggedIn ? 'Logado' : 'Deslogado'}</p>
        ${loggedIn ? `<p class="account-name">Olá, ${escapeHtml(user.name)}</p>` : ''}
        <div class="account-actions">
          <a class="account-button" href="/">Página principal</a>
          ${
            loggedIn
              ? '<form method="POST" action="/logout"><button class="account-button account-logout" type="submit">Deslogar</button></form>'
              : '<a class="account-button account-login" href="/login">Fazer login</a>'
          }
        </div>
      </section>
    </main>`;

  return layout('Perfil', content, { bodyClass: 'account-page' });
}

export function adminPage() {
  return layout('Admin', '<h1>Acesso negado</h1>', { showFooter: false });
}

export function notFoundPage() {
  return layout('404', `
    
    <header>
        <section class="top-itens">
            <a href="/" class="header-brand">
                <img src="/src/assets/images/Icon.svg" alt="logo image">
                <div class="header-brand-text">
                    <h1>KeepiMov</h1>
                    <p>O metrô de SP com você!</p>
                </div>
            </a>

            <form class="search-box" action="/lines/search" method="GET">
                <img src="/src/assets/images/lupa-azul.svg" alt="lupa azul icon">
                <input type="text" name="term" placeholder="Para qual linha você quer ir?">
            </form>

            <div class="itens-interact">
                <a href="">
                    <img src="/src/assets/images/sino.svg" alt="sino icon">
                </a>
                <a href="">
                    <img src="/src/assets/images/megafone.svg" alt="megfone icon">
                </a>
                <button type="button">
                    <img src="/src/assets/images/lua.svg" alt="lua icon">
                </button>
                <a href="/perfil">
                    <img src="/src/assets/images/perfil.svg" alt="perfil image">
                </a>
            </div>
        </section>
    </header>

    <main class="not-found">

        <h1 class="not-found-title">Página não encontrada!</h1>
        <div class="group-notfound">
            <img class="not-found-image" src="/src/assets/images/404.png" alt="imagem de 404">
            <img class="train-image" src="/src/assets/images/train-image.png" alt="imagem de trem">
        </div>
        <img class="emerald-line" src="/src/assets/images/line.png" alt="linha esmeralda image">

    </main>
    `);
}
