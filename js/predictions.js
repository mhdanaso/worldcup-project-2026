/**
 * FIFA World Cup 2026™ — Prediction Game
 * Pick'em style: predict match scores → earn points
 * 3pts correct result, 5pts correct GD, 10pts exact score
 * All data stored in localStorage — no backend required
 */

(function () {
  'use strict';

  // ─── Constants ──────────────────────────────────────
  const STORAGE_KEY = 'wc2026_predictions';
  const POINTS = { RESULT: 3, GOAL_DIFF: 5, EXACT: 10 };

  // ─── State ──────────────────────────────────────────
  let predictions = {};
  let predFilter = { stage: 'all', status: 'all' };

  function loadPredictions() {
    try {
      predictions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch { predictions = {}; }
  }

  function savePredictions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(predictions));
  }

  // ─── Scoring Engine ─────────────────────────────────
  function scorePrediction(pred, match) {
    if (match.status !== 'completed' || match.homeScore == null || match.awayScore == null) {
      return { points: 0, label: 'pending', cls: 'pending' };
    }
    const pH = pred.home, pA = pred.away;
    const aH = match.homeScore, aA = match.awayScore;

    // Exact score
    if (pH === aH && pA === aA) {
      return { points: POINTS.EXACT, label: 'Exact!', cls: 'exact' };
    }
    // Correct goal difference (and same direction)
    const predDiff = pH - pA, actDiff = aH - aA;
    if (predDiff === actDiff) {
      return { points: POINTS.GOAL_DIFF, label: 'Goal Diff', cls: 'goal-diff' };
    }
    // Correct result (W/D/L)
    const predResult = pH > pA ? 'H' : pH < pA ? 'A' : 'D';
    const actResult = aH > aA ? 'H' : aH < aA ? 'A' : 'D';
    if (predResult === actResult) {
      return { points: POINTS.RESULT, label: 'Result', cls: 'result' };
    }
    return { points: 0, label: 'Wrong', cls: 'wrong' };
  }

  // ─── Stats Calculator ───────────────────────────────
  function calculateStats() {
    const allMatches = getAllMatchesPred();
    let totalPoints = 0, predicted = 0, correct = 0, exact = 0, wrong = 0;
    let streak = 0, maxStreak = 0, currentStreakActive = true;
    const pointsBreakdown = { exact: 0, goalDiff: 0, result: 0 };

    // Sort matches by date for streak calc
    const sortedIds = Object.keys(predictions).sort((a, b) => {
      const mA = allMatches.find(m => String(m.id) === a);
      const mB = allMatches.find(m => String(m.id) === b);
      if (!mA || !mB) return 0;
      return new Date(`${mA.dateUTC}T${mA.timeUTC}:00Z`) - new Date(`${mB.dateUTC}T${mB.timeUTC}:00Z`);
    });

    sortedIds.forEach(id => {
      const match = allMatches.find(m => String(m.id) === id);
      if (!match || match.status !== 'completed') return;

      predicted++;
      const score = scorePrediction(predictions[id], match);
      totalPoints += score.points;

      if (score.points > 0) {
        correct++;
        if (currentStreakActive) { streak++; maxStreak = Math.max(maxStreak, streak); }
        if (score.cls === 'exact') { exact++; pointsBreakdown.exact += score.points; }
        else if (score.cls === 'goal-diff') { pointsBreakdown.goalDiff += score.points; }
        else if (score.cls === 'result') { pointsBreakdown.result += score.points; }
      } else {
        wrong++;
        currentStreakActive = true; // reset
        streak = 0;
      }
    });

    const totalPredicted = Object.keys(predictions).length;
    const completedPredicted = predicted;
    const accuracy = completedPredicted > 0 ? Math.round((correct / completedPredicted) * 100) : 0;

    return {
      totalPoints, totalPredicted, completedPredicted, correct, exact, wrong,
      accuracy, streak: Math.max(streak, maxStreak), maxStreak: Math.max(streak, maxStreak),
      pointsBreakdown
    };
  }

  // ─── Helper: Get all matches sorted ─────────────────
  function getAllMatchesPred() {
    if (typeof GROUP_MATCHES === 'undefined' || typeof KNOCKOUT_MATCHES === 'undefined') return [];
    return [...GROUP_MATCHES, ...KNOCKOUT_MATCHES].sort((a, b) => {
      return new Date(`${a.dateUTC}T${a.timeUTC}:00Z`) - new Date(`${b.dateUTC}T${b.timeUTC}:00Z`);
    });
  }

  // ─── Render: Dashboard ──────────────────────────────
  function renderDashboard() {
    const container = document.getElementById('pred-dashboard');
    if (!container) return;

    const stats = calculateStats();
    const circumference = 2 * Math.PI * 54; // r=54
    const offset = circumference - (stats.accuracy / 100) * circumference;

    container.innerHTML = `
      <div class="pred-stats-grid">
        <div class="pred-ring-container">
          <svg viewBox="0 0 120 120" class="pred-ring-svg">
            <circle cx="60" cy="60" r="54" class="pred-ring-bg"/>
            <circle cx="60" cy="60" r="54" class="pred-ring-fill"
              stroke-dasharray="${circumference}"
              stroke-dashoffset="${offset}"
              style="--target-offset: ${offset}"/>
          </svg>
          <div class="pred-ring-label">
            <span class="pred-ring-value">${stats.accuracy}</span>
            <span class="pred-ring-unit">%</span>
          </div>
          <span class="pred-ring-caption">Accuracy</span>
        </div>

        <div class="pred-stat-cards">
          <div class="pred-stat-card">
            <span class="pred-stat-icon">🏆</span>
            <span class="pred-stat-value">${stats.totalPoints}</span>
            <span class="pred-stat-name">Total Points</span>
          </div>
          <div class="pred-stat-card">
            <span class="pred-stat-icon">🎯</span>
            <span class="pred-stat-value">${stats.totalPredicted}</span>
            <span class="pred-stat-name">Predicted</span>
          </div>
          <div class="pred-stat-card">
            <span class="pred-stat-icon">✅</span>
            <span class="pred-stat-value">${stats.correct}</span>
            <span class="pred-stat-name">Correct</span>
          </div>
          <div class="pred-stat-card">
            <span class="pred-stat-icon">💎</span>
            <span class="pred-stat-value">${stats.exact}</span>
            <span class="pred-stat-name">Exact Scores</span>
          </div>
          <div class="pred-stat-card">
            <span class="pred-stat-icon">🔥</span>
            <span class="pred-stat-value">${stats.maxStreak}</span>
            <span class="pred-stat-name">Best Streak</span>
          </div>
          <div class="pred-stat-card">
            <span class="pred-stat-icon">❌</span>
            <span class="pred-stat-value">${stats.wrong}</span>
            <span class="pred-stat-name">Wrong</span>
          </div>
        </div>
      </div>

      <div class="pred-points-breakdown">
        <h4 class="pred-breakdown-title">Points Breakdown</h4>
        <div class="pred-breakdown-bars">
          <div class="pred-breakdown-row">
            <span class="pred-breakdown-label">Exact Score (${POINTS.EXACT}pts)</span>
            <div class="pred-breakdown-bar">
              <div class="pred-breakdown-fill exact" style="width: ${stats.totalPoints > 0 ? (stats.pointsBreakdown.exact / stats.totalPoints * 100) : 0}%"></div>
            </div>
            <span class="pred-breakdown-value">${stats.pointsBreakdown.exact}</span>
          </div>
          <div class="pred-breakdown-row">
            <span class="pred-breakdown-label">Goal Diff (${POINTS.GOAL_DIFF}pts)</span>
            <div class="pred-breakdown-bar">
              <div class="pred-breakdown-fill goal-diff" style="width: ${stats.totalPoints > 0 ? (stats.pointsBreakdown.goalDiff / stats.totalPoints * 100) : 0}%"></div>
            </div>
            <span class="pred-breakdown-value">${stats.pointsBreakdown.goalDiff}</span>
          </div>
          <div class="pred-breakdown-row">
            <span class="pred-breakdown-label">Result (${POINTS.RESULT}pts)</span>
            <div class="pred-breakdown-bar">
              <div class="pred-breakdown-fill result" style="width: ${stats.totalPoints > 0 ? (stats.pointsBreakdown.result / stats.totalPoints * 100) : 0}%"></div>
            </div>
            <span class="pred-breakdown-value">${stats.pointsBreakdown.result}</span>
          </div>
        </div>
      </div>

      <div class="pred-scoring-guide glass">
        <h4>Scoring</h4>
        <div class="pred-scoring-items">
          <span class="pred-score-badge exact">Exact Score → ${POINTS.EXACT} pts</span>
          <span class="pred-score-badge goal-diff">Correct GD → ${POINTS.GOAL_DIFF} pts</span>
          <span class="pred-score-badge result">Correct Result → ${POINTS.RESULT} pts</span>
        </div>
      </div>
    `;
  }

  // ─── Render: Prediction Cards ───────────────────────
  function renderPredictionCards() {
    const container = document.getElementById('pred-matches-container');
    if (!container) return;

    const allMatches = getAllMatchesPred();

    // Apply filters
    let filtered = allMatches.filter(m => {
      // Only show matches with known teams
      if (m.home === 'TBD' || m.away === 'TBD') return false;

      if (predFilter.stage !== 'all') {
        const stageMap = {
          'group': ['group'], 'round32': ['round32'], 'round16': ['round16'],
          'quarter': ['quarter', 'quarterfinal'], 'semi': ['semi', 'semifinal'],
          'final': ['final', 'third', 'third_place']
        };
        const allowed = stageMap[predFilter.stage] || [predFilter.stage];
        if (!allowed.includes(m.stage)) return false;
      }

      if (predFilter.status === 'predicted') {
        if (!predictions[String(m.id)]) return false;
      } else if (predFilter.status === 'unpredicted') {
        if (predictions[String(m.id)]) return false;
      }

      return true;
    });

    container.innerHTML = '';

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="pred-empty">
          <span class="pred-empty-icon">🔮</span>
          <h3>No matches to show</h3>
          <p>Adjust your filters or wait for teams to be confirmed</p>
        </div>
      `;
      return;
    }

    // Group by date
    const grouped = {};
    filtered.forEach(match => {
      const dateKey = match.dateUTC;
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push(match);
    });

    Object.keys(grouped).sort().forEach(dateKey => {
      const dayMatches = grouped[dateKey];
      const dayEl = document.createElement('div');
      dayEl.className = 'pred-day';

      const [y, mo, d] = dateKey.split('-').map(Number);
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const dateObj = new Date(y, mo - 1, d);
      const dateDisplay = `${dayNames[dateObj.getDay()]}, ${d} ${monthNames[mo - 1]}`;

      dayEl.innerHTML = `<h3 class="pred-day-title">${dateDisplay}</h3>`;
      container.appendChild(dayEl);

      const grid = document.createElement('div');
      grid.className = 'pred-cards-grid';

      dayMatches.forEach(match => {
        grid.appendChild(createPredCard(match));
      });

      container.appendChild(grid);
    });
  }

  function createPredCard(match) {
    const card = document.createElement('div');
    const matchId = String(match.id);
    const pred = predictions[matchId];
    const homeTeam = typeof TEAMS !== 'undefined' && TEAMS[match.home] ? TEAMS[match.home] : { name: match.home, code: match.home };
    const awayTeam = typeof TEAMS !== 'undefined' && TEAMS[match.away] ? TEAMS[match.away] : { name: match.away, code: match.away };

    const isCompleted = match.status === 'completed';
    const isLive = match.status === 'live';
    const isLocked = isCompleted || isLive;

    let scoreResult = null;
    if (pred && isCompleted) {
      scoreResult = scorePrediction(pred, match);
    }

    // Time display (use IST 12-hour)
    const [yr, mn, dy] = match.dateUTC.split('-').map(Number);
    const [hr, mi] = match.timeUTC.split(':').map(Number);
    const utcDate = new Date(Date.UTC(yr, mn - 1, dy, hr, mi));
    const istDate = new Date(utcDate.getTime() + (5.5 * 60 * 60 * 1000));
    const istH = istDate.getUTCHours();
    const istM = istDate.getUTCMinutes();
    const period = istH >= 12 ? 'PM' : 'AM';
    const h12 = istH % 12 || 12;
    const timeStr = `${h12}:${istM.toString().padStart(2, '0')} ${period} IST`;

    const homeCode = homeTeam.code || match.home;
    const awayCode = awayTeam.code || match.away;

    // Flag URLs
    const FIFA_TO_ISO = {
      'MEX': 'mx', 'RSA': 'za', 'KOR': 'kr', 'CZE': 'cz', 'CAN': 'ca', 'ITA': 'it',
      'QAT': 'qa', 'SUI': 'ch', 'BRA': 'br', 'MAR': 'ma', 'HAI': 'ht', 'SCO': 'gb-sct',
      'USA': 'us', 'PAR': 'py', 'AUS': 'au', 'TUR': 'tr', 'GER': 'de', 'CUW': 'cw',
      'CIV': 'ci', 'ECU': 'ec', 'NED': 'nl', 'JPN': 'jp', 'POL': 'pl', 'TUN': 'tn',
      'BEL': 'be', 'EGY': 'eg', 'IRN': 'ir', 'NZL': 'nz', 'ESP': 'es', 'CPV': 'cv',
      'KSA': 'sa', 'URU': 'uy', 'FRA': 'fr', 'SEN': 'sn', 'IRQ': 'iq', 'NOR': 'no',
      'ARG': 'ar', 'ALG': 'dz', 'AUT': 'at', 'JOR': 'jo', 'POR': 'pt', 'COD': 'cd',
      'UZB': 'uz', 'COL': 'co', 'ENG': 'gb-eng', 'CRO': 'hr', 'GHA': 'gh', 'PAN': 'pa'
    };
    const homeISO = FIFA_TO_ISO[homeCode] || '';
    const awayISO = FIFA_TO_ISO[awayCode] || '';
    const homeFlagUrl = homeISO ? `https://flagcdn.com/w40/${homeISO}.png` : '';
    const awayFlagUrl = awayISO ? `https://flagcdn.com/w40/${awayISO}.png` : '';
    const homeFlagImg = homeFlagUrl ? `<img src="${homeFlagUrl}" alt="${homeTeam.name}" class="pred-flag" loading="lazy">` : '<span class="pred-flag-placeholder"></span>';
    const awayFlagImg = awayFlagUrl ? `<img src="${awayFlagUrl}" alt="${awayTeam.name}" class="pred-flag" loading="lazy">` : '<span class="pred-flag-placeholder"></span>';

    // Stage label
    const stageNames = {
      'group': 'Group Stage', 'round32': 'Round of 32', 'round16': 'Round of 16',
      'quarter': 'Quarter-Final', 'semi': 'Semi-Final', 'third': '3rd Place', 'final': 'Final'
    };
    const stageLabel = (stageNames[match.stage] || match.stage) + (match.group ? ` · Group ${match.group}` : '');

    // Build card classes
    let cardClass = 'pred-card glass';
    if (pred) cardClass += ' predicted';
    if (isLocked) cardClass += ' locked';
    if (scoreResult) cardClass += ` scored ${scoreResult.cls}`;

    card.className = cardClass;
    card.dataset.matchId = matchId;

    // Result badge
    let resultBadge = '';
    if (scoreResult) {
      resultBadge = `<div class="pred-result-badge ${scoreResult.cls}">
        <span class="pred-result-label">${scoreResult.label}</span>
        <span class="pred-result-pts">+${scoreResult.points}</span>
      </div>`;
    } else if (pred && !isCompleted) {
      resultBadge = `<div class="pred-result-badge pending"><span class="pred-result-label">Predicted</span></div>`;
    }

    // Actual score row (for completed matches)
    let actualRow = '';
    if (isCompleted && match.homeScore != null) {
      actualRow = `
        <div class="pred-actual-row">
          <span class="pred-actual-label">Actual</span>
          <span class="pred-actual-score">${match.homeScore} - ${match.awayScore}</span>
        </div>`;
    }

    card.innerHTML = `
      <div class="pred-card-header">
        <span class="pred-card-stage">${stageLabel}</span>
        <span class="pred-card-time">${timeStr}</span>
      </div>
      <div class="pred-card-teams">
        <div class="pred-team pred-team-home">
          ${homeFlagImg}
          <span class="pred-team-name">${homeTeam.name}</span>
        </div>
        <div class="pred-score-inputs">
          <input type="number" class="pred-score-input" id="pred-home-${matchId}"
            min="0" max="20" value="${pred ? pred.home : ''}"
            placeholder="–" ${isLocked ? 'disabled' : ''}
            aria-label="Home score prediction">
          <span class="pred-score-dash">–</span>
          <input type="number" class="pred-score-input" id="pred-away-${matchId}"
            min="0" max="20" value="${pred ? pred.away : ''}"
            placeholder="–" ${isLocked ? 'disabled' : ''}
            aria-label="Away score prediction">
        </div>
        <div class="pred-team pred-team-away">
          <span class="pred-team-name">${awayTeam.name}</span>
          ${awayFlagImg}
        </div>
      </div>
      ${actualRow}
      ${resultBadge}
      ${!isLocked ? `<button class="pred-save-btn" data-match="${matchId}">
        ${pred ? 'Update' : 'Lock In'} Prediction
      </button>` : ''}
    `;

    // Event listeners
    if (!isLocked) {
      const saveBtn = card.querySelector('.pred-save-btn');
      if (saveBtn) {
        saveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const homeInput = card.querySelector(`#pred-home-${matchId}`);
          const awayInput = card.querySelector(`#pred-away-${matchId}`);
          const hVal = homeInput?.value;
          const aVal = awayInput?.value;

          if (hVal === '' || aVal === '' || hVal == null || aVal == null) {
            if (typeof showToast === 'function') showToast('Enter scores for both teams', 'error');
            homeInput?.classList.add('shake');
            awayInput?.classList.add('shake');
            setTimeout(() => { homeInput?.classList.remove('shake'); awayInput?.classList.remove('shake'); }, 500);
            return;
          }

          predictions[matchId] = { home: parseInt(hVal), away: parseInt(aVal), timestamp: Date.now() };
          savePredictions();

          if (typeof showToast === 'function') {
            showToast(`Prediction saved: ${homeTeam.name} ${hVal} - ${aVal} ${awayTeam.name}`, 'success');
          }

          // Animate card
          card.classList.add('just-saved');
          setTimeout(() => card.classList.remove('just-saved'), 800);

          renderDashboard();
          renderPredictionCards();
        });
      }

      // Auto-save on Enter
      card.querySelectorAll('.pred-score-input').forEach(input => {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const saveBtn = card.querySelector('.pred-save-btn');
            if (saveBtn) saveBtn.click();
          }
        });
        // Arrow key: move between inputs
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Tab' || e.key === 'ArrowRight') {
            const next = input.id.includes('home') ?
              card.querySelector(`#pred-away-${matchId}`) : null;
            if (next) { e.preventDefault(); next.focus(); next.select(); }
          }
        });
      });
    }

    return card;
  }

  // ─── Render: Filter Bar ─────────────────────────────
  function renderPredFilters() {
    const container = document.getElementById('pred-filter-bar');
    if (!container) return;

    container.innerHTML = `
      <div class="pred-filter-inner">
        <div class="pred-filter-group">
          <label class="filter-label">Stage</label>
          <div class="filter-pills" id="pred-stage-filter">
            <button class="filter-btn${predFilter.stage === 'all' ? ' active' : ''}" data-stage="all">All</button>
            <button class="filter-btn${predFilter.stage === 'group' ? ' active' : ''}" data-stage="group">Groups</button>
            <button class="filter-btn${predFilter.stage === 'round32' ? ' active' : ''}" data-stage="round32">R32</button>
            <button class="filter-btn${predFilter.stage === 'round16' ? ' active' : ''}" data-stage="round16">R16</button>
            <button class="filter-btn${predFilter.stage === 'quarter' ? ' active' : ''}" data-stage="quarter">QF</button>
            <button class="filter-btn${predFilter.stage === 'semi' ? ' active' : ''}" data-stage="semi">SF</button>
            <button class="filter-btn${predFilter.stage === 'final' ? ' active' : ''}" data-stage="final">Final</button>
          </div>
        </div>
        <div class="pred-filter-group">
          <label class="filter-label">Status</label>
          <div class="filter-pills" id="pred-status-filter">
            <button class="filter-btn${predFilter.status === 'all' ? ' active' : ''}" data-status="all">All</button>
            <button class="filter-btn${predFilter.status === 'predicted' ? ' active' : ''}" data-status="predicted">Predicted</button>
            <button class="filter-btn${predFilter.status === 'unpredicted' ? ' active' : ''}" data-status="unpredicted">Unpredicted</button>
          </div>
        </div>
        <div class="pred-filter-group pred-filter-actions">
          <button class="pred-reset-btn" id="pred-reset-all" title="Clear all predictions">🗑 Reset All</button>
        </div>
      </div>
    `;

    // Stage filter clicks
    container.querySelector('#pred-stage-filter')?.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-btn')) {
        container.querySelectorAll('#pred-stage-filter .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        predFilter.stage = e.target.dataset.stage;
        renderPredictionCards();
      }
    });

    // Status filter clicks
    container.querySelector('#pred-status-filter')?.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-btn')) {
        container.querySelectorAll('#pred-status-filter .filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        predFilter.status = e.target.dataset.status;
        renderPredictionCards();
      }
    });

    // Reset all
    container.querySelector('#pred-reset-all')?.addEventListener('click', () => {
      if (Object.keys(predictions).length === 0) {
        if (typeof showToast === 'function') showToast('No predictions to reset', 'info');
        return;
      }
      const count = Object.keys(predictions).length;
      predictions = {};
      savePredictions();
      renderDashboard();
      renderPredictionCards();
      if (typeof showToast === 'function') showToast(`Cleared ${count} prediction${count > 1 ? 's' : ''}`, 'info');
    });
  }

  // ─── Initialize ─────────────────────────────────────
  function initPredictions() {
    loadPredictions();

    // Check if section exists
    const section = document.getElementById('predictions');
    if (!section) return;

    renderPredFilters();
    renderDashboard();
    renderPredictionCards();
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPredictions);
  } else {
    initPredictions();
  }

  console.log('🔮 Predictions module loaded');
})();
