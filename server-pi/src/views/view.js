function layout(title, content, { showNavigation = true, bodyClass = '' } = {}) {
  const pageStyles = {
    '404': '/src/styles/404.css',
    'Cadastro': '/src/styles/cadastro.css',
    'Alertas': '/src/styles/alerts.css',
    'Perfil': '/src/styles/profile.css',
    'Comentários': '/src/styles/comentarios.css',
    'Comunidade': '/src/styles/comunidade.css',
    'Esqueceu a senha': '/src/styles/login.css',
  };

  return `
    <!DOCTYPE html>
    <html lang="pt-br">
      <head>
      
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${escapeHtml(title)}</title>
      
      <link rel="stylesheet" href="/src/styles/style.css">
      <link rel="stylesheet" href="/src/styles/reset.css">
      ${pageStyles[title] ? `<link rel="stylesheet" href="${pageStyles[title]}">` : ''}

      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
      <script src="/script/script.js" defer></script>
      

      </head>
      <body class="${bodyClass}">
        ${showNavigation ? `<nav>
          <a href="/">Inicio</a>
          <a href="/map">Mapa</a>
          <a href="/perfil">Perfil</a>
          <a href="/Useful&amp;Questions">Perguntas frequentes</a>
          <a href="/Use&amp;terms">Termos de uso</a>
          <a href="/policy&amp;terms">Politica de privacidade</a>
          <a href="/about&amp;us">Sobre nos</a>
          <a href="/community">Comunidade</a>
          <a href="/alerts">Alertas</a>
          <a href="/lines">Linhas</a>
          <a href="/register">Cadastro</a>
          <a href="/login">Login</a>
          <a href="/admin">Admin</a>
        </nav>` : ''}
        ${content}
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
          <a href="/alerts" aria-label="Alertas"><img src="/src/assets/images/sino.svg" alt=""></a>
          <a href="/community" aria-label="Comunidade"><img src="/src/assets/images/megafone.svg" alt=""></a>
          <a href="/perfil" aria-label="Perfil"><img src="/src/assets/images/perfil.svg" alt=""></a>
        </div>
      </section>
    </header>
  `;
}

