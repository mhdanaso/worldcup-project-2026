/**
 * FIFA World Cup 2026 — Core Application Logic
 * Renders matches, groups, venues, live section, favorites dashboard
 * Integrates with football-data.org v4 live API with local data fallback
 */

(function () {
  'use strict';

  // ─── State ──────────────────────────────────────────
  const state = {
    currentTimezone: 'IST',
    currentStageFilter: 'all',
    currentGroupFilter: 'all',
    currentDateFilter: 'all',
    searchQuery: '',
    showFavoritesOnly: false,
    favorites: JSON.parse(localStorage.getItem('wc2026_favorites') || '[]'),
    activeNavSection: 'schedule',
    venueCountry: 'all',
    apiConnected: false,
  };

  // ─── FIFA Code to ISO mapping for flag images ──────
  const FIFA_TO_ISO = {
    'MEX': 'mx', 'RSA': 'za', 'KOR': 'kr', 'CZE': 'cz',
    'CAN': 'ca', 'ITA': 'it', 'QAT': 'qa', 'SUI': 'ch',
    'BRA': 'br', 'MAR': 'ma', 'HAI': 'ht', 'SCO': 'gb-sct',
    'USA': 'us', 'PAR': 'py', 'AUS': 'au', 'TUR': 'tr',
    'GER': 'de', 'CUW': 'cw', 'CIV': 'ci', 'ECU': 'ec',
    'NED': 'nl', 'JPN': 'jp', 'POL': 'pl', 'TUN': 'tn',
    'BEL': 'be', 'EGY': 'eg', 'IRN': 'ir', 'NZL': 'nz',
    'ESP': 'es', 'CPV': 'cv', 'KSA': 'sa', 'URU': 'uy',
    'FRA': 'fr', 'SEN': 'sn', 'IRQ': 'iq', 'NOR': 'no',
    'ARG': 'ar', 'ALG': 'dz', 'AUT': 'at', 'JOR': 'jo',
    'POR': 'pt', 'COD': 'cd', 'UZB': 'uz', 'COL': 'co',
    'ENG': 'gb-eng', 'CRO': 'hr', 'GHA': 'gh', 'PAN': 'pa',
    'BIH': 'ba', 'CHN': 'cn', 'CMR': 'cm', 'CRC': 'cr',
    'DEN': 'dk', 'SRB': 'rs', 'SWE': 'se', 'WAL': 'gb-wls'
  };

  function getFlagUrl(fifaCode, size) {
    size = size || 40;
    if (!fifaCode || fifaCode === 'TBD') return '';
    const iso = FIFA_TO_ISO[fifaCode];
    if (!iso) return '';
    return `https://flagcdn.com/w${size}/${iso}.png`;
  }

  function getFlagImg(fifaCode, teamName, cssClass) {
    const url = getFlagUrl(fifaCode, 40);
    if (!url) return `<span class="flag-placeholder ${cssClass || ''}"></span>`;
    return `<img src="${url}" alt="${teamName || fifaCode}" class="flag-img ${cssClass || ''}" loading="lazy">`;
  }

  // ─── Utility Functions ──────────────────────────────
  function to12Hour(h, m) {
    const period = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${pad(m)} ${period}`;
  }

  function formatTimeForTimezone(dateUTC, timeUTC, tz) {
    const [year, month, day] = dateUTC.split('-').map(Number);
    const [hours, minutes] = timeUTC.split(':').map(Number);
    const utcDate = new Date(Date.UTC(year, month - 1, day, hours, minutes));

    if (tz === 'UTC') {
      return {
        time: to12Hour(utcDate.getUTCHours(), utcDate.getUTCMinutes()),
        date: formatDate(utcDate, true),
        dateObj: utcDate,
        label: 'UTC'
      };
    } else if (tz === 'IST') {
      const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000));
      return {
        time: to12Hour(istDate.getUTCHours(), istDate.getUTCMinutes()),
        date: formatDate(istDate, true),
        dateObj: istDate,
        label: 'IST'
      };
    } else {
      return {
        time: to12Hour(utcDate.getHours(), utcDate.getMinutes()),
        date: formatDate(utcDate, false),
        dateObj: utcDate,
        label: 'Local'
      };
    }
  }

  function pad(n) { return n.toString().padStart(2, '0'); }

  function formatDate(date, isUTC) {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const d = isUTC ? date.getUTCDay() : date.getDay();
    const dd = isUTC ? date.getUTCDate() : date.getDate();
    const mm = isUTC ? date.getUTCMonth() : date.getMonth();
    return `${days[d]}, ${dd} ${months[mm]}`;
  }

  function formatFullDate(dateUTC) {
    const [year, month, day] = dateUTC.split('-').map(Number);
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const d = new Date(year, month - 1, day);
    return `${days[d.getDay()]}, ${day} ${months[month - 1]}`;
  }

  function getISTDateKey(dateUTC, timeUTC) {
    const [year, month, day] = dateUTC.split('-').map(Number);
    const [hours, minutes] = timeUTC.split(':').map(Number);
    const utcDate = new Date(Date.UTC(year, month - 1, day, hours, minutes));
    const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000));
    return `${istDate.getUTCFullYear()}-${pad(istDate.getUTCMonth() + 1)}-${pad(istDate.getUTCDate())}`;
  }

  function getStageName(stage) {
    const names = {
      'group': 'Group Stage', 'round32': 'Round of 32', 'round16': 'Round of 16',
      'quarter': 'Quarter-Finals', 'quarterfinal': 'Quarter-Finals',
      'semi': 'Semi-Finals', 'semifinal': 'Semi-Finals',
      'third': 'Third Place', 'third_place': 'Third Place', 'final': 'Final'
    };
    return names[stage] || stage;
  }

  function isFavorite(teamCode) { return state.favorites.includes(teamCode); }

  function toggleFavorite(teamCode) {
    const idx = state.favorites.indexOf(teamCode);
    if (idx === -1) {
      state.favorites.push(teamCode);
      showToast(`Added ${TEAMS[teamCode]?.name || teamCode} to favorites`, 'success');
    } else {
      state.favorites.splice(idx, 1);
      showToast(`Removed ${TEAMS[teamCode]?.name || teamCode} from favorites`, 'info');
    }
    localStorage.setItem('wc2026_favorites', JSON.stringify(state.favorites));
    updateFavoritesCount();
    renderTeamsPicker();
    renderFavoritesSection();
  }

  function updateFavoritesCount() {
    const badge = document.getElementById('favorites-count');
    if (!badge) return;
    const count = state.favorites.length;
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  }

  // ─── Match Card Renderer ───────────────────────────
  function createMatchCard(match, isLarge) {
    const homeTeam = TEAMS[match.home] || { name: match.homeLabel || 'TBD', code: match.home };
    const awayTeam = TEAMS[match.away] || { name: match.awayLabel || 'TBD', code: match.away };
    const timeInfo = formatTimeForTimezone(match.dateUTC, match.timeUTC, state.currentTimezone);
    const venue = VENUES[match.venue];
    const isLive = match.status === 'live';
    const isCompleted = match.status === 'completed';

    const card = document.createElement('div');
    card.className = `match-card glass animate-in${isLive ? ' live' : ''}${isLarge ? ' large' : ''}`;
    card.dataset.matchId = match.id;

    const statusClass = isLive ? 'status-live' : isCompleted ? 'status-completed' : 'status-upcoming';
    const statusText = isLive ? '<span class="live-dot"></span> LIVE' : isCompleted ? 'FT' : 'Upcoming';

    const homeFlag = getFlagImg(homeTeam.code || match.home, homeTeam.name, 'team-flag');
    const awayFlag = getFlagImg(awayTeam.code || match.away, awayTeam.name, 'team-flag');

    const centerContent = isCompleted || isLive
      ? `<span class="score">${match.homeScore ?? '-'}</span><span class="score-sep">-</span><span class="score">${match.awayScore ?? '-'}</span>`
      : `<span class="match-time-display">${timeInfo.time}</span>`;

    card.innerHTML = `
      <div class="card-header">
        <span class="card-date">${timeInfo.date}</span>
        <span class="match-status ${statusClass}">${statusText}</span>
      </div>
      <div class="card-teams">
        <div class="card-team card-team-home">
          <span class="card-team-name">${homeTeam.name}</span>
          ${homeFlag}
        </div>
        <div class="card-center">${centerContent}</div>
        <div class="card-team card-team-away">
          ${awayFlag}
          <span class="card-team-name">${awayTeam.name}</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-stage">${getStageName(match.stage)}${match.group ? ` · Group ${match.group}` : ''}</span>
        <span class="card-venue">${venue ? `${venue.name}, ${venue.city}` : 'TBD'}</span>
      </div>
    `;

    // Click to open modal
    card.addEventListener('click', () => openMatchModal(match));

    return card;
  }

  // ─── Match Detail Modal ────────────────────────────
  function openMatchModal(match) {
    const modal = document.getElementById('match-modal');
    const content = document.getElementById('modal-content');
    if (!modal || !content) return;

    const homeTeam = TEAMS[match.home] || { name: match.homeLabel || 'TBD', code: match.home };
    const awayTeam = TEAMS[match.away] || { name: match.awayLabel || 'TBD', code: match.away };
    const timeInfo = formatTimeForTimezone(match.dateUTC, match.timeUTC, state.currentTimezone);
    const venue = VENUES[match.venue];
    const isLive = match.status === 'live';
    const isCompleted = match.status === 'completed';

    const homeFlag = getFlagImg(homeTeam.code || match.home, homeTeam.name, 'modal-flag');
    const awayFlag = getFlagImg(awayTeam.code || match.away, awayTeam.name, 'modal-flag');

    const centerContent = isCompleted || isLive
      ? `<div class="modal-score"><span>${match.homeScore ?? '-'}</span><span class="modal-score-sep">-</span><span>${match.awayScore ?? '-'}</span></div>`
      : `<div class="modal-kickoff"><span class="modal-time">${timeInfo.time}</span><span class="modal-tz">${timeInfo.label}</span></div>`;

    content.innerHTML = `
      <div class="modal-match-status ${isLive ? 'status-live' : ''}">${isLive ? '<span class="live-dot"></span> LIVE' : isCompleted ? 'Full Time' : 'Upcoming'}</div>
      <div class="modal-teams">
        <div class="modal-team">
          ${homeFlag}
          <span class="modal-team-name">${homeTeam.name}</span>
          ${homeTeam.group ? `<span class="modal-team-group">Group ${homeTeam.group}</span>` : ''}
        </div>
        ${centerContent}
        <div class="modal-team">
          ${awayFlag}
          <span class="modal-team-name">${awayTeam.name}</span>
          ${awayTeam.group ? `<span class="modal-team-group">Group ${awayTeam.group}</span>` : ''}
        </div>
      </div>
      <div class="modal-details">
        <div class="modal-detail-row">
          <span class="modal-detail-label">Date</span>
          <span class="modal-detail-value">${timeInfo.date}</span>
        </div>
        <div class="modal-detail-row">
          <span class="modal-detail-label">Kick-off</span>
          <span class="modal-detail-value">${timeInfo.time} ${timeInfo.label}</span>
        </div>
        <div class="modal-detail-row">
          <span class="modal-detail-label">Stage</span>
          <span class="modal-detail-value">${getStageName(match.stage)}${match.group ? ` · Group ${match.group}` : ''}</span>
        </div>
        <div class="modal-detail-row">
          <span class="modal-detail-label">Venue</span>
          <span class="modal-detail-value">${venue ? `${venue.name}` : 'TBD'}</span>
        </div>
        ${venue ? `<div class="modal-detail-row">
          <span class="modal-detail-label">City</span>
          <span class="modal-detail-value">${venue.city}, ${venue.country}</span>
        </div>
        <div class="modal-detail-row">
          <span class="modal-detail-label">Capacity</span>
          <span class="modal-detail-value">${venue.capacity?.toLocaleString()} seats</span>
        </div>` : ''}
      </div>
      <button class="modal-share-btn" id="modal-share-btn">Copy Match Details</button>
    `;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Share button
    const shareBtn = document.getElementById('modal-share-btn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => shareMatch(match));
    }
  }

  function closeMatchModal() {
    const modal = document.getElementById('match-modal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  function shareMatch(match) {
    const homeTeam = TEAMS[match.home] || { name: 'TBD' };
    const awayTeam = TEAMS[match.away] || { name: 'TBD' };
    const timeInfo = formatTimeForTimezone(match.dateUTC, match.timeUTC, 'IST');
    const venue = VENUES[match.venue];
    const text = `FIFA World Cup 2026\n${homeTeam.name} vs ${awayTeam.name}\n${timeInfo.date} · ${timeInfo.time} IST\n${venue ? venue.name + ', ' + venue.city : 'TBD'}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast('Match details copied!', 'success'));
    }
  }

  // ─── Live / Today Section ──────────────────────────
  function renderLiveSection() {
    const container = document.getElementById('live-matches-container');
    const noLive = document.getElementById('no-live-matches');
    const subtitle = document.getElementById('live-subtitle');
    if (!container) return;

    const allMatches = getAllMatches();
    const now = new Date();
    const todayIST = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));
    const todayKey = `${todayIST.getUTCFullYear()}-${pad(todayIST.getUTCMonth() + 1)}-${pad(todayIST.getUTCDate())}`;

    // Live matches
    const liveMatches = allMatches.filter(m => m.status === 'live');
    // Today's matches
    const todayMatches = allMatches.filter(m => {
      const matchKey = getISTDateKey(m.dateUTC, m.timeUTC);
      return matchKey === todayKey && m.status !== 'live';
    });

    // Next upcoming match if nothing today
    let nextMatch = null;
    if (liveMatches.length === 0 && todayMatches.length === 0) {
      const upcoming = allMatches
        .filter(m => m.status === 'upcoming')
        .sort((a, b) => new Date(`${a.dateUTC}T${a.timeUTC}:00Z`) - new Date(`${b.dateUTC}T${b.timeUTC}:00Z`));
      nextMatch = upcoming[0] || null;
    }

    // Update nav live indicator
    const navDot = document.getElementById('nav-live-dot');
    if (navDot) navDot.style.display = liveMatches.length > 0 ? 'inline-block' : 'none';

    // Clear container (keep noLive element)
    container.querySelectorAll('.match-card, .live-next-match').forEach(el => el.remove());

    if (liveMatches.length > 0) {
      noLive.style.display = 'none';
      if (subtitle) subtitle.textContent = `${liveMatches.length} match${liveMatches.length > 1 ? 'es' : ''} live now`;
      liveMatches.forEach(m => container.appendChild(createMatchCard(m, true)));
    }

    if (todayMatches.length > 0) {
      noLive.style.display = 'none';
      if (subtitle && liveMatches.length === 0) subtitle.textContent = `${todayMatches.length} match${todayMatches.length > 1 ? 'es' : ''} today`;
      todayMatches.forEach(m => container.appendChild(createMatchCard(m, false)));
    }

    if (liveMatches.length === 0 && todayMatches.length === 0) {
      if (nextMatch) {
        noLive.style.display = 'none';
        const homeTeam = TEAMS[nextMatch.home] || { name: nextMatch.homeLabel || 'TBD', code: nextMatch.home };
        const awayTeam = TEAMS[nextMatch.away] || { name: nextMatch.awayLabel || 'TBD', code: nextMatch.away };
        const timeInfo = formatTimeForTimezone(nextMatch.dateUTC, nextMatch.timeUTC, state.currentTimezone);
        const nextEl = document.createElement('div');
        nextEl.className = 'live-next-match glass animate-in';
        nextEl.innerHTML = `
          <span class="next-label">Next Match</span>
          <div class="next-teams">
            ${getFlagImg(homeTeam.code || nextMatch.home, homeTeam.name, 'next-flag')}
            <span class="next-team-name">${homeTeam.name}</span>
            <span class="next-vs">vs</span>
            <span class="next-team-name">${awayTeam.name}</span>
            ${getFlagImg(awayTeam.code || nextMatch.away, awayTeam.name, 'next-flag')}
          </div>
          <span class="next-time">${timeInfo.date} · ${timeInfo.time} ${timeInfo.label}</span>
        `;
        nextEl.addEventListener('click', () => openMatchModal(nextMatch));
        container.appendChild(nextEl);
      } else {
        noLive.style.display = 'flex';
      }
    }

    // Animate
    requestAnimationFrame(() => {
      if (window._observeNewAnimations) window._observeNewAnimations();
    });
  }

  // ─── Render Matches ─────────────────────────────────
  function getAllMatches() {
    return [...GROUP_MATCHES, ...KNOCKOUT_MATCHES].sort((a, b) => {
      const dateA = new Date(`${a.dateUTC}T${a.timeUTC}:00Z`);
      const dateB = new Date(`${b.dateUTC}T${b.timeUTC}:00Z`);
      return dateA - dateB;
    });
  }

  function filterMatches(matches) {
    return matches.filter(match => {
      if (state.currentStageFilter !== 'all') {
        const stageMap = {
          'group': ['group'], 'round32': ['round32'], 'round16': ['round16'],
          'quarter': ['quarter', 'quarterfinal'], 'semi': ['semi', 'semifinal'],
          'final': ['final', 'third', 'third_place']
        };
        const allowed = stageMap[state.currentStageFilter] || [state.currentStageFilter];
        if (!allowed.includes(match.stage)) return false;
      }
      if (state.currentGroupFilter !== 'all' && match.group !== state.currentGroupFilter) return false;
      if (state.currentDateFilter !== 'all') {
        if (getISTDateKey(match.dateUTC, match.timeUTC) !== state.currentDateFilter) return false;
      }
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const home = TEAMS[match.home];
        const away = TEAMS[match.away];
        const hn = home ? home.name.toLowerCase() : (match.homeLabel || '').toLowerCase();
        const an = away ? away.name.toLowerCase() : (match.awayLabel || '').toLowerCase();
        if (!hn.includes(q) && !an.includes(q) && !(match.home||'').toLowerCase().includes(q) && !(match.away||'').toLowerCase().includes(q)) return false;
      }
      if (state.showFavoritesOnly) {
        if (!isFavorite(match.home) && !isFavorite(match.away)) return false;
      }
      return true;
    });
  }

  function renderMatches() {
    const container = document.getElementById('matches-container');
    const noResults = document.getElementById('no-results');
    const loading = document.getElementById('loading-state');
    if (loading) loading.remove();

    const filtered = filterMatches(getAllMatches());
    container.innerHTML = '';

    if (filtered.length === 0) {
      noResults.classList.remove('hidden');
      return;
    }
    noResults.classList.add('hidden');

    const grouped = {};
    filtered.forEach(match => {
      const dateKey = getISTDateKey(match.dateUTC, match.timeUTC);
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push(match);
    });

    Object.keys(grouped).sort().forEach(dateKey => {
      const dayMatches = grouped[dateKey];
      const dayHeader = document.createElement('div');
      dayHeader.className = 'match-day animate-in';
      dayHeader.innerHTML = `
        <h3 class="match-day-title">${formatFullDate(dateKey)}</h3>
        <span class="match-day-count">${dayMatches.length} match${dayMatches.length > 1 ? 'es' : ''}</span>
      `;
      container.appendChild(dayHeader);

      const grid = document.createElement('div');
      grid.className = 'matches-grid';
      dayMatches.forEach(match => grid.appendChild(createMatchCard(match)));
      container.appendChild(grid);
    });

    requestAnimationFrame(() => {
      if (window._observeNewAnimations) window._observeNewAnimations();
    });
  }

  // ─── Render Groups ──────────────────────────────────
  function renderGroups() {
    const grid = document.getElementById('groups-grid');
    if (!grid) return;
    grid.innerHTML = '';

    Object.keys(GROUPS).sort().forEach(groupKey => {
      const group = GROUPS[groupKey];
      const card = document.createElement('div');
      card.className = 'group-card glass animate-in';

      const standingsHTML = group.teams.map((code, idx) => {
        const team = TEAMS[code];
        if (!team) return '';
        // Use live standings data if available, otherwise show zeros
        const stats = group.standings
          ? group.standings.find(s => s.code === code)
          : null;
        const played = stats ? stats.played : 0;
        const won = stats ? stats.won : 0;
        const draw = stats ? stats.draw : 0;
        const lost = stats ? stats.lost : 0;
        const pts = stats ? stats.points : 0;
        return `
          <div class="standings-row${idx < 2 ? ' qualified' : ''}${isFavorite(code) ? ' is-fav' : ''}">
            <span class="standings-pos">${idx + 1}</span>
            <span class="standings-team">
              ${getFlagImg(code, team.name, 'standings-flag')}
              <span>${team.name}</span>
            </span>
            <span class="standings-stat">${played}</span>
            <span class="standings-stat">${won}</span>
            <span class="standings-stat">${draw}</span>
            <span class="standings-stat">${lost}</span>
            <span class="standings-pts">${pts}</span>
            <button class="fav-btn${isFavorite(code) ? ' active' : ''}" data-team="${code}" title="Follow ${team.name}">★</button>
          </div>
        `;
      }).join('');

      card.innerHTML = `
        <div class="group-card-header">
          <h3 class="group-card-title">Group ${groupKey}</h3>
        </div>
        <div class="group-standings">
          <div class="standings-header">
            <span class="standings-pos">#</span>
            <span class="standings-team">Team</span>
            <span class="standings-stat">P</span>
            <span class="standings-stat">W</span>
            <span class="standings-stat">D</span>
            <span class="standings-stat">L</span>
            <span class="standings-pts">Pts</span>
            <span class="standings-fav"></span>
          </div>
          ${standingsHTML}
        </div>
      `;

      card.querySelectorAll('.fav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavorite(btn.dataset.team);
          renderGroups();
          renderMatches();
        });
      });

      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      if (window._observeNewAnimations) window._observeNewAnimations();
    });
  }

  // ─── Enhanced Favorites Section ────────────────────
  function renderTeamsPicker() {
    const picker = document.getElementById('teams-picker');
    if (!picker) return;
    picker.innerHTML = '';

    const teamCodes = Object.keys(TEAMS).sort((a, b) => TEAMS[a].name.localeCompare(TEAMS[b].name));

    teamCodes.forEach(code => {
      const team = TEAMS[code];
      const chip = document.createElement('button');
      chip.className = `team-chip${isFavorite(code) ? ' active' : ''}`;
      chip.dataset.team = code;
      chip.innerHTML = `${getFlagImg(code, team.name, 'chip-flag')} <span>${team.name}</span>`;
      chip.addEventListener('click', () => {
        toggleFavorite(code);
        renderMatches();
      });
      picker.appendChild(chip);
    });
  }

  function renderFavoritesSection() {
    const dashboard = document.getElementById('favorites-dashboard');
    const dashGrid = document.getElementById('fav-dashboard-grid');
    const matchesContainer = document.getElementById('favorites-matches');
    const noFav = document.getElementById('no-favorites');

    if (!dashboard || !dashGrid || !matchesContainer || !noFav) return;

    if (state.favorites.length === 0) {
      dashboard.style.display = 'none';
      noFav.style.display = 'flex';
      matchesContainer.querySelectorAll('.match-day, .matches-grid, .fav-section-label').forEach(el => el.remove());
      return;
    }

    noFav.style.display = 'none';
    dashboard.style.display = 'block';

    // Build team dashboard cards
    dashGrid.innerHTML = '';
    const allMatches = getAllMatches();

    state.favorites.forEach(code => {
      const team = TEAMS[code];
      if (!team) return;

      // Find next match for this team
      const now = new Date();
      const teamMatches = allMatches.filter(m => m.home === code || m.away === code);
      const nextMatch = teamMatches.find(m => {
        const d = new Date(`${m.dateUTC}T${m.timeUTC}:00Z`);
        return d > now && m.status === 'upcoming';
      });
      const completedMatches = teamMatches.filter(m => m.status === 'completed');
      const totalMatches = teamMatches.length;

      // Group position
      const groupTeams = GROUPS[team.group]?.teams || [];
      const groupPos = groupTeams.indexOf(code) + 1;

      const card = document.createElement('div');
      card.className = 'fav-team-card glass animate-in';

      let nextMatchHTML = '';
      if (nextMatch) {
        const opponent = nextMatch.home === code ? nextMatch.away : nextMatch.home;
        const oppTeam = TEAMS[opponent] || { name: opponent, code: opponent };
        const timeInfo = formatTimeForTimezone(nextMatch.dateUTC, nextMatch.timeUTC, state.currentTimezone);
        nextMatchHTML = `
          <div class="fav-next-match">
            <span class="fav-next-label">Next Match</span>
            <div class="fav-next-opponent">
              <span>vs</span>
              ${getFlagImg(oppTeam.code || opponent, oppTeam.name, 'fav-opp-flag')}
              <span class="fav-opp-name">${oppTeam.name}</span>
            </div>
            <span class="fav-next-time">${timeInfo.date} · ${timeInfo.time} ${timeInfo.label}</span>
          </div>
        `;
      } else {
        nextMatchHTML = `<div class="fav-next-match"><span class="fav-next-label">No upcoming matches</span></div>`;
      }

      card.innerHTML = `
        <div class="fav-team-header">
          ${getFlagImg(code, team.name, 'fav-flag')}
          <div class="fav-team-info">
            <span class="fav-team-name">${team.name}</span>
            <span class="fav-team-meta">Group ${team.group} · ${team.confederation}</span>
          </div>
          <button class="fav-remove-btn" data-team="${code}" title="Remove">×</button>
        </div>
        <div class="fav-team-stats">
          <div class="fav-stat">
            <span class="fav-stat-value">${groupPos}</span>
            <span class="fav-stat-label">Group Pos</span>
          </div>
          <div class="fav-stat">
            <span class="fav-stat-value">${completedMatches.length}/${totalMatches}</span>
            <span class="fav-stat-label">Played</span>
          </div>
          <div class="fav-stat">
            <span class="fav-stat-value">0</span>
            <span class="fav-stat-label">Points</span>
          </div>
        </div>
        ${nextMatchHTML}
      `;

      card.querySelectorAll('.fav-remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavorite(btn.dataset.team);
          renderMatches();
        });
      });

      dashGrid.appendChild(card);
    });

    // Render favorite team matches below
    matchesContainer.querySelectorAll('.match-day, .matches-grid, .fav-section-label').forEach(el => el.remove());

    const favMatches = allMatches.filter(m => isFavorite(m.home) || isFavorite(m.away));
    if (favMatches.length > 0) {
      const label = document.createElement('h3');
      label.className = 'fav-section-label';
      label.textContent = 'All Matches for Your Teams';
      matchesContainer.appendChild(label);

      const grouped = {};
      favMatches.forEach(match => {
        const dateKey = getISTDateKey(match.dateUTC, match.timeUTC);
        if (!grouped[dateKey]) grouped[dateKey] = [];
        grouped[dateKey].push(match);
      });

      Object.keys(grouped).sort().forEach(dateKey => {
        const dayMatches = grouped[dateKey];
        const dayHeader = document.createElement('div');
        dayHeader.className = 'match-day';
        dayHeader.innerHTML = `
          <h3 class="match-day-title">${formatFullDate(dateKey)}</h3>
          <span class="match-day-count">${dayMatches.length} match${dayMatches.length > 1 ? 'es' : ''}</span>
        `;
        matchesContainer.appendChild(dayHeader);

        const grid = document.createElement('div');
        grid.className = 'matches-grid';
        dayMatches.forEach(match => grid.appendChild(createMatchCard(match)));
        matchesContainer.appendChild(grid);
      });
    }

    // Animate dashboard cards
    requestAnimationFrame(() => {
      if (window._observeNewAnimations) window._observeNewAnimations();
    });
  }

  // ─── Populate Date Filter ───────────────────────────
  function populateDateFilter() {
    const select = document.getElementById('date-filter');
    if (!select) return;
    const dates = new Set();
    getAllMatches().forEach(match => dates.add(getISTDateKey(match.dateUTC, match.timeUTC)));
    [...dates].sort().forEach(dateKey => {
      const opt = document.createElement('option');
      opt.value = dateKey;
      opt.textContent = formatFullDate(dateKey);
      select.appendChild(opt);
    });
  }

  // ─── API Integration (football-data.org v4) ────────
  async function tryConnectAPI() {
    if (typeof WC_API === 'undefined') return;
    const statusEl = document.getElementById('api-status');
    const statusText = document.getElementById('api-status-text');
    const updatedEl = document.getElementById('api-updated');

    try {
      // Fetch matches and standings in parallel
      const [matches, standings] = await Promise.all([
        WC_API.fetchMatches(),
        WC_API.fetchGroups(),
      ]);

      if (matches && matches.length > 0) {
        // Merge live data into local arrays so all existing render functions work
        WC_API.mergeMatchesIntoLocal(matches);
        state.apiConnected = true;

        if (statusEl) statusEl.style.display = 'flex';
        if (statusText) statusText.textContent = 'Connected to football-data.org';
        if (updatedEl) updatedEl.textContent = 'Just now';

        // Merge standings if available
        if (standings) {
          WC_API.mergeStandingsIntoLocal(standings);
        }

        // Re-render everything with fresh data
        renderMatches();
        renderGroups();
        renderLiveSection();
        renderFavoritesSection();

        // Start polling for live updates
        WC_API.startPolling((newMatches) => {
          WC_API.mergeMatchesIntoLocal(newMatches);
          if (updatedEl) updatedEl.textContent = WC_API.getStatus().lastUpdatedText;
          renderMatches();
          renderGroups();
          renderLiveSection();
          renderFavoritesSection();
        });

        showToast('Connected to football-data.org live API', 'success');
      }
    } catch (err) {
      console.warn('[App] football-data.org connection failed, using local data:', err.message);
      if (statusEl) statusEl.style.display = 'none';
    }
  }

  // ─── Event Listeners ───────────────────────────────
  function setupEventListeners() {
    // Stage filter
    document.getElementById('stage-filter')?.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('#stage-filter .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        state.currentStageFilter = e.target.dataset.stage;
        renderMatches();
      }
    });

    // Group filter
    document.getElementById('group-filter')?.addEventListener('change', (e) => {
      state.currentGroupFilter = e.target.value;
      renderMatches();
    });

    // Date filter
    document.getElementById('date-filter')?.addEventListener('change', (e) => {
      state.currentDateFilter = e.target.value;
      renderMatches();
    });

    // Search
    document.getElementById('search-input')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      renderMatches();
    });

    // Favorites filter
    document.getElementById('favorites-filter-btn')?.addEventListener('click', (e) => {
      state.showFavoritesOnly = !state.showFavoritesOnly;
      e.target.classList.toggle('active', state.showFavoritesOnly);
      renderMatches();
    });

    // Nav active
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // Mobile nav
    document.getElementById('nav-toggle')?.addEventListener('click', () => {
      document.getElementById('nav-links')?.classList.toggle('open');
      document.getElementById('nav-toggle')?.classList.toggle('open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        document.getElementById('nav-links')?.classList.remove('open');
        document.getElementById('nav-toggle')?.classList.remove('open');
      });
    });

    // Scroll to top + navbar scroll
    const scrollBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
      if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 600);
      const nav = document.getElementById('main-nav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    });
    scrollBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Intersection observer — observe ALL animated elements with staggered reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Stop observing once revealed
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    // Observe all current .animate-in elements
    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

    // Re-observe dynamically added elements after renders
    const observeNew = () => {
      document.querySelectorAll('.animate-in:not(.visible)').forEach(el => observer.observe(el));
    };
    window._observeNewAnimations = observeNew;

    // Smooth active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { threshold: 0.2, rootMargin: '-72px 0px -50% 0px' });
    sections.forEach(s => sectionObserver.observe(s));

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMatchModal();
        if (document.activeElement?.tagName !== 'INPUT') {
          state.searchQuery = '';
          const input = document.getElementById('search-input');
          if (input) input.value = '';
          renderMatches();
        }
      }
    });

    // Timezone selector
    document.getElementById('tz-selector')?.addEventListener('click', (e) => {
      if (e.target.classList.contains('tz-btn')) {
        document.querySelectorAll('.tz-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        state.currentTimezone = e.target.dataset.tz;
        renderMatches();
        renderLiveSection();
        renderFavoritesSection();
      }
    });

    // Modal close
    document.getElementById('modal-close')?.addEventListener('click', closeMatchModal);
    document.getElementById('match-modal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeMatchModal();
    });
  }

  // ─── Toast ─────────────────────────────────────────
  function showToast(message, type) {
    type = type || 'info';
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
  window.showToast = showToast;

  // ─── Initialize ─────────────────────────────────────
  function init() {
    populateDateFilter();
    setupEventListeners();
    renderMatches();
    renderGroups();

    renderTeamsPicker();
    renderFavoritesSection();
    renderLiveSection();
    updateFavoritesCount();

    // Remove loading state
    const loading = document.getElementById('loading-state');
    if (loading) loading.remove();

    // Try connecting to live API
    tryConnectAPI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
