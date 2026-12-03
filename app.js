/* ==========================================================================
   ARENA 360° FOOTBALL (GOALVERSE PRO) - Application Logic & Hybrid AI Engine
   ========================================================================== */

(function () {
  'use strict';

  // ==================== STATE ====================
  const state = {
    route: 'live',
    leagueFilter: 'ALL',
    statusFilter: 'ALL',
    matchSearch: '',
    trophyCategory: 'ALL',
    trophyYear: 'ALL',
    trophySearch: '',
    bdDecade: 'ALL',
    bdSearch: '',
    bdSort: 'desc',
    videoCategory: 'ALL',
    videoSearch: '',
    aiMessages: [],
    aiProvider: localStorage.getItem('arena360_ai_provider') || 'local',
    aiApiKey: localStorage.getItem('arena360_ai_key') || '',
    liveTickInterval: null
  };

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[ʻ’'`"]/g, '')
      .replace(/oʻ|o'|ó|ö/g, 'o')
      .replace(/gʻ|g'/g, 'g')
      .replace(/sh/g, 'sh')
      .replace(/ch/g, 'ch')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  window.handleImgError = function (imgEl, kind) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = '1';
    imgEl.onerror = null;

    const icons = {
      club: '⚽',
      trophy: '🏆',
      player: '👟',
      video: '🎬'
    };
    const fallback = document.createElement('div');
    fallback.className = 'img-fallback-badge';
    fallback.title = imgEl.alt || 'ARENA 360°';
    fallback.innerHTML = `<span aria-hidden="true">${icons[kind] || '⚽'}</span>`;

    if (imgEl.parentElement) {
      imgEl.style.display = 'none';
      imgEl.parentElement.appendChild(fallback);
    }
  };

  function getClub(id) {
    return (window.CLUBS && window.CLUBS[id]) || {
      id: id,
      name: id,
      short: String(id).slice(0, 3).toUpperCase(),
      logo: ''
    };
  }

  function renderCrest(club, sizeClass = '') {
    const safeName = escapeHtml(club.name);
    if (!club.logo) {
      return `<div class="club-crest-wrap ${sizeClass}"><div class="img-fallback-badge">⚽</div></div>`;
    }
    return `
      <div class="club-crest-wrap ${sizeClass}">
        <img src="${escapeHtml(club.logo)}" alt="${safeName}" loading="lazy" referrerpolicy="no-referrer" onerror="window.handleImgError(this, 'club')" />
      </div>
    `;
  }

  // ==================== SPA ROUTING ====================
  function setRoute(routeName) {
    const valid = ['live', 'trophies', 'ballondor', 'videos', 'ai'];
    const target = valid.includes(routeName) ? routeName : 'live';
    state.route = target;

    document.querySelectorAll('.spa-section').forEach((sec) => {
      sec.classList.toggle('active', sec.dataset.section === target);
    });

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === target);
    });

    const navLinks = document.getElementById('nav-links');
    if (navLinks) navLinks.classList.remove('open');

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNavigation() {
    document.querySelectorAll('[data-route]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        setRoute(el.dataset.route);
      });
    });

    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (mobileToggle && navLinks) {
      mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    const hashRoute = window.location.hash.replace('#', '');
    if (hashRoute) setRoute(hashRoute);
  }

  // ==================== LIVE TICKER & HERO ====================
  function renderTicker() {
    const track = document.getElementById('ticker-track');
    if (!track || !window.MATCHES) return;
    const items = window.MATCHES.map((m) => {
      const home = getClub(m.homeId);
      const away = getClub(m.awayId);
      const statusTxt = m.status === 'LIVE' ? `${m.minute}'` : m.status;
      return `
        <span class="ticker-item" data-match-id="${escapeHtml(m.id)}">
          <span class="league-tag">${escapeHtml(m.leagueShort)}</span>
          <strong>${escapeHtml(home.short)}</strong>
          <span class="ticker-score">${m.homeScore} : ${m.awayScore}</span>
          <strong>${escapeHtml(away.short)}</strong>
          <span class="text-muted">(${escapeHtml(statusTxt)})</span>
        </span>
      `;
    }).join('');

    // Duplicate for seamless marquee loop
    track.innerHTML = items + items;

    track.querySelectorAll('.ticker-item').forEach((el) => {
      el.addEventListener('click', () => openMatchModal(el.dataset.matchId));
    });
  }

  function renderHero() {
    const kpisEl = document.getElementById('hero-kpis');
    const featEl = document.getElementById('featured-match-card');
    if (kpisEl) {
      const liveCount = window.MATCHES.filter((m) => m.status === 'LIVE').length;
      kpisEl.innerHTML = `
        <div class="kpi-box">
          <div class="kpi-val">${liveCount} ta LIVE</div>
          <div class="kpi-lbl">Hozirgi jonli o'yinlar</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-val">${window.BALLON_DOR_WINNERS.length} yil</div>
          <div class="kpi-lbl">Oltin To'p (1956–2025)</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-val">100+ Mavzu</div>
          <div class="kpi-lbl">AI Futbol Bilim Bazasi</div>
        </div>
      `;
    }

    if (featEl && window.MATCHES.length > 0) {
      const m = window.MATCHES.find((x) => x.status === 'LIVE') || window.MATCHES[0];
      const home = getClub(m.homeId);
      const away = getClub(m.awayId);
      featEl.innerHTML = `
        <div class="featured-top">
          <span>🔥 KUNNING MARKAZIY O'YINI • ${escapeHtml(m.leagueName)}</span>
          <span class="status-badge ${m.status.toLowerCase()}">${m.status === 'LIVE' ? `<span class="pulse-dot-xs"></span>LIVE ${m.minute}'` : m.status}</span>
        </div>
        <div class="featured-teams">
          <div class="featured-team">
            ${renderCrest(home, 'lg')}
            <span>${escapeHtml(home.name)}</span>
          </div>
          <div>
            <div class="featured-score">${m.homeScore} - ${m.awayScore}</div>
            <div class="score-xg">xG: ${m.stats.xg[0]} vs ${m.stats.xg[1]}</div>
          </div>
          <div class="featured-team">
            ${renderCrest(away, 'lg')}
            <span>${escapeHtml(away.name)}</span>
          </div>
        </div>
        <div class="featured-cta">
          <span>🏟️ ${escapeHtml(m.stadium)}</span>
          <span class="accent-green">Taktika &amp; Statistika →</span>
        </div>
      `;
      featEl.onclick = () => openMatchModal(m.id);
    }
  }

  // ==================== 1. LIVE SCORES & MATCHES ====================
  function renderLeagueFilters() {
    const container = document.getElementById('league-filters');
    if (!container || !window.LEAGUES) return;
    container.innerHTML = window.LEAGUES.map((lg) => `
      <button class="filter-pill ${state.leagueFilter === lg.id ? 'active' : ''}" data-league="${escapeHtml(lg.id)}">
        <span>${lg.icon}</span>
        <span>${escapeHtml(lg.name)}</span>
      </button>
    `).join('');

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.leagueFilter = btn.dataset.league;
        renderLeagueFilters();
        renderMatches();
      });
    });
  }

  function renderMatches() {
    const grid = document.getElementById('matches-grid');
    if (!grid || !window.MATCHES) return;

    const q = normalizeText(state.matchSearch);
    const filtered = window.MATCHES.filter((m) => {
      if (state.leagueFilter !== 'ALL' && m.leagueId !== state.leagueFilter) return false;
      if (state.statusFilter !== 'ALL' && m.status !== state.statusFilter) return false;
      if (q) {
        const home = getClub(m.homeId);
        const away = getClub(m.awayId);
        const hay = normalizeText(`${home.name} ${away.name} ${m.leagueName} ${m.stadium}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="glass-card" style="padding:36px;text-align:center;grid-column:1/-1;">
        <h3>O'yin topilmadi</h3>
        <p class="text-muted">Boshqa liga yoki qidiruv so'zini sinab ko'ring.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map((m) => {
      const home = getClub(m.homeId);
      const away = getClub(m.awayId);
      const statusHtml = m.status === 'LIVE'
        ? `<span class="status-badge live"><span class="pulse-dot-xs"></span>LIVE ${m.minute}'</span>`
        : `<span class="status-badge ${m.status.toLowerCase()}">${escapeHtml(m.status)}</span>`;

      return `
        <article class="match-card" data-match-id="${escapeHtml(m.id)}">
          <div class="match-card-top">
            <span class="league-tag">${escapeHtml(m.leagueIcon)} ${escapeHtml(m.leagueName)}</span>
            ${statusHtml}
          </div>
          <div class="match-teams-row">
            <div class="team-col">
              ${renderCrest(home)}
              <span class="team-name">${escapeHtml(home.name)}</span>
            </div>
            <div class="score-center">
              <div class="score-digits">${m.homeScore} : ${m.awayScore}</div>
              <span class="score-xg">xG ${m.stats.xg[0]} - ${m.stats.xg[1]}</span>
            </div>
            <div class="team-col">
              ${renderCrest(away)}
              <span class="team-name">${escapeHtml(away.name)}</span>
            </div>
          </div>
          <div class="match-card-footer">
            <span>🏟️ ${escapeHtml(m.stadium)}</span>
            <span class="match-video-chip">${m.videoId ? '🎬 4K Gollar &amp; Tahlil' : '📊 Chuqur Statistika'}</span>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.match-card').forEach((card) => {
      card.addEventListener('click', () => openMatchModal(card.dataset.matchId));
    });
  }

  function renderStatBar(label, homeVal, awayVal, isPercent = false) {
    const hNum = parseFloat(homeVal) || 0;
    const aNum = parseFloat(awayVal) || 0;
    const total = hNum + aNum || 1;
    const hPct = Math.round((hNum / total) * 100);
    const aPct = Math.round((aNum / total) * 100);
    const suffix = isPercent ? '%' : '';
    return `
      <div class="stat-row">
        <div class="stat-labels">
          <span class="accent-green">${homeVal}${suffix}</span>
          <span class="text-muted">${escapeHtml(label)}</span>
          <span class="accent-blue">${awayVal}${suffix}</span>
        </div>
        <div class="stat-bar-dual">
          <div class="bar-left-wrap"><div class="bar-left" style="width:${hPct}%"></div></div>
          <div class="bar-right-wrap"><div class="bar-right" style="width:${aPct}%"></div></div>
        </div>
      </div>
    `;
  }

  function renderPitchSide(sideObj, sideClass) {
    const rowsHtml = sideObj.lines.map((row) => `
      <div class="pitch-row">
        ${row.map((p) => `
          <div class="player-node" title="${escapeHtml(p.name)} (#${p.num})">
            <div class="player-dot">${p.num}</div>
            <span>${escapeHtml(p.name)}</span>
          </div>
        `).join('')}
      </div>
    `).join('');

    return `
      <div class="pitch-half ${sideClass}">
        <span class="pitch-formation-tag">${escapeHtml(sideObj.teamShort)} • ${escapeHtml(sideObj.formation)}</span>
        ${rowsHtml}
      </div>
    `;
  }

  function openMatchModal(matchId) {
    const m = window.MATCHES.find((x) => x.id === matchId);
    if (!m) return;
    const home = getClub(m.homeId);
    const away = getClub(m.awayId);
    const body = document.getElementById('match-modal-body');

    const timelineHtml = m.events.map((ev) => {
      const iconMap = { goal: '⚽', yellow: '🟨', red: '🟥', sub: '🔄', var: '📺' };
      return `
        <div class="timeline-item ${ev.side === 'away' ? 'away' : ''}">
          <span class="tl-min">${ev.min}'</span>
          <span class="tl-icon">${iconMap[ev.type] || '⚽'}</span>
          <div>
            <strong>${escapeHtml(ev.player)}</strong>
            <div class="text-muted" style="font-size:0.78rem">${escapeHtml(ev.detail)}</div>
          </div>
        </div>
      `;
    }).join('');

    const homePitch = {
      teamShort: home.short,
      formation: m.lineups.home.formation,
      lines: m.lineups.home.lines
    };
    const awayPitch = {
      teamShort: away.short,
      formation: m.lineups.away.formation,
      lines: [...m.lineups.away.lines].reverse()
    };

    const videoBtnHtml = m.videoId
      ? `<button class="btn-primary-neon" id="modal-watch-highlights-btn">🎬 O'yinning 4K Gollar Videosini Ko'rish</button>`
      : '';

    body.innerHTML = `
      <div class="match-modal-hero">
        <div class="match-modal-meta">
          <span>${escapeHtml(m.leagueIcon)} ${escapeHtml(m.leagueName)}</span>
          <span>📅 ${escapeHtml(m.date)}</span>
          <span>🏟️ ${escapeHtml(m.stadium)}</span>
          <span class="status-badge ${m.status.toLowerCase()}">${m.status === 'LIVE' ? `LIVE ${m.minute}'` : m.status}</span>
        </div>
        <div class="match-modal-scoreboard">
          <div class="mm-team">
            ${renderCrest(home, 'lg')}
            <h3>${escapeHtml(home.name)}</h3>
            <span class="text-muted">Sxema: ${escapeHtml(m.lineups.home.formation)}</span>
          </div>
          <div class="mm-score">${m.homeScore} : ${m.awayScore}</div>
          <div class="mm-team">
            ${renderCrest(away, 'lg')}
            <h3>${escapeHtml(away.name)}</h3>
            <span class="text-muted">Sxema: ${escapeHtml(m.lineups.away.formation)}</span>
          </div>
        </div>
        <div style="margin-top:16px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          ${videoBtnHtml}
        </div>
      </div>

      <div class="modal-tabs">
        <button class="modal-tab-btn active" data-mtab="stats">📊 Chuqur Statistika</button>
        <button class="modal-tab-btn" data-mtab="timeline">⏱️ Gollar &amp; Voqealar (${m.events.length})</button>
        <button class="modal-tab-btn" data-mtab="lineup">🗺️ Taktik Sxema (Maydon)</button>
      </div>

      <div class="modal-tab-panel active" data-mpanel="stats">
        ${renderStatBar('To\'pga egalik qilish (Possession)', m.stats.possession[0], m.stats.possession[1], true)}
        ${renderStatBar('Kutilgan gollar (xG)', m.stats.xg[0], m.stats.xg[1])}
        ${renderStatBar('Jami zarbalar (Total Shots)', m.stats.shots[0], m.stats.shots[1])}
        ${renderStatBar('Aniq zarbalar (On Target)', m.stats.shotsOnTarget[0], m.stats.shotsOnTarget[1])}
        ${renderStatBar('Burchak to\'plari (Corners)', m.stats.corners[0], m.stats.corners[1])}
        ${renderStatBar('Qoidabuzarliklar (Fouls)', m.stats.fouls[0], m.stats.fouls[1])}
        ${renderStatBar('Sariq kartochkalar (Yellow Cards)', m.stats.yellowCards[0], m.stats.yellowCards[1])}
        ${renderStatBar('Qizil kartochkalar (Red Cards)', m.stats.redCards[0], m.stats.redCards[1])}
      </div>

      <div class="modal-tab-panel" data-mpanel="timeline">
        <div class="timeline-list">${timelineHtml}</div>
      </div>

      <div class="modal-tab-panel" data-mpanel="lineup">
        <div class="pitch-container">
          ${renderPitchSide(homePitch, 'home')}
          ${renderPitchSide(awayPitch, 'away')}
        </div>
      </div>
    `;

    body.querySelectorAll('.modal-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.mtab;
        body.querySelectorAll('.modal-tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        body.querySelectorAll('.modal-tab-panel').forEach((p) => p.classList.toggle('active', p.dataset.mpanel === target));
      });
    });

    const videoBtn = document.getElementById('modal-watch-highlights-btn');
    if (videoBtn && m.videoId) {
      videoBtn.addEventListener('click', () => {
        openVideoModalByYoutubeId(m.videoId, `${home.name} ${m.homeScore}-${m.awayScore} ${away.name} | Rasmiy Highlights`);
      });
    }

    openModal('match-modal');
  }

  // ==================== 2. KUBOKLAR MUZEYI ====================
  function renderTrophies() {
    const grid = document.getElementById('trophies-grid');
    if (!grid || !window.TROPHIES) return;

    const q = normalizeText(state.trophySearch);
    const filtered = window.TROPHIES.filter((t) => {
      if (state.trophyCategory !== 'ALL' && t.category !== state.trophyCategory) return false;
      if (state.trophyYear !== 'ALL') {
        const hasYearMatch = t.champions.some((c) => {
          const yr = parseInt(c.year, 10);
          if (state.trophyYear === '2020s') return yr >= 2020;
          if (state.trophyYear === '2010s') return yr >= 2010 && yr <= 2019;
          if (state.trophyYear === '2000s') return yr >= 2000 && yr <= 2009;
          if (state.trophyYear === '1990s') return yr >= 1990 && yr <= 1999;
          if (state.trophyYear === 'classic') return yr < 1990;
          return true;
        });
        if (!hasYearMatch) return false;
      }
      if (q) {
        const hay = normalizeText(`${t.name} ${t.recordHolder} ${t.currentHolder} ${t.facts} ${t.champions.map((c) => `${c.year} ${c.winner}`).join(' ')}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="glass-card" style="padding:36px;text-align:center;grid-column:1/-1;">
        <h3>Sovrin topilmadi</h3>
        <p class="text-muted">Qidiruv yoki yil filtrini o'zgartirib ko'ring.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map((t) => `
      <article class="trophy-card" data-trophy-id="${escapeHtml(t.id)}">
        <div class="trophy-img-box">
          <span class="trophy-year-pill">Tashkil: ${escapeHtml(t.founded)}</span>
          <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="window.handleImgError(this, 'trophy')" />
        </div>
        <div class="trophy-body">
          <h3>${escapeHtml(t.name)}</h3>
          <p class="text-muted" style="font-size:0.84rem">${escapeHtml(t.facts)}</p>
          <div class="trophy-meta-grid">
            <div class="trophy-meta-item">
              <small>Rekordchi</small>
              <strong>${escapeHtml(t.recordHolder)}</strong>
            </div>
            <div class="trophy-meta-item">
              <small>Vazni / Materiali</small>
              <strong>${escapeHtml(t.specs)}</strong>
            </div>
          </div>
          <div class="match-card-footer">
            <span>Amaldagi: <strong class="accent-gold">${escapeHtml(t.currentHolder)}</strong></span>
            <span class="accent-blue">Barcha chempionlar →</span>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.trophy-card').forEach((card) => {
      card.addEventListener('click', () => openTrophyModal(card.dataset.trophyId));
    });
  }

  function openTrophyModal(trophyId) {
    const t = window.TROPHIES.find((x) => x.id === trophyId);
    if (!t) return;
    const body = document.getElementById('trophy-modal-body');

    body.innerHTML = `
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:20px;">
        <div style="width:120px;height:120px;border-radius:18px;background:rgba(251,191,36,0.12);padding:12px;display:grid;place-items:center;flex-shrink:0;">
          <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.name)}" style="max-height:96px;object-fit:contain;" referrerpolicy="no-referrer" onerror="window.handleImgError(this, 'trophy')" />
        </div>
        <div style="flex:1;min-width:220px;">
          <span class="badge-neon">Tashkil etilgan: ${escapeHtml(t.founded)}</span>
          <h2 style="margin:8px 0 6px">${escapeHtml(t.name)}</h2>
          <p class="text-muted">${escapeHtml(t.facts)}</p>
        </div>
      </div>

      <div class="trophy-meta-grid" style="margin-bottom:18px;">
        <div class="trophy-meta-item">
          <small>Eng ko'p yutgan (Record Holder)</small>
          <strong class="accent-gold">${escapeHtml(t.recordHolder)}</strong>
        </div>
        <div class="trophy-meta-item">
          <small>Vazni va Materiali</small>
          <strong>${escapeHtml(t.specs)}</strong>
        </div>
        <div class="trophy-meta-item">
          <small>Amaldagi G'olib</small>
          <strong class="accent-green">${escapeHtml(t.currentHolder)}</strong>
        </div>
        <div class="trophy-meta-item">
          <small>Qiziqarli Fakt</small>
          <strong>${escapeHtml(t.funFact)}</strong>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <h3>Chempionlar Ro'yxati</h3>
        <input type="search" id="modal-champ-filter" class="glass-input" placeholder="Yil yoki klub bo'yicha qidirish..." style="min-width:220px;" />
      </div>

      <div class="champions-table-wrap">
        <table class="champions-table">
          <thead>
            <tr><th>Yil / Mavsum</th><th>Chempion</th><th>Final / Izoh</th></tr>
          </thead>
          <tbody id="modal-champ-tbody"></tbody>
        </table>
      </div>
    `;

    const tbody = document.getElementById('modal-champ-tbody');
    const filterInput = document.getElementById('modal-champ-filter');

    function renderChampRows(qStr = '') {
      const qn = normalizeText(qStr);
      const rows = t.champions.filter((c) => !qn || normalizeText(`${c.year} ${c.winner} ${c.note}`).includes(qn));
      tbody.innerHTML = rows.map((c) => `
        <tr>
          <td><strong class="accent-gold">${escapeHtml(c.year)}</strong></td>
          <td><strong>${escapeHtml(c.winner)}</strong></td>
          <td class="text-muted">${escapeHtml(c.note)}</td>
        </tr>
      `).join('') || `<tr><td colspan="3" class="text-muted">Mos natija topilmadi</td></tr>`;
    }

    renderChampRows();
    filterInput.addEventListener('input', (e) => renderChampRows(e.target.value));
    openModal('trophy-modal');
  }

  // ==================== 3. OLTIN TO'P ARXIVI ====================
  function renderBallonDorRecords() {
    const container = document.getElementById('bd-records-grid');
    if (!container || !window.BALLON_DOR_WINNERS) return;

    const validWinners = window.BALLON_DOR_WINNERS.filter((w) => !w.cancelled);

    const byPlayer = {};
    const byCountry = {};
    const byClub = {};

    validWinners.forEach((w) => {
      byPlayer[w.player] = (byPlayer[w.player] || 0) + 1;
      byCountry[w.country] = (byCountry[w.country] || 0) + 1;
      w.club.split('/').forEach((c) => {
        const cleanClub = c.trim();
        byClub[cleanClub] = (byClub[cleanClub] || 0) + 1;
      });
    });

    const topPlayers = Object.entries(byPlayer).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const topCountries = Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const topClubs = Object.entries(byClub).sort((a, b) => b[1] - a[1]).slice(0, 5);

    function buildBars(entries, maxVal) {
      return entries.map(([name, count]) => `
        <div class="rank-bar-row">
          <div class="rank-bar-top">
            <span>${escapeHtml(name)}</span>
            <strong class="accent-gold">${count}x</strong>
          </div>
          <div class="rank-bar-track">
            <div class="rank-bar-fill" style="width:${Math.round((count / maxVal) * 100)}%"></div>
          </div>
        </div>
      `).join('');
    }

    container.innerHTML = `
      <div class="glass-card bd-record-card">
        <h3>👑 Eng Ko'p Oltin To'p Yutganlar</h3>
        ${buildBars(topPlayers, topPlayers[0][1])}
      </div>
      <div class="glass-card bd-record-card">
        <h3>🌍 Davlatlar Kesimidagi Rekord</h3>
        ${buildBars(topCountries, topCountries[0][1])}
      </div>
      <div class="glass-card bd-record-card">
        <h3>🏟️ Klublar Kesimidagi Statistika</h3>
        ${buildBars(topClubs, topClubs[0][1])}
      </div>
    `;
  }

  function renderBallonDor() {
    const grid = document.getElementById('ballondor-grid');
    if (!grid || !window.BALLON_DOR_WINNERS) return;

    const q = normalizeText(state.bdSearch);
    let list = window.BALLON_DOR_WINNERS.filter((w) => {
      if (state.bdDecade !== 'ALL') {
        const y = w.year;
        if (state.bdDecade === '2020s' && y < 2020) return false;
        if (state.bdDecade === '2010s' && (y < 2010 || y > 2019)) return false;
        if (state.bdDecade === '2000s' && (y < 2000 || y > 2009)) return false;
        if (state.bdDecade === '1990s' && (y < 1990 || y > 1999)) return false;
        if (state.bdDecade === '1980s' && (y < 1980 || y > 1989)) return false;
        if (state.bdDecade === '1970s' && (y < 1970 || y > 1979)) return false;
        if (state.bdDecade === '1950-60s' && y > 1969) return false;
      }
      if (q) {
        const hay = normalizeText(`${w.year} ${w.player} ${w.club} ${w.country} ${w.trophies}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => (state.bdSort === 'desc' ? b.year - a.year : a.year - b.year));

    if (list.length === 0) {
      grid.innerHTML = `<div class="glass-card" style="padding:36px;text-align:center;grid-column:1/-1;">
        <h3>G'olib topilmadi</h3>
        <p class="text-muted">Boshqa futbolchi yoki davrni tanlang.</p>
      </div>`;
      return;
    }

    grid.innerHTML = list.map((w) => `
      <article class="bd-card ${w.cancelled ? 'cancelled' : ''}" data-bd-year="${w.year}">
        <div class="bd-photo-wrap">
          <span class="bd-year-badge">${w.year}</span>
          ${w.image
            ? `<img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.player)}" loading="lazy" referrerpolicy="no-referrer" onerror="window.handleImgError(this, 'player')" />`
            : `<div class="img-fallback-badge" style="font-size:2.4rem;">🏆</div>`
          }
        </div>
        <div class="bd-body">
          <h3>${escapeHtml(w.player)}</h3>
          <div class="bd-club-line">${escapeHtml(w.flag)} ${escapeHtml(w.country)} • <strong>${escapeHtml(w.club)}</strong></div>
          <div class="text-muted" style="font-size:0.79rem;">🏆 ${escapeHtml(w.trophies)}</div>
          <div class="bd-stats-mini">
            <span>⚽ Gollar: ${escapeHtml(w.goals)}</span>
            <span>🎯 Assist: ${escapeHtml(w.assists)}</span>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.bd-card').forEach((card) => {
      card.addEventListener('click', () => openBallonDorModal(Number(card.dataset.bdYear)));
    });
  }

  function openBallonDorModal(year) {
    const w = window.BALLON_DOR_WINNERS.find((x) => x.year === year);
    if (!w) return;
    const body = document.getElementById('ballondor-modal-body');

    body.innerHTML = `
      <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:18px;">
        <div style="width:120px;height:140px;border-radius:16px;overflow:hidden;background:rgba(251,191,36,0.12);flex-shrink:0;">
          ${w.image
            ? `<img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.player)}" style="width:100%;height:100%;object-fit:cover;object-position:top;" referrerpolicy="no-referrer" onerror="window.handleImgError(this, 'player')" />`
            : `<div class="img-fallback-badge" style="font-size:2.4rem;">🏆</div>`
          }
        </div>
        <div style="flex:1;min-width:200px;">
          <span class="badge-neon">Ballon d'Or ${w.year}</span>
          <h2 style="margin:8px 0 4px">${escapeHtml(w.player)}</h2>
          <p class="text-muted">${escapeHtml(w.flag)} ${escapeHtml(w.country)} • ${escapeHtml(w.club)}</p>
        </div>
      </div>

      <div class="trophy-meta-grid">
        <div class="trophy-meta-item">
          <small>Mavsumdagi Gollari</small>
          <strong class="accent-green">${escapeHtml(w.goals)} ta gol</strong>
        </div>
        <div class="trophy-meta-item">
          <small>Mavsumdagi Assistlari</small>
          <strong class="accent-blue">${escapeHtml(w.assists)} ta assist</strong>
        </div>
        <div class="trophy-meta-item" style="grid-column:1/-1;">
          <small>O'sha Mavsumda Yutgan Jamoaviy Kuboklari</small>
          <strong class="accent-gold">${escapeHtml(w.trophies)}</strong>
        </div>
      </div>

      <p style="margin-top:16px;color:var(--text-secondary);font-size:0.92rem;">${escapeHtml(w.note)}</p>
    `;

    openModal('ballondor-modal');
  }

  // ==================== 4. 4K GOLLAR VA VIDEO HUB ====================
  function renderVideos() {
    const grid = document.getElementById('videos-grid');
    if (!grid || !window.VIDEOS) return;

    const q = normalizeText(state.videoSearch);
    const filtered = window.VIDEOS.filter((v) => {
      if (state.videoCategory !== 'ALL' && v.category !== state.videoCategory) return false;
      if (q) {
        const hay = normalizeText(`${v.title} ${v.channel} ${v.category} ${v.description}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="glass-card" style="padding:36px;text-align:center;grid-column:1/-1;">
        <h3>Video topilmadi</h3>
        <p class="text-muted">Boshqa kategoriya yoki kalit so'zni sinab ko'ring.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map((v) => `
      <article class="video-card" data-video-id="${escapeHtml(v.youtubeId)}">
        <div class="video-thumb">
          <img src="https://i.ytimg.com/vi/${escapeHtml(v.youtubeId)}/hqdefault.jpg" alt="${escapeHtml(v.title)}" loading="lazy" onerror="window.handleImgError(this, 'video')" />
          <div class="video-play-overlay">
            <div class="play-circle">▶</div>
          </div>
          <span class="video-quality-badge">${escapeHtml(v.quality)}</span>
        </div>
        <div class="video-info">
          <h3>${escapeHtml(v.title)}</h3>
          <div class="video-meta">
            <span>📺 ${escapeHtml(v.channel)}</span>
            <span class="accent-green">${escapeHtml(v.category)}</span>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.video-card').forEach((card) => {
      card.addEventListener('click', () => {
        const vid = window.VIDEOS.find((x) => x.youtubeId === card.dataset.videoId);
        openVideoModalByYoutubeId(card.dataset.videoId, vid ? vid.title : 'Match Highlights', vid ? vid.channel : 'YouTube Official');
      });
    });
  }

  function openVideoModalByYoutubeId(youtubeId, title, channel = 'Rasmiy Kanal') {
    const body = document.getElementById('video-modal-body');
    const isFileProtocol = window.location.protocol === 'file:';
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`;
    const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`;

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-right:42px;">
        <div>
          <span class="badge-neon">KINOTEATR REJIMI • 4K / HD</span>
          <h3 style="margin-top:6px">${escapeHtml(title)}</h3>
        </div>
      </div>

      <div class="theater-frame-wrap">
        <iframe
          src="${embedUrl}"
          title="${escapeHtml(title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      </div>

      <div class="theater-footer">
        <span class="text-muted">📺 Manba: <strong>${escapeHtml(channel)}</strong> ${isFileProtocol ? '• ⚠️ Mahalliy file:// rejimida YouTube embed cheklansa, o‘ngdagi tugma orqali oching (Netlify/Vercel/localhost da to‘g‘ridan-to‘g‘ri ijro etiladi).' : ''}</span>
        <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary-glass">YouTube'da ochish ↗</a>
      </div>
    `;

    openModal('video-modal');
  }

  // ==================== 5. HYBRID AI FOOTBALL ANALYST ====================
  function updateAiModeBadges() {
    const studioBadge = document.getElementById('ai-studio-mode-badge');
    const drawerBadge = document.getElementById('ai-drawer-mode-badge');
    let label = 'Lokal Bilimlar Bazasi • Tayyor';
    if (state.aiProvider === 'gemini' && state.aiApiKey) label = 'Google Gemini API • Jonli LLM';
    if (state.aiProvider === 'openai' && state.aiApiKey) label = 'OpenAI GPT API • Jonli LLM';
    if (studioBadge) studioBadge.textContent = label;
    if (drawerBadge) drawerBadge.textContent = label;
  }

  function appendAiMessage(role, text) {
    state.aiMessages.push({ role, text });
    renderAllChatBoxes();
  }

  function renderAllChatBoxes() {
    const boxes = [
      document.getElementById('ai-studio-messages'),
      document.getElementById('ai-drawer-messages')
    ];

    boxes.forEach((box) => {
      if (!box) return;
      box.innerHTML = state.aiMessages.map((msg) => `
        <div class="msg-bubble ${msg.role}">${escapeHtml(msg.text)}</div>
      `).join('');
      box.scrollTop = box.scrollHeight;
    });
  }

  function runLocalFootballNlp(query) {
    const q = normalizeText(query);
    const kb = window.AI_KNOWLEDGE;

    // 1. Comparison detection (e.g. Messi vs Ronaldo, Real Madrid vs Barcelona)
    if (q.includes('taqqos') || q.includes('vs') || q.includes('solishtir') || (q.includes('messi') && q.includes('ronaldo'))) {
      if (q.includes('messi') && q.includes('ronaldo')) {
        return kb.comparisons.messi_vs_ronaldo;
      }
      if ((q.includes('real') || q.includes('madrid')) && (q.includes('barca') || q.includes('barcelona') || q.includes('barselona'))) {
        return kb.comparisons.real_vs_barca;
      }
      if ((q.includes('mbappe') || q.includes('haaland') || q.includes('xoland'))) {
        return kb.comparisons.mbappe_vs_haaland;
      }
    }

    // 2. Ballon d'Or dynamic lookup (by year or record)
    const yearMatch = q.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
    if (yearMatch && (q.includes('oltin') || q.includes('ballon') || q.includes('kim yut') || q.includes('golib'))) {
      const y = Number(yearMatch[1]);
      const found = window.BALLON_DOR_WINNERS.find((w) => w.year === y);
      if (found) {
        return `🏆 ${found.year}-yilgi Oltin To'p (Ballon d'Or) g'olibi:\n\n• Futbolchi: ${found.player} (${found.flag} ${found.country})\n• Klub: ${found.club}\n• Mavsum statistikasi: ${found.goals} gol, ${found.assists} assist\n• Yutgan sovrinlari: ${found.trophies}\n• Tahlil: ${found.note}`;
      }
    }

    // 3. Direct topic matching across rich knowledge entries (100+ items)
    let bestEntry = null;
    let bestScore = 0;

    kb.entries.forEach((entry) => {
      let score = 0;
      entry.keywords.forEach((kw) => {
        const nkw = normalizeText(kw);
        if (q === nkw) score += 20;
        else if (q.includes(nkw)) score += (nkw.length >= 5 ? 8 : 4);
      });
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    });

    if (bestEntry && bestScore >= 4) {
      return bestEntry.answer;
    }

    // 3b. Search inside 60+ Players Encyclopedia (107+ total players with Ballon d'Or archive)
    if (window.PLAYERS_ENCYCLOPEDIA) {
      const pMatch = window.PLAYERS_ENCYCLOPEDIA.find((p) =>
        p.keys.some((k) => q.includes(normalizeText(k)))
      );
      if (pMatch) {
        return `👤 ${pMatch.name} (${pMatch.nation})\n• Pozitsiya: ${pMatch.pos}\n• Ekspert ma'lumoti: ${pMatch.info}`;
      }
    }

    // 4. Search inside Ballon d'Or archive by player name
    const bdPlayer = window.BALLON_DOR_WINNERS.filter((w) => !w.cancelled && normalizeText(w.player).split(' ').some((part) => part.length > 3 && q.includes(part)));
    if (bdPlayer.length > 0) {
      const latest = bdPlayer[bdPlayer.length - 1];
      const years = bdPlayer.map((x) => x.year).join(', ');
      return `✨ ${latest.player} — Oltin To'p tarixidagi yorqin yulduz!\n\n• Yutgan yillari (${bdPlayer.length} marta): ${years}\n• Klub: ${latest.club} (${latest.flag} ${latest.country})\n• Eng so'nggi g'oliblik mavsumi statistikasi: ${latest.goals} gol, ${latest.assists} assist\n• Kuboklar: ${latest.trophies}\n\nBatafsil arxivni yuqoridagi "Oltin To'p" bo'limidan ham ko'rishingiz mumkin.`;
    }

    // 5. Search inside Trophies by name
    const trophyMatch = window.TROPHIES.find((t) => normalizeText(t.name).split(' ').some((part) => part.length > 4 && q.includes(part)));
    if (trophyMatch) {
      return `🏆 ${trophyMatch.name} haqida ensiklopedik ma'lumot:\n\n• Tashkil etilgan yili: ${trophyMatch.founded}\n• Og'irligi / Materiali: ${trophyMatch.specs}\n• Rekordchi: ${trophyMatch.recordHolder}\n• Amaldagi chempion: ${trophyMatch.currentHolder}\n• Fakt: ${trophyMatch.facts}\n• Qiziqarli ma'lumot: ${trophyMatch.funFact}`;
    }

    // 6. Search inside Matches
    const matchFound = window.MATCHES.find((m) => {
      const h = normalizeText(getClub(m.homeId).name);
      const a = normalizeText(getClub(m.awayId).name);
      return q.includes(h) || q.includes(a);
    });
    if (matchFound) {
      const h = getClub(matchFound.homeId);
      const a = getClub(matchFound.awayId);
      return `⚽ O'yin tahlili: ${h.name} ${matchFound.homeScore} - ${matchFound.awayScore} ${a.name} (${matchFound.leagueName})\n\n• Status: ${matchFound.status === 'LIVE' ? `LIVE (${matchFound.minute}')` : matchFound.status}\n• To'pga egalik: ${matchFound.stats.possession[0]}% vs ${matchFound.stats.possession[1]}%\n• Kutilgan gollar (xG): ${matchFound.stats.xg[0]} vs ${matchFound.stats.xg[1]}\n• Zarbalar (Aniq): ${matchFound.stats.shots[0]} (${matchFound.stats.shotsOnTarget[0]}) vs ${matchFound.stats.shots[1]} (${matchFound.stats.shotsOnTarget[1]})\n• Taktik sxemalar: ${matchFound.lineups.home.formation} vs ${matchFound.lineups.away.formation}\n\n"Jonli Natijalar" bo'limida o'yin ustiga bosib vizual maydon sxemasi va 4K gollarni ko'rishingiz mumkin!`;
    }

    // 7. Helpful Expert Fallback
    return kb.fallback;
  }

  async function askLiveLLM(promptText) {
    const sysPrompt = 'Siz ARENA 360° FOOTBALL portalining professional futbol tahlilchisiz. Foydalanuvchi savoliga aniq statistika, taktik tahlil va faktlar bilan o‘zbek tilida (yoki foydalanuvchi so‘ragan tilda) javob bering.';

    if (state.aiProvider === 'openai') {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${state.aiApiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: sysPrompt },
            { role: 'user', content: promptText }
          ],
          temperature: 0.7
        })
      });
      if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
      const data = await resp.json();
      return data.choices[0].message.content;
    }

    if (state.aiProvider === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.aiApiKey)}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${sysPrompt}\n\nSavol: ${promptText}` }] }]
        })
      });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      return data.candidates[0].content.parts[0].text;
    }

    return runLocalFootballNlp(promptText);
  }

  async function handleAiQuestion(rawQuestion) {
    const text = String(rawQuestion || '').trim();
    if (!text) return;

    appendAiMessage('user', text);

    if ((state.aiProvider === 'openai' || state.aiProvider === 'gemini') && state.aiApiKey) {
      appendAiMessage('assistant', '⏳ Jonli AI tahlil qilmoqda...');
      try {
        const reply = await askLiveLLM(text);
        state.aiMessages.pop();
        appendAiMessage('assistant', reply);
        return;
      } catch (err) {
        state.aiMessages.pop();
        const localBackup = runLocalFootballNlp(text);
        appendAiMessage('assistant', `⚠️ Jonli API ulanishida xatolik (${err.message}). Lokal Futbol Bilimlar Bazasi orqali javob:\n\n${localBackup}`);
        return;
      }
    }

    const answer = runLocalFootballNlp(text);
    appendAiMessage('assistant', answer);
  }

  function initAiModule() {
    const chips = window.AI_PROMPT_CHIPS || [];
    const studioChips = document.getElementById('studio-prompt-chips');
    const drawerChips = document.getElementById('drawer-prompt-chips');

    if (studioChips) {
      studioChips.innerHTML = chips.map((c) => `<button class="prompt-chip" type="button">${escapeHtml(c)}</button>`).join('');
      studioChips.querySelectorAll('.prompt-chip').forEach((btn) => {
        btn.addEventListener('click', () => handleAiQuestion(btn.textContent));
      });
    }

    if (drawerChips) {
      drawerChips.innerHTML = chips.map((c) => `<button class="prompt-chip" type="button">${escapeHtml(c)}</button>`).join('');
      drawerChips.querySelectorAll('.prompt-chip').forEach((btn) => {
        btn.addEventListener('click', () => handleAiQuestion(btn.textContent));
      });
    }

    // Welcome message
    appendAiMessage('assistant', "Assalomu alaykum! Men ARENA 360° AI Futbol Ekspertiman ⚽🤖\n\nMendan futbol qoidalari (VAR, ofsayd), taktikalar (Gegenpressing, Tiki-taka), Messi vs Ronaldo, Oltin To'p tarixi, O'zbekiston terma jamoasi yoki bo'lajak o'yinlar tahlili haqida istalgan savol so'rashingiz mumkin!");
    updateAiModeBadges();

    // Forms
    const studioForm = document.getElementById('ai-studio-form');
    const studioInput = document.getElementById('ai-studio-input');
    if (studioForm && studioInput) {
      studioForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = studioInput.value;
        studioInput.value = '';
        handleAiQuestion(val);
      });
    }

    const drawerForm = document.getElementById('ai-drawer-form');
    const drawerInput = document.getElementById('ai-drawer-input');
    if (drawerForm && drawerInput) {
      drawerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = drawerInput.value;
        drawerInput.value = '';
        handleAiQuestion(val);
      });
    }

    // Floating Drawer Controls
    const fab = document.getElementById('ai-fab');
    const drawer = document.getElementById('ai-drawer');
    const closeBtn = document.getElementById('ai-drawer-close');
    const expandBtn = document.getElementById('ai-drawer-expand');

    if (fab && drawer) {
      fab.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        drawer.setAttribute('aria-hidden', String(!isOpen));
      });
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      });
    }
    if (expandBtn && drawer) {
      expandBtn.addEventListener('click', () => {
        drawer.classList.remove('open');
        setRoute('ai');
      });
    }

    // Clear chat
    const clearBtn = document.getElementById('clear-ai-chat-studio');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.aiMessages = [];
        appendAiMessage('assistant', 'Suhbat tozalandi. Yangi futbol savolingizni bering! ⚽');
      });
    }

    // Settings Modal
    ['open-ai-settings-top', 'open-ai-settings-studio', 'ai-drawer-settings'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => {
        document.getElementById('ai-provider-select').value = state.aiProvider;
        document.getElementById('ai-api-key-input').value = state.aiApiKey;
        openModal('ai-settings-modal');
      });
    });

    const settingsForm = document.getElementById('ai-settings-form');
    if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.aiProvider = document.getElementById('ai-provider-select').value;
        state.aiApiKey = document.getElementById('ai-api-key-input').value.trim();
        localStorage.setItem('arena360_ai_provider', state.aiProvider);
        localStorage.setItem('arena360_ai_key', state.aiApiKey);
        updateAiModeBadges();
        closeModal('ai-settings-modal');
      });
    }

    const resetBtn = document.getElementById('ai-reset-key-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.aiProvider = 'local';
        state.aiApiKey = '';
        localStorage.removeItem('arena360_ai_provider');
        localStorage.removeItem('arena360_ai_key');
        document.getElementById('ai-provider-select').value = 'local';
        document.getElementById('ai-api-key-input').value = '';
        updateAiModeBadges();
      });
    }
  }

  // ==================== MODALS CORE ====================
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (id === 'video-modal') {
      const body = document.getElementById('video-modal-body');
      if (body) body.innerHTML = ''; // Stop video playback cleanly
    }
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function initModals() {
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });
  }

  // ==================== FILTER LISTENERS ====================
  function initFilters() {
    // Match status & search
    document.querySelectorAll('#status-filters .status-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.statusFilter = btn.dataset.status;
        document.querySelectorAll('#status-filters .status-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderMatches();
      });
    });

    const matchSearch = document.getElementById('match-search');
    if (matchSearch) {
      matchSearch.addEventListener('input', (e) => {
        state.matchSearch = e.target.value;
        renderMatches();
      });
    }

    // Trophy filters
    document.querySelectorAll('#trophy-category-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trophyCategory = btn.dataset.tcat;
        document.querySelectorAll('#trophy-category-filters .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderTrophies();
      });
    });

    const trophySearch = document.getElementById('trophy-search');
    if (trophySearch) {
      trophySearch.addEventListener('input', (e) => {
        state.trophySearch = e.target.value;
        renderTrophies();
      });
    }

    const trophyYear = document.getElementById('trophy-year-filter');
    if (trophyYear) {
      trophyYear.addEventListener('change', (e) => {
        state.trophyYear = e.target.value;
        renderTrophies();
      });
    }

    // Ballon d'Or filters
    document.querySelectorAll('#bd-decade-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bdDecade = btn.dataset.decade;
        document.querySelectorAll('#bd-decade-filters .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderBallonDor();
      });
    });

    const bdSearch = document.getElementById('bd-search');
    if (bdSearch) {
      bdSearch.addEventListener('input', (e) => {
        state.bdSearch = e.target.value;
        renderBallonDor();
      });
    }

    const bdSort = document.getElementById('bd-sort');
    if (bdSort) {
      bdSort.addEventListener('change', (e) => {
        state.bdSort = e.target.value;
        renderBallonDor();
      });
    }

    // Video filters
    document.querySelectorAll('#video-category-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.videoCategory = btn.dataset.vcat;
        document.querySelectorAll('#video-category-filters .filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderVideos();
      });
    });

    const videoSearch = document.getElementById('video-search');
    if (videoSearch) {
      videoSearch.addEventListener('input', (e) => {
        state.videoSearch = e.target.value;
        renderVideos();
      });
    }
  }

  // ==================== SIMULATED LIVE MINUTE TICKER ====================
  function startLiveClock() {
    state.liveTickInterval = setInterval(() => {
      let updated = false;
      window.MATCHES.forEach((m) => {
        if (m.status === 'LIVE' && m.minute < 90) {
          m.minute += 1;
          updated = true;
        }
      });
      if (updated && state.route === 'live') {
        renderMatches();
        renderTicker();
      }
    }, 30000);
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initModals();
    initFilters();
    renderTicker();
    renderHero();
    renderLeagueFilters();
    renderMatches();
    renderTrophies();
    renderBallonDorRecords();
    renderBallonDor();
    renderVideos();
    initAiModule();
    startLiveClock();
  });
})();