export function homePage() {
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
    `);
}

export function linePage(line) {
  const lineNumber = Number(line.lineNumber);
  const color = /^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0';
  const status = ['normal', 'warning', 'critical'].includes(line.status) ? line.status : 'normal';
  const statusLabels = {
    normal: 'Operação normal',
    warning: 'Atenção',
    critical: 'Operação crítica',
  };
  const stations = Array.isArray(line.stations) ? line.stations : [];
  const stationItems = stations.length
    ? stations
        .map((station) => `<li>${escapeHtml(station.name)}</li>`)
        .join('')
    : '<li class="line-empty-state">Estações ainda não cadastradas para esta linha.</li>';
  const mapContent = lineNumber === 1
    ? '<img class="line-map-image" src="/src/assets/images/linha-1-azul.png" alt="Mapa das estações da Linha 1 - Azul">'
    : `<p class="line-empty-state">O mapa da Linha ${lineNumber} ainda não está disponível.</p>`;

  return layout(`Linha ${lineNumber} - ${line.line}`, `
    ${sitePageHeader()}
    <main class="line-page-main">
      <section class="line-page-heading" style="--line-color: ${color}">
        <span class="line-page-number">${lineNumber}</span>
        <div>
          <p>KeepiMov / Linhas</p>
          <h1>Linha ${lineNumber} - ${escapeHtml(line.line)}</h1>
        </div>
      </section>

      <section class="line-page-card line-live-card">
        <div>
          <p class="content-eyebrow">Situação em tempo real</p>
          <h2>Informações da linha</h2>
        </div>
        <p class="line-status-badge is-${status}">${statusLabels[status]}</p>
        <p class="line-live-note">A lotação e os atrasos dependem de relatos recentes da comunidade.</p>
      </section>

      <div class="line-page-columns">
        <section class="line-page-card">
          <h2>Mapa da linha</h2>
          ${mapContent}
          ${stations.length ? `<ol class="line-station-list">${stationItems}</ol>` : ''}
        </section>
        <section class="line-page-card line-info-card">
          <h2>Sobre a linha</h2>
          <p class="line-description">Consulte as atualizações da Linha ${lineNumber} - ${escapeHtml(line.line)} e acompanhe os avisos publicados pela comunidade.</p>
          <dl class="line-details">
            <div><dt>Cor</dt><dd><span class="line-color-swatch" style="background-color: ${color}"></span>${escapeHtml(line.line)}</dd></div>
            <div><dt>Estações cadastradas</dt><dd>${stations.length}</dd></div>
            <div><dt>Status</dt><dd>${statusLabels[status]}</dd></div>
          </dl>
          <a class="content-button" href="/alerts">Ver alertas</a>
        </section>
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

    <main class="profile-page">
      <section class="profile-summary">
        <div class="profile-avatar"><img src="/src/assets/images/perfil.svg" alt=""></div>
        <div class="profile-greeting">
          <p>Bem-vindo,</p>
          <h1>${profileName}</h1>
          ${profileEmail ? `<p>${profileEmail}</p>` : ''}
        </div>
        <div class="profile-stat"><strong>-</strong><span>Publicações</span></div>
        <div class="profile-stat"><strong>-</strong><span>Rotas salvas</span></div>
      </section>
      ${user ? '' : '<p class="profile-login-note">Faça <a href="/login">login</a> para acessar suas informações pessoais.</p>'}
      <section class="profile-card">
        <nav class="profile-tabs" aria-label="Seções do perfil">
          <a class="is-active" href="/perfil" aria-current="page">Perfil</a>
          <a href="/perfil/rotas">Rotas salvas</a>
          <a href="/perfil/posts">Publicações</a>
        </nav>
        <div class="profile-information">
          <section>
            <h2>Informações</h2>
            <dl>
              <div><dt>Localização</dt><dd>Não informada</dd></div>
              <div><dt>Email</dt><dd>${profileEmail || 'Entre para ver suas informações'}</dd></div>
            </dl>
          </section>
          <section>
            <h2>Sobre mim</h2>
            <p>Este espaço reúne suas informações e atividades na comunidade KeepiMov.</p>
          </section>
        </div>
        ${user ? '<form class="profile-logout" method="POST" action="/logout"><button class="content-button" type="submit">Sair da conta</button></form>' : ''}
      </section>
    </main>
    <footer></footer>
    `);
}

export function profilePostsPage(user) {
  const author = escapeHtml(user ? user.name : 'Passageiro KeepiMov');
  const posts = [
    'A Linha 5 está bastante cheia neste momento. Se puder, considere aguardar o próximo trem.',
    'Compartilhando uma atualização para ajudar quem está planejando o trajeto.',
    'Movimento intenso na estação. Confira os avisos antes de embarcar.',
  ];
  const postCards = posts.map((content) => `
    <article class="post profile-post-card">
      <div class="post-top-itens">
        <img src="/src/assets/images/perfil.svg" alt="">
        <a href="/perfil">${author}</a>
        <p class="hour">Atualização recente</p>
      </div>
      <div class="post-content">
        <div class="line-title line-post"><span class="line-number">5</span><p class="line">Linha 5 - Lilás</p></div>
        <p>${content}</p>
        <div class="like-deslike">
          <span class="profile-reaction"><img src="/src/assets/images/like-blue.svg" alt="">12</span>
          <a class="comments-link" href="/comentarios"><img src="/src/assets/images/coments.svg" alt="">Comentários</a>
        </div>
      </div>
    </article>
  `).join('');

  return layout('Perfil', `
    ${sitePageHeader()}
    <main class="profile-page">
      <section class="profile-summary">
        <div class="profile-avatar"><img src="/src/assets/images/perfil.svg" alt=""></div>
        <div class="profile-greeting"><p>Publicações de</p><h1>${escapeHtml(user ? user.name : 'Visitante')}</h1></div>
      </section>
      <section class="profile-card">
        <nav class="profile-tabs" aria-label="Seções do perfil">
          <a href="/perfil">Perfil</a>
          <a href="/perfil/rotas">Rotas salvas</a>
          <a class="is-active" href="/perfil/posts" aria-current="page">Publicações</a>
        </nav>
        <p class="profile-demo-note">Conteúdo demonstrativo da tela de perfil.</p>
        <div class="profile-posts-list">${postCards}</div>
      </section>
    </main>
  `);
}

export function profileRoutesPage(user) {
  const routes = ['Casa → Trabalho', 'Casa → Centro', 'Casa → Estudos'];
  const routeCards = routes.map((route) => `
    <article class="suggested-card profile-route-card">
      <div class="route-local-save"><h3>${route}</h3><img src="/src/assets/images/save.svg" alt=""></div>
      <div class="line-route-suggested">
        <span class="line-number" style="background-color:#004B87">1</span>
        <img src="/src/assets/images/arrow-black.svg" alt="">
        <span class="line-number three">3</span>
      </div>
      <div class="route-details">
        <div class="transfer"><img src="/src/assets/images/transfer.svg" alt=""><p>1 transferência</p></div>
        <div class="transfer"><img src="/src/assets/images/clock-grey.svg" alt=""><p>30 min</p></div>
      </div>
      <a class="route-button-seggested" href="/map">Ver rota <img src="/src/assets/images/vector.svg" alt=""></a>
    </article>
  `).join('');

  return layout('Perfil', `
    ${sitePageHeader()}
    <main class="profile-page">
      <section class="profile-summary">
        <div class="profile-avatar"><img src="/src/assets/images/perfil.svg" alt=""></div>
        <div class="profile-greeting"><p>Rotas salvas de</p><h1>${escapeHtml(user ? user.name : 'Visitante')}</h1></div>
      </section>
      <section class="profile-card">
        <nav class="profile-tabs" aria-label="Seções do perfil">
          <a href="/perfil">Perfil</a>
          <a class="is-active" href="/perfil/rotas" aria-current="page">Rotas salvas</a>
          <a href="/perfil/posts">Publicações</a>
        </nav>
        <p class="profile-demo-note">Exemplos visuais; o salvamento de rotas ainda não está integrado.</p>
        <div class="profile-routes-list">${routeCards}</div>
      </section>
    </main>
  `);
}

export function forgotPasswordPage() {
  return layout('Esqueceu a senha', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-card forgot-password-card">
        <p class="content-eyebrow">Acesso à conta</p>
        <h1>Esqueceu a senha?</h1>
        <p>A recuperação automática por email ainda não está configurada. O formulário está indisponível até a integração de envio ser adicionada.</p>
        <form class="forgot-password-form">
          <label for="recovery-email">Email de cadastro</label>
          <input id="recovery-email" type="email" placeholder="Digite seu email" disabled>
          <button class="content-button" type="button" disabled>Enviar instruções</button>
        </form>
        <a class="content-button" href="/login">Voltar ao login</a>
      </section>
    </main>
  `, { bodyClass: 'login-page' });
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
      <section class="content-heading"><p class="content-eyebrow">KeepiMov</p><h1>Termos de uso</h1><p>Última atualização: novembro de 2026</p></section>
      <section class="content-card legal-copy">
        <p class="profile-demo-note">Texto demonstrativo. Substitua pelo documento aprovado antes de publicar o serviço.</p>
        <h2>Uso do serviço</h2><p>Use o KeepiMov de forma responsável e forneça informações verdadeiras ao participar da comunidade.</p>
        <h2>Informações de transporte</h2><p>As condições das linhas podem mudar. Confirme avisos importantes nos canais oficiais antes de viajar.</p>
        <h2>Conteúdo da comunidade</h2><p>Não publique conteúdo ofensivo, enganoso ou que exponha dados pessoais de outras pessoas.</p>
      </section>
    </main>
  `);
}

export function privacyPage() {
  return layout('Política de privacidade', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Seus dados</p><h1>Política de privacidade</h1><p>Última atualização: novembro de 2026</p></section>
      <section class="content-card legal-copy">
        <p class="profile-demo-note">Texto demonstrativo. Substitua pelo documento aprovado antes de publicar o serviço.</p>
        <h2>Dados da conta</h2><p>O serviço utiliza os dados informados no cadastro para autenticar sua conta e oferecer as funcionalidades disponíveis.</p>
        <h2>Segurança</h2><p>As senhas são armazenadas em formato protegido. Não compartilhe suas credenciais com outras pessoas.</p>
        <h2>Contato</h2><p>Para solicitar correções ou esclarecimentos sobre seus dados, entre em contato com a equipe responsável pelo projeto.</p>
      </section>
    </main>
  `);
}

