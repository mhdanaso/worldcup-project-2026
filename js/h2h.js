/**
 * FIFA World Cup 2026™ — Head-to-Head Team Comparison
 * Historical data, stats comparison, and winning probability
 */
(function () {
  'use strict';

  // ─── Historical Data ────────────────────────────────────
  // FIFA ranking (June 2026 approx), WC apps, WC titles, continental titles, all-time H2H
  const HISTORY = {
    ARG: { rank: 1, wcApps: 18, wcTitles: 3, wcBest: 'Winner', confTitles: 15, elo: 2080 },
    FRA: { rank: 2, wcApps: 16, wcTitles: 2, wcBest: 'Winner', confTitles: 2, elo: 2050 },
    BRA: { rank: 3, wcApps: 22, wcTitles: 5, wcBest: 'Winner', confTitles: 9, elo: 2010 },
    ENG: { rank: 4, wcApps: 16, wcTitles: 1, wcBest: 'Winner', confTitles: 0, elo: 1990 },
    BEL: { rank: 5, wcApps: 14, wcTitles: 0, wcBest: '3rd Place', confTitles: 0, elo: 1970 },
    NED: { rank: 6, wcApps: 11, wcTitles: 0, wcBest: 'Runner-up', confTitles: 1, elo: 1960 },
    POR: { rank: 7, wcApps: 8, wcTitles: 0, wcBest: '3rd Place', confTitles: 1, elo: 1970 },
    ESP: { rank: 8, wcApps: 16, wcTitles: 1, wcBest: 'Winner', confTitles: 4, elo: 1965 },
    ITA: { rank: 9, wcApps: 18, wcTitles: 4, wcBest: 'Winner', confTitles: 2, elo: 1940 },
    GER: { rank: 10, wcApps: 20, wcTitles: 4, wcBest: 'Winner', confTitles: 3, elo: 1950 },
    CRO: { rank: 11, wcApps: 6, wcTitles: 0, wcBest: 'Runner-up', confTitles: 0, elo: 1920 },
    COL: { rank: 12, wcApps: 6, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 1, elo: 1900 },
    URU: { rank: 13, wcApps: 14, wcTitles: 2, wcBest: 'Winner', confTitles: 15, elo: 1910 },
    USA: { rank: 14, wcApps: 11, wcTitles: 0, wcBest: '3rd Place', confTitles: 7, elo: 1870 },
    MAR: { rank: 15, wcApps: 6, wcTitles: 0, wcBest: '4th Place', confTitles: 1, elo: 1860 },
    MEX: { rank: 16, wcApps: 17, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 11, elo: 1850 },
    SUI: { rank: 17, wcApps: 12, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 0, elo: 1840 },
    JPN: { rank: 18, wcApps: 7, wcTitles: 0, wcBest: 'Round of 16', confTitles: 4, elo: 1830 },
    SEN: { rank: 19, wcApps: 3, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 1, elo: 1820 },
    IRN: { rank: 20, wcApps: 6, wcTitles: 0, wcBest: 'Group Stage', confTitles: 3, elo: 1800 },
    KOR: { rank: 21, wcApps: 11, wcTitles: 0, wcBest: '4th Place', confTitles: 2, elo: 1810 },
    AUS: { rank: 22, wcApps: 6, wcTitles: 0, wcBest: 'Round of 16', confTitles: 1, elo: 1790 },
    TUR: { rank: 23, wcApps: 2, wcTitles: 0, wcBest: '3rd Place', confTitles: 0, elo: 1810 },
    ECU: { rank: 24, wcApps: 4, wcTitles: 0, wcBest: 'Round of 16', confTitles: 0, elo: 1780 },
    AUT: { rank: 25, wcApps: 7, wcTitles: 0, wcBest: '3rd Place', confTitles: 0, elo: 1790 },
    CAN: { rank: 26, wcApps: 2, wcTitles: 0, wcBest: 'Group Stage', confTitles: 8, elo: 1770 },
    POL: { rank: 27, wcApps: 9, wcTitles: 0, wcBest: '3rd Place', confTitles: 0, elo: 1780 },
    TUN: { rank: 28, wcApps: 6, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1760 },
    NOR: { rank: 29, wcApps: 3, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1730 },
    QAT: { rank: 30, wcApps: 2, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1700 },
    ALG: { rank: 31, wcApps: 4, wcTitles: 0, wcBest: 'Round of 16', confTitles: 2, elo: 1740 },
    CIV: { rank: 32, wcApps: 3, wcTitles: 0, wcBest: 'Group Stage', confTitles: 2, elo: 1750 },
    EGY: { rank: 33, wcApps: 3, wcTitles: 0, wcBest: 'Group Stage', confTitles: 7, elo: 1730 },
    PAR: { rank: 34, wcApps: 8, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 2, elo: 1730 },
    RSA: { rank: 35, wcApps: 3, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1710 },
    GHA: { rank: 36, wcApps: 4, wcTitles: 0, wcBest: 'Quarter-finals', confTitles: 4, elo: 1720 },
    CZE: { rank: 37, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1760 },
    IRQ: { rank: 38, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1680 },
    UZB: { rank: 39, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1690 },
    NZL: { rank: 40, wcApps: 3, wcTitles: 0, wcBest: 'Group Stage', confTitles: 5, elo: 1620 },
    PAN: { rank: 41, wcApps: 2, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1660 },
    JOR: { rank: 42, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1650 },
    CPV: { rank: 43, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1600 },
    KSA: { rank: 44, wcApps: 7, wcTitles: 0, wcBest: 'Round of 16', confTitles: 3, elo: 1690 },
    COD: { rank: 45, wcApps: 2, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1650 },
    HAI: { rank: 46, wcApps: 2, wcTitles: 0, wcBest: 'Group Stage', confTitles: 1, elo: 1580 },
    SCO: { rank: 47, wcApps: 8, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1700 },
    CUW: { rank: 48, wcApps: 1, wcTitles: 0, wcBest: 'Group Stage', confTitles: 0, elo: 1440 },
  };

  // All-time head-to-head records (key: "CODEA-CODEB" sorted, value: { a_wins, b_wins, draws, a_goals, b_goals, matches })
  const H2H_RECORDS = {
    'ARG-BRA': { a: 'ARG', b: 'BRA', a_wins: 40, b_wins: 46, draws: 27, total: 113, a_goals: 162, b_goals: 172 },
    'ARG-GER': { a: 'ARG', b: 'GER', a_wins: 7, b_wins: 11, draws: 6, total: 24, a_goals: 29, b_goals: 38 },
    'ARG-ENG': { a: 'ARG', b: 'ENG', a_wins: 7, b_wins: 4, draws: 4, total: 15, a_goals: 22, b_goals: 16 },
    'ARG-FRA': { a: 'ARG', b: 'FRA', a_wins: 6, b_wins: 4, draws: 3, total: 13, a_goals: 23, b_goals: 19 },
    'ARG-URU': { a: 'ARG', b: 'URU', a_wins: 59, b_wins: 54, draws: 39, total: 152, a_goals: 228, b_goals: 216 },
    'ARG-MEX': { a: 'ARG', b: 'MEX', a_wins: 17, b_wins: 5, draws: 4, total: 26, a_goals: 52, b_goals: 22 },
    'BRA-GER': { a: 'BRA', b: 'GER', a_wins: 12, b_wins: 6, draws: 5, total: 23, a_goals: 43, b_goals: 32 },
    'BRA-ITA': { a: 'BRA', b: 'ITA', a_wins: 5, b_wins: 4, draws: 3, total: 12, a_goals: 15, b_goals: 13 },
    'BRA-FRA': { a: 'BRA', b: 'FRA', a_wins: 5, b_wins: 5, draws: 2, total: 12, a_goals: 17, b_goals: 16 },
    'BRA-URU': { a: 'BRA', b: 'URU', a_wins: 38, b_wins: 21, draws: 20, total: 79, a_goals: 137, b_goals: 102 },
    'BRA-ENG': { a: 'BRA', b: 'ENG', a_wins: 12, b_wins: 6, draws: 8, total: 26, a_goals: 36, b_goals: 26 },
    'BRA-ESP': { a: 'BRA', b: 'ESP', a_wins: 5, b_wins: 3, draws: 3, total: 11, a_goals: 17, b_goals: 13 },
    'ENG-GER': { a: 'ENG', b: 'GER', a_wins: 14, b_wins: 16, draws: 7, total: 37, a_goals: 55, b_goals: 57 },
    'ENG-FRA': { a: 'ENG', b: 'FRA', a_wins: 17, b_wins: 9, draws: 5, total: 31, a_goals: 55, b_goals: 39 },
    'ENG-ITA': { a: 'ENG', b: 'ITA', a_wins: 8, b_wins: 4, draws: 7, total: 19, a_goals: 27, b_goals: 17 },
    'ENG-ESP': { a: 'ENG', b: 'ESP', a_wins: 8, b_wins: 7, draws: 9, total: 24, a_goals: 30, b_goals: 28 },
    'ESP-ITA': { a: 'ESP', b: 'ITA', a_wins: 9, b_wins: 7, draws: 7, total: 23, a_goals: 31, b_goals: 28 },
    'ESP-FRA': { a: 'ESP', b: 'FRA', a_wins: 9, b_wins: 12, draws: 7, total: 28, a_goals: 33, b_goals: 39 },
    'ESP-GER': { a: 'ESP', b: 'GER', a_wins: 8, b_wins: 9, draws: 7, total: 24, a_goals: 29, b_goals: 32 },
    'ESP-POR': { a: 'ESP', b: 'POR', a_wins: 16, b_wins: 6, draws: 13, total: 35, a_goals: 55, b_goals: 32 },
    'FRA-GER': { a: 'FRA', b: 'GER', a_wins: 13, b_wins: 11, draws: 6, total: 30, a_goals: 43, b_goals: 41 },
    'FRA-ITA': { a: 'FRA', b: 'ITA', a_wins: 13, b_wins: 7, draws: 8, total: 28, a_goals: 40, b_goals: 26 },
    'GER-ITA': { a: 'GER', b: 'ITA', a_wins: 10, b_wins: 12, draws: 9, total: 31, a_goals: 40, b_goals: 42 },
    'GER-NED': { a: 'GER', b: 'NED', a_wins: 16, b_wins: 11, draws: 9, total: 36, a_goals: 62, b_goals: 49 },
    'NED-BEL': { a: 'NED', b: 'BEL', a_wins: 21, b_wins: 14, draws: 9, total: 44, a_goals: 77, b_goals: 59 },
    'USA-MEX': { a: 'USA', b: 'MEX', a_wins: 24, b_wins: 36, draws: 14, total: 74, a_goals: 85, b_goals: 122 },
    'BRA-ARG': { a: 'BRA', b: 'ARG', a_wins: 46, b_wins: 40, draws: 27, total: 113, a_goals: 172, b_goals: 162 },
    'ITA-GER': { a: 'ITA', b: 'GER', a_wins: 12, b_wins: 10, draws: 9, total: 31, a_goals: 42, b_goals: 40 },
    'POR-FRA': { a: 'POR', b: 'FRA', a_wins: 6, b_wins: 8, draws: 4, total: 18, a_goals: 19, b_goals: 25 },
    'CRO-BRA': { a: 'CRO', b: 'BRA', a_wins: 2, b_wins: 4, draws: 1, total: 7, a_goals: 9, b_goals: 13 },
    'KOR-JPN': { a: 'KOR', b: 'JPN', a_wins: 42, b_wins: 16, draws: 23, total: 81, a_goals: 132, b_goals: 92 },
    'MEX-USA': { a: 'MEX', b: 'USA', a_wins: 36, b_wins: 24, draws: 14, total: 74, a_goals: 122, b_goals: 85 },
  };

  const FIFA_TO_ISO = {
    'MEX':'mx','RSA':'za','KOR':'kr','CZE':'cz','CAN':'ca','ITA':'it',
    'QAT':'qa','SUI':'ch','BRA':'br','MAR':'ma','HAI':'ht','SCO':'gb-sct',
    'USA':'us','PAR':'py','AUS':'au','TUR':'tr','GER':'de','CUW':'cw',
    'CIV':'ci','ECU':'ec','NED':'nl','JPN':'jp','POL':'pl','TUN':'tn',
    'BEL':'be','EGY':'eg','IRN':'ir','NZL':'nz','ESP':'es','CPV':'cv',
    'KSA':'sa','URU':'uy','FRA':'fr','SEN':'sn','IRQ':'iq','NOR':'no',
    'ARG':'ar','ALG':'dz','AUT':'at','JOR':'jo','POR':'pt','COD':'cd',
    'UZB':'uz','COL':'co','ENG':'gb-eng','CRO':'hr','GHA':'gh','PAN':'pa'
  };

  // FlagCDN only supports: w20, w40, w80, w160, w320
  const VALID_SIZES = [20, 40, 80, 160, 320];
  function snapSize(s) { return VALID_SIZES.reduce((a, b) => Math.abs(b - s) < Math.abs(a - s) ? b : a); }

  function flagImg(code, size = 40) {
    const iso = FIFA_TO_ISO[code];
    if (!iso) return '<span class="h2h-flag-placeholder"></span>';
    return `<img src="https://flagcdn.com/w${snapSize(size)}/${iso}.png" alt="${code}" class="h2h-flag" loading="lazy">`;
  }
  function flagUrl(code, size = 80) {
    const iso = FIFA_TO_ISO[code];
    return iso ? `https://flagcdn.com/w${snapSize(size)}/${iso}.png` : '';
  }

  // ─── Find H2H record between two teams ─────────────────
  function findH2H(a, b) {
    const key1 = `${a}-${b}`, key2 = `${b}-${a}`;
    let rec = H2H_RECORDS[key1] || H2H_RECORDS[key2];
    if (!rec) return null;
    // Normalize so 'a' side always = first code passed
    if (rec.a === a) return { ...rec };
    return { a, b, a_wins: rec.b_wins, b_wins: rec.a_wins, draws: rec.draws, total: rec.total, a_goals: rec.b_goals, b_goals: rec.a_goals };
  }

  // ─── Winning Probability Engine ─────────────────────────
  function calcWinProb(codeA, codeB) {
    const hA = HISTORY[codeA] || { rank: 50, elo: 1500, wcApps: 0, wcTitles: 0, confTitles: 0 };
    const hB = HISTORY[codeB] || { rank: 50, elo: 1500, wcApps: 0, wcTitles: 0, confTitles: 0 };

    // Elo-based expected score (standard Elo formula)
    const eloDiff = hA.elo - hB.elo;
    const eloExpected = 1 / (1 + Math.pow(10, -eloDiff / 400));

    // Ranking factor (inverse rank → better)
    const rankA = 1 / (hA.rank || 50), rankB = 1 / (hB.rank || 50);
    const rankFactor = rankA / (rankA + rankB);

    // Experience (WC appearances)
    const expA = hA.wcApps || 0, expB = hB.wcApps || 0;
    const expFactor = (expA + 1) / (expA + expB + 2);

    // Titles weight
    const titA = (hA.wcTitles || 0) * 3 + (hA.confTitles || 0);
    const titB = (hB.wcTitles || 0) * 3 + (hB.confTitles || 0);
    const titleFactor = (titA + 1) / (titA + titB + 2);

    // H2H factor
    let h2hFactor = 0.5;
    const h2h = findH2H(codeA, codeB);
    if (h2h && h2h.total > 0) {
      h2hFactor = (h2h.a_wins + h2h.draws * 0.5) / h2h.total;
    }

    // Weighted combination
    const prob = (eloExpected * 0.35) + (rankFactor * 0.20) + (expFactor * 0.10) + (titleFactor * 0.10) + (h2hFactor * 0.25);
    const probA = Math.max(5, Math.min(95, Math.round(prob * 100)));
    const probB = 100 - probA;

    return { probA, probB };
  }

  // ─── Stat bar builder ───────────────────────────────────
  function statBar(label, valA, valB, icon, opts = {}) {
    const max = Math.max(Math.abs(valA), Math.abs(valB), 1);
    const pctA = (Math.abs(valA) / max) * 100;
    const pctB = (Math.abs(valB) / max) * 100;
    const better = opts.lowerBetter
      ? (valA < valB ? 'a' : valA > valB ? 'b' : '')
      : (valA > valB ? 'a' : valA < valB ? 'b' : '');

    return `
      <div class="h2h-stat-row">
        <span class="h2h-stat-val ${better === 'a' ? 'h2h-win' : ''}">${opts.prefix || ''}${valA}</span>
        <div class="h2h-stat-center">
          <div class="h2h-bar h2h-bar-left"><div class="h2h-bar-fill h2h-fill-left ${better === 'a' ? 'h2h-bar-gold' : ''}" style="width:${pctA}%"></div></div>
          <span class="h2h-stat-label"><span class="h2h-stat-icon">${icon}</span>${label}</span>
          <div class="h2h-bar h2h-bar-right"><div class="h2h-bar-fill h2h-fill-right ${better === 'b' ? 'h2h-bar-gold' : ''}" style="width:${pctB}%"></div></div>
        </div>
        <span class="h2h-stat-val ${better === 'b' ? 'h2h-win' : ''}">${opts.prefix || ''}${valB}</span>
      </div>`;
  }

  // ─── Render the full comparison ──────────────────────────
  function renderComparison() {
    const container = document.getElementById('h2h-result');
    const selA = document.getElementById('h2h-team-a');
    const selB = document.getElementById('h2h-team-b');
    if (!container || !selA || !selB) return;

    const codeA = selA.value, codeB = selB.value;

    // Update flag previews
    ['a','b'].forEach(side => {
      const code = side === 'a' ? codeA : codeB;
      const el = document.getElementById(`h2h-flag-${side}`);
      if (el) { el.src = flagUrl(code); el.style.display = code ? 'block' : 'none'; }
    });

    if (!codeA || !codeB || codeA === codeB) {
      container.innerHTML = `
        <div class="h2h-empty">
          <div class="h2h-empty-icon">⚔️</div>
          <h3>${codeA === codeB && codeA ? 'Pick two different teams' : 'Select two teams to compare'}</h3>
          <p>Choose a team on each side to see the full historical breakdown</p>
        </div>`;
      return;
    }

    const teamA = TEAMS[codeA], teamB = TEAMS[codeB];
    if (!teamA || !teamB) return;
    const hA = HISTORY[codeA] || { rank:50, wcApps:0, wcTitles:0, confTitles:0, elo:1500, wcBest:'N/A' };
    const hB = HISTORY[codeB] || { rank:50, wcApps:0, wcTitles:0, confTitles:0, elo:1500, wcBest:'N/A' };
    const h2h = findH2H(codeA, codeB);
    const { probA, probB } = calcWinProb(codeA, codeB);

    // WC 2026 scheduled matches between them
    const allMatches = [...(typeof GROUP_MATCHES !== 'undefined' ? GROUP_MATCHES : []), ...(typeof KNOCKOUT_MATCHES !== 'undefined' ? KNOCKOUT_MATCHES : [])];
    const wc26Matches = allMatches.filter(m => (m.home === codeA && m.away === codeB) || (m.home === codeB && m.away === codeA));

    container.innerHTML = `
      <!-- Team Header Cards -->
      <div class="h2h-versus">
        <div class="h2h-team-card h2h-card-left">
          <img src="${flagUrl(codeA, 160)}" alt="${teamA.name}" class="h2h-big-flag">
          <h3 class="h2h-team-name">${teamA.name}</h3>
          <div class="h2h-team-meta">
            <span class="h2h-meta-badge">Group ${teamA.group}</span>
            <span class="h2h-meta-badge">${teamA.confederation}</span>
            <span class="h2h-meta-badge h2h-rank-badge">#${hA.rank}</span>
          </div>
        </div>

        <div class="h2h-vs-center">
          <div class="h2h-vs-ring">
            <span>VS</span>
          </div>
        </div>

        <div class="h2h-team-card h2h-card-right">
          <img src="${flagUrl(codeB, 160)}" alt="${teamB.name}" class="h2h-big-flag">
          <h3 class="h2h-team-name">${teamB.name}</h3>
          <div class="h2h-team-meta">
            <span class="h2h-meta-badge">Group ${teamB.group}</span>
            <span class="h2h-meta-badge">${teamB.confederation}</span>
            <span class="h2h-meta-badge h2h-rank-badge">#${hB.rank}</span>
          </div>
        </div>
      </div>

      <!-- Winning Probability Gauge -->
      <div class="h2h-prob-block glass">
        <h4 class="h2h-block-title">🎯 Winning Probability</h4>
        <div class="h2h-prob-bar-wrapper">
          <div class="h2h-prob-side h2h-prob-left">
            ${flagImg(codeA, 24)}
            <span class="h2h-prob-name">${teamA.name}</span>
          </div>
          <div class="h2h-prob-bar">
            <div class="h2h-prob-fill-a" style="width:${probA}%">
              <span class="h2h-prob-pct">${probA}%</span>
            </div>
            <div class="h2h-prob-fill-b" style="width:${probB}%">
              <span class="h2h-prob-pct">${probB}%</span>
            </div>
          </div>
          <div class="h2h-prob-side h2h-prob-right">
            <span class="h2h-prob-name">${teamB.name}</span>
            ${flagImg(codeB, 24)}
          </div>
        </div>
        <p class="h2h-prob-note">Based on FIFA ranking, Elo rating, World Cup history, titles, and head-to-head record</p>
      </div>

      <!-- Historical Stats Comparison -->
      <div class="h2h-stats-block glass">
        <h4 class="h2h-block-title">📊 Historical Comparison</h4>
        ${statBar('FIFA Ranking', hA.rank, hB.rank, '🏅', { lowerBetter: true })}
        ${statBar('Elo Rating', hA.elo, hB.elo, '⚡')}
        ${statBar('WC Appearances', hA.wcApps, hB.wcApps, '🌍')}
        ${statBar('WC Titles', hA.wcTitles, hB.wcTitles, '🏆')}
        ${statBar('Continental Titles', hA.confTitles, hB.confTitles, '🥇')}
      </div>

      <!-- All-time H2H Record -->
      <div class="h2h-record-block glass">
        <h4 class="h2h-block-title">⚔️ All-Time Head-to-Head</h4>
        ${h2h ? `
          <div class="h2h-record-grid">
            <div class="h2h-rec-card ${h2h.a_wins > h2h.b_wins ? 'h2h-rec-winner' : ''}">
              ${flagImg(codeA, 32)}
              <span class="h2h-rec-num">${h2h.a_wins}</span>
              <span class="h2h-rec-label">Wins</span>
            </div>
            <div class="h2h-rec-card h2h-rec-draw">
              <span class="h2h-rec-icon">🤝</span>
              <span class="h2h-rec-num">${h2h.draws}</span>
              <span class="h2h-rec-label">Draws</span>
            </div>
            <div class="h2h-rec-card ${h2h.b_wins > h2h.a_wins ? 'h2h-rec-winner' : ''}">
              ${flagImg(codeB, 32)}
              <span class="h2h-rec-num">${h2h.b_wins}</span>
              <span class="h2h-rec-label">Wins</span>
            </div>
          </div>
          <div class="h2h-record-details">
            <div class="h2h-detail-row">
              <span>Total Matches</span><span class="h2h-detail-val">${h2h.total}</span>
            </div>
            <div class="h2h-detail-row">
              <span>Goals Scored</span>
              <span class="h2h-detail-val">${h2h.a_goals} – ${h2h.b_goals}</span>
            </div>
            <div class="h2h-detail-row">
              <span>Goals per Match</span>
              <span class="h2h-detail-val">${((h2h.a_goals + h2h.b_goals) / h2h.total).toFixed(1)}</span>
            </div>
            <div class="h2h-detail-row">
              <span>Win Rate</span>
              <span class="h2h-detail-val">${Math.round(h2h.a_wins/h2h.total*100)}% – ${Math.round(h2h.b_wins/h2h.total*100)}%</span>
            </div>
          </div>
        ` : `
          <div class="h2h-no-record">
            <span class="h2h-no-icon">📭</span>
            <p>No historical record found between these teams</p>
            <p class="h2h-no-sub">They may have rarely or never played each other in official matches</p>
          </div>
        `}
      </div>

      <!-- WC Best Finish -->
      <div class="h2h-best-block glass">
        <h4 class="h2h-block-title">🏟️ World Cup Best Finish</h4>
        <div class="h2h-best-row">
          <div class="h2h-best-card">
            ${flagImg(codeA, 32)}
            <span class="h2h-best-val">${hA.wcBest || 'N/A'}</span>
            <span class="h2h-best-name">${teamA.name}</span>
          </div>
          <div class="h2h-best-card">
            ${flagImg(codeB, 32)}
            <span class="h2h-best-val">${hB.wcBest || 'N/A'}</span>
            <span class="h2h-best-name">${teamB.name}</span>
          </div>
        </div>
      </div>

      <!-- WC 2026 Fixture -->
      ${wc26Matches.length > 0 ? `
        <div class="h2h-fixture-block glass">
          <h4 class="h2h-block-title">🗓️ FIFA WC 2026 Fixture</h4>
          ${wc26Matches.map(m => {
            const [y,mo,d] = m.dateUTC.split('-').map(Number);
            const [hr,mi] = m.timeUTC.split(':').map(Number);
            const utc = new Date(Date.UTC(y,mo-1,d,hr,mi));
            const ist = new Date(utc.getTime() + 5.5*60*60*1000);
            const h12 = ist.getUTCHours() % 12 || 12;
            const period = ist.getUTCHours() >= 12 ? 'PM' : 'AM';
            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
            const dateObj = new Date(y, mo-1, d);
            return `
              <div class="h2h-fixture-card">
                <div class="h2h-fixture-team">${flagImg(m.home, 32)}<span>${TEAMS[m.home]?.name}</span></div>
                <div class="h2h-fixture-center">
                  <span class="h2h-fixture-time">${h12}:${mi.toString().padStart(2,'0')} ${period} IST</span>
                  <span class="h2h-fixture-date">${days[dateObj.getDay()]}, ${d} ${months[mo-1]}</span>
                  <span class="h2h-fixture-stage">${m.group ? 'Group ' + m.group : m.stage}</span>
                </div>
                <div class="h2h-fixture-team">${flagImg(m.away, 32)}<span>${TEAMS[m.away]?.name}</span></div>
              </div>`;
          }).join('')}
        </div>` : ''}
    `;

    // Animate bars on render
    requestAnimationFrame(() => {
      container.querySelectorAll('.h2h-bar-fill, .h2h-prob-fill-a, .h2h-prob-fill-b').forEach(el => {
        const w = el.style.width;
        el.style.width = '0%';
        requestAnimationFrame(() => { el.style.width = w; });
      });
    });
  }

  // ─── Populate selectors ─────────────────────────────────
  function populateSelectors() {
    const selA = document.getElementById('h2h-team-a');
    const selB = document.getElementById('h2h-team-b');
    if (!selA || !selB || typeof TEAMS === 'undefined') return;

    const teams = Object.keys(TEAMS).sort((a, b) => TEAMS[a].name.localeCompare(TEAMS[b].name));
    const html = '<option value="">Choose a team</option>' +
      teams.map(c => `<option value="${c}">${TEAMS[c].flag || ''} ${TEAMS[c].name} (#${(HISTORY[c]?.rank || '?')})</option>`).join('');

    selA.innerHTML = html;
    selB.innerHTML = html;
    selA.addEventListener('change', renderComparison);
    selB.addEventListener('change', renderComparison);

    document.getElementById('h2h-swap')?.addEventListener('click', () => {
      const tmp = selA.value; selA.value = selB.value; selB.value = tmp;
      renderComparison();
    });
  }

  // ─── Init ───────────────────────────────────────────────
  function init() {
    if (!document.getElementById('h2h')) return;
    populateSelectors();
    renderComparison();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  console.log('⚔️ H2H Comparison module loaded');
})();