export function aboutPage() {
  return layout('Sobre nós', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Mobilidade e comunidade</p><h1>Sobre o KeepiMov</h1></section>
      <section class="content-card">
        <p>O KeepiMov reúne informações sobre as linhas de metrô de São Paulo e cria um espaço para que passageiros compartilhem atualizações úteis durante suas viagens.</p>
        <a class="content-button" href="/community">Conhecer a comunidade</a>
      </section>
    </main>
  `);
}

export function mapPage(lines = []) {
  const lineLinks = lines.map((line) => `
    <a class="map-line-link" href="/line?number=${Number(line.lineNumber)}" style="--line-color: ${/^#[\da-f]{6}$/i.test(line.color) ? line.color : '#0053A0'}">
      <span>${Number(line.lineNumber)}</span>
      <strong>Linha ${Number(line.lineNumber)} - ${escapeHtml(line.line)}</strong>
      <span aria-hidden="true">›</span>
    </a>
  `).join('');

  return layout('Mapa', `
    ${sitePageHeader()}
    <main class="content-page">
      <section class="content-heading"><p class="content-eyebrow">Rede de transporte</p><h1>Mapa das linhas</h1><p>Selecione uma linha para consultar detalhes e avisos.</p></section>
      <section class="content-card map-lines-list">${lineLinks || '<p class="line-empty-state">Nenhuma linha cadastrada.</p>'}</section>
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

export function alertsPage() {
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


                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #004B87;">1</span>
                            <span class="line-name">Linha 1 - Azul</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #008060;">2</span>
                            <span class="line-name">Linha 2 - Verde</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #EE3E33;">3</span>
                            <span class="line-name">Linha 3 - Vermelha</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #FFDE00; color: #231F20;">4</span>
                            <span class="line-name">Linha 4 - Amarela</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #7A3FA3;">5</span>
                            <span class="line-name">Linha 5 - Lilás</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #F7931E;">6</span>
                            <span class="line-name">Linha 6 - Laranja</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #9A145C;">7</span>
                            <span class="line-name">Linha 7 - Rubi</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #9C9E9F;">8</span>
                            <span class="line-name">Linha 8 - Diamante</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #00A9A5;">9</span>
                            <span class="line-name">Linha 9 - Esmeralda</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #007681;">10</span>
                            <span class="line-name">Linha 10 - Turquesa</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #F37032;">11</span>
                            <span class="line-name">Linha 11 - Coral</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #0B3A70;">12</span>
                            <span class="line-name">Linha 12 - Safira</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #00A859;">13</span>
                            <span class="line-name">Linha 13 - Jade</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #7D8285;">15</span>
                            <span class="line-name">Linha 15 - Prata</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>

                    <div class="status-row">
                        <div class="line-info-group">
                            <span class="line-number" style="background-color: #9D8A4E;">17</span>
                            <span class="line-name">Linha 17 - Ouro</span>
                        </div>
                        <div class="line-status">
                            <span class="status-dot"></span>
                            <span class="status-text">Normal</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <footer></footer>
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

export function registerPage({ error } = {}) {
  return layout('Cadastro', `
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

  </header>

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
        <p class="login-link">
          Já possui uma conta? <a href="/login">Entrar</a>
        </p>

        <div class="form-divider">
          <span>ou</span>
        </div>

        <div class="social-login">
          <button type="button" class="botao-social" disabled title="Login com Google em breve">
            <img src="/src/assets/images/google.svg" alt="Google">
            Google (em breve)
          </button>

          <button type="button" class="botao-social" disabled title="Login com GitHub em breve">
            <img src="/src/assets/images/github.svg" alt="GitHub">
            GitHub (em breve)
          </button>
        </div>

      </form>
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
          <button type="button" disabled title="Inscrição em breve">
            <img src="/src/assets/images/white-arrow.svg" alt="icone de seta branca">
          </button>
        </div>
      </div>
    </div>

  </footer>
    `, { showNavigation: false });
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
  const statusLabels = {
    normal: { label: 'Normal', color: '#28a745' },
    warning: { label: 'Com atraso', color: '#ffc107' },
    critical: { label: 'Paralisada', color: '#dc3545' },
  };
  const lineCards = lines
    .map((line) => {
      const status = statusLabels[line.status] ?? statusLabels.normal;
      return `<a class="login-line-card" href="/line?number=${Number(line.lineNumber)}">
        <span class="login-line-number" style="background-color:${escapeHtml(line.color)}">${line.lineNumber}</span>
        <span class="login-line-info">
          <strong>Linha ${line.lineNumber} - ${escapeHtml(line.line)}</strong>
          <span><i style="background-color:${status.color}"></i>${status.label}</span>
        </span>
      </a>`;
    })
    .join('');
  const action = `/login?next=${escapeHtml(next)}`;

  return `<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Login · KeepiMov</title>
    <link rel="stylesheet" href="/src/styles/style.css">
    <link rel="stylesheet" href="/src/styles/reset.css">
    <link rel="stylesheet" href="/src/styles/login.css">
    <script src="/script/script.js" defer></script>
  </head>
  <body class="login-page">
    <header class="login-header">
      <a href="/" class="login-brand">
        <img src="/src/assets/images/Icon.svg" alt="">
        <span><strong>KeepiMov</strong><small>O metrô de SP, com você!</small></span>
      </a>
      <form class="login-search" action="/lines/search" method="GET">
        <img src="/src/assets/images/lupa-azul.svg" alt="">
        <input type="search" name="term" placeholder="Para onde você quer ir?" aria-label="Buscar destino">
      </form>
      <nav class="login-actions" aria-label="Atalhos">
        <a href="/alerts" aria-label="Alertas"><img src="/src/assets/images/sino.svg" alt=""></a>
        <a href="/community" aria-label="Comunidade"><img src="/src/assets/images/megafone.svg" alt=""></a>
        <a href="/perfil" aria-label="Perfil"><img src="/src/assets/images/perfil.svg" alt=""></a>
      </nav>
    </header>

    <section class="login-lines" aria-label="Status das linhas">
      ${lineCards}
    </section>

    <main class="login-hero">
      <img class="login-train" src="/src/assets/images/train-image.png" alt="Ilustração de um trem">
      <section class="login-card">
        <h1>LOGIN</h1>
        <form method="POST" action="${escapeHtml(action)}">
          <label for="login-email">USUÁRIO</label>
          <input id="login-email" type="email" name="email" placeholder="Seu email" autocomplete="username" required>
          <label for="login-password">SENHA</label>
          <input id="login-password" type="password" name="password" placeholder="Sua senha" autocomplete="current-password" required>
          ${error ? `<p class="login-error" role="alert">${escapeHtml(error)}</p>` : ''}
          <button type="submit">ENTRAR</button>
        </form>
        <p class="login-register">Ainda não possui um login? <a href="/register">Cadastre-se</a></p>
        <p class="login-register"><a href="/esqueceu">Esqueceu a senha?</a></p>
      </section>
    </main>

    <footer class="login-footer">
      <a href="/" class="login-brand">
        <img src="/src/assets/images/Icon.svg" alt="">
        <span><strong>KeepiMov</strong><small>O metrô de SP, com você!</small></span>
      </a>
      <div><strong>Navegação</strong><a href="/map">Mapa</a><a href="/alerts">Alertas</a><a href="/perfil">Perfil</a></div>
      <div><strong>Sobre</strong><a href="/about&amp;us">Quem somos</a><a href="/Useful&amp;Questions">Perguntas frequentes</a></div>
    </footer>
  </body>
</html>`;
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

  return layout('Perfil', content, { showNavigation: false, bodyClass: 'account-page' });
}

export function adminPage() {
  return layout('Admin', '<h1>Acesso negado</h1>');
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