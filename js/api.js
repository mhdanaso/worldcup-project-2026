/**
 * FIFA World Cup 2026 — Live API Integration
 * Fetches live data from football-data.org (v4), falls back to local data.js
 *
 * Free tier: 10 requests/minute. Auth via X-Auth-Token header.
 * CORS proxy required for browser-side requests on free tier.
 */

const WC_API = (function () {
  'use strict';

  // ─── Configuration ────────────────────────────────
  const BASE_URL = 'https://api.football-data.org/v4';
  const COMPETITION = 'WC'; // FIFA World Cup

  const POLL_INTERVAL = 60000; // 60 seconds
  let pollTimer = null;
  let lastUpdated = null;
  let isLive = false;
  let usingAPI = false;

  // ─── Status mapping: football-data.org → app status ─────
  const STATUS_MAP = {
    'SCHEDULED': 'upcoming',
    'TIMED': 'upcoming',
    'IN_PLAY': 'live',
    'PAUSED': 'live',       // half-time
    'FINISHED': 'completed',
    'SUSPENDED': 'live',
    'POSTPONED': 'upcoming',
    'CANCELLED': 'upcoming',
    'AWARDED': 'completed',
  };

  // ─── Stage mapping: football-data.org → app stage keys ──
  const STAGE_MAP = {
    'GROUP_STAGE': 'group',
    'ROUND_OF_32': 'round32',
    'LAST_16': 'round16',
    'ROUND_OF_16': 'round16',
    'QUARTER_FINALS': 'quarterfinal',
    'SEMI_FINALS': 'semifinal',
    'THIRD_PLACE': 'third_place',
    'FINAL': 'final',
  };

  // ─── Fetch via Vercel serverless proxy ──────────────────
  async function apiFetch(endpoint) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    // Use our Vercel serverless function as proxy (no CORS issues)
    const url = `/api/football?endpoint=${encodeURIComponent(endpoint)}`;

    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeout);

      if (res.status === 429) {
        console.warn('[WC_API] Rate limited by football-data.org. Retrying later.');
        return null;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      return data;
    } catch (err) {
      clearTimeout(timeout);
      console.warn(`[WC_API] Failed to fetch ${endpoint}:`, err.message);
      return null;
    }
  }

  // ─── Transform a single match from football-data.org format ─
  function transformMatch(apiMatch) {
    // Parse the UTC date string (e.g. "2026-06-11T01:00:00Z")
    const utcDate = new Date(apiMatch.utcDate);
    const dateUTC = `${utcDate.getUTCFullYear()}-${pad(utcDate.getUTCMonth() + 1)}-${pad(utcDate.getUTCDate())}`;
    const timeUTC = `${pad(utcDate.getUTCHours())}:${pad(utcDate.getUTCMinutes())}`;

    const status = STATUS_MAP[apiMatch.status] || 'upcoming';
    const stage = STAGE_MAP[apiMatch.stage] || apiMatch.stage;

    // Extract team codes (tla = three letter acronym, same as FIFA codes)
    const homeCode = apiMatch.homeTeam?.tla || 'TBD';
    const awayCode = apiMatch.awayTeam?.tla || 'TBD';

    // Extract scores
    let homeScore = null;
    let awayScore = null;
    if (apiMatch.score) {
      if (apiMatch.score.fullTime && apiMatch.score.fullTime.home !== null) {
        homeScore = apiMatch.score.fullTime.home;
        awayScore = apiMatch.score.fullTime.away;
      } else if (apiMatch.score.halfTime && apiMatch.score.halfTime.home !== null) {
        homeScore = apiMatch.score.halfTime.home;
        awayScore = apiMatch.score.halfTime.away;
      }
    }

    // Extract group letter from apiMatch.group (e.g. "GROUP_A" → "A")
    let group = null;
    if (apiMatch.group) {
      const groupMatch = apiMatch.group.match(/GROUP_([A-L])/);
      if (groupMatch) group = groupMatch[1];
    }

    // Map venue — football-data.org uses "venue" as a string
    // We try to match it to our local VENUES keys
    let venueKey = null;
    if (typeof VENUES !== 'undefined' && apiMatch.venue) {
      const venueName = apiMatch.venue.toLowerCase();
      for (const [key, v] of Object.entries(VENUES)) {
        if (venueName.includes(v.name.toLowerCase()) || venueName.includes(v.city.toLowerCase())) {
          venueKey = key;
          break;
        }
      }
    }

    return {
      id: apiMatch.id,
      group: group,
      stage: stage,
      matchday: apiMatch.matchday || null,
      dateUTC: dateUTC,
      timeUTC: timeUTC,
      home: homeCode,
      away: awayCode,
      homeLabel: apiMatch.homeTeam?.shortName || apiMatch.homeTeam?.name || 'TBD',
      awayLabel: apiMatch.awayTeam?.shortName || apiMatch.awayTeam?.name || 'TBD',
      venue: venueKey,
      homeScore: homeScore,
      awayScore: awayScore,
      status: status,
      // Preserve the raw API match status for detailed display
      _apiStatus: apiMatch.status,
    };
  }

  function pad(n) { return n.toString().padStart(2, '0'); }

  // ─── Fetch all matches for the World Cup ───────────
  async function fetchMatches() {
    const data = await apiFetch(`/competitions/${COMPETITION}/matches`);
    if (data && data.matches && Array.isArray(data.matches)) {
      usingAPI = true;
      lastUpdated = new Date();
      return data.matches.map(transformMatch);
    }
    return null;
  }

  // ─── Fetch teams ──────────────────────────────────
  async function fetchTeams() {
    const data = await apiFetch(`/competitions/${COMPETITION}/teams`);
    if (data && data.teams && Array.isArray(data.teams)) {
      return data.teams;
    }
    return null;
  }

  // ─── Fetch group standings ────────────────────────
  async function fetchGroups() {
    const data = await apiFetch(`/competitions/${COMPETITION}/standings`);
    if (data && data.standings && Array.isArray(data.standings)) {
      return data.standings;
    }
    return null;
  }

  // ─── Fetch stadiums (not directly available, return null) ─
  async function fetchStadiums() {
    // football-data.org does not have a dedicated stadiums endpoint
    // Venue info is included in match responses as a string
    return null;
  }

  // ─── Merge API matches into local data arrays ─────
  function mergeMatchesIntoLocal(apiMatches) {
    if (!apiMatches || !Array.isArray(apiMatches)) return;

    apiMatches.forEach(apiMatch => {
      // Try to find matching local match by date + teams
      const localArrays = [
        typeof GROUP_MATCHES !== 'undefined' ? GROUP_MATCHES : [],
        typeof KNOCKOUT_MATCHES !== 'undefined' ? KNOCKOUT_MATCHES : [],
      ];

      for (const arr of localArrays) {
        for (let i = 0; i < arr.length; i++) {
          const local = arr[i];
          // Match by date + team codes
          if (local.dateUTC === apiMatch.dateUTC &&
              local.home === apiMatch.home &&
              local.away === apiMatch.away) {
            // Update scores and status from API
            if (apiMatch.homeScore !== null) local.homeScore = apiMatch.homeScore;
            if (apiMatch.awayScore !== null) local.awayScore = apiMatch.awayScore;
            if (apiMatch.status !== 'upcoming') local.status = apiMatch.status;
            break;
          }
          // Also try matching by time if teams are TBD (knockout stage)
          if (local.dateUTC === apiMatch.dateUTC &&
              local.timeUTC === apiMatch.timeUTC &&
              local.stage === apiMatch.stage &&
              (local.home === 'TBD' || local.away === 'TBD')) {
            if (apiMatch.home !== 'TBD') local.home = apiMatch.home;
            if (apiMatch.away !== 'TBD') local.away = apiMatch.away;
            if (apiMatch.homeScore !== null) local.homeScore = apiMatch.homeScore;
            if (apiMatch.awayScore !== null) local.awayScore = apiMatch.awayScore;
            if (apiMatch.status !== 'upcoming') local.status = apiMatch.status;
            break;
          }
        }
      }
    });
  }

  // ─── Merge standings into local GROUPS data ───────
  function mergeStandingsIntoLocal(standings) {
    if (!standings || !Array.isArray(standings) || typeof GROUPS === 'undefined' || typeof TEAMS === 'undefined') return;

    // Find the TOTAL standings table (flat list of all 48 teams)
    const totalStanding = standings.find(s => s.type === 'TOTAL');
    if (!totalStanding || !totalStanding.table || !Array.isArray(totalStanding.table)) return;

    // Build a lookup: team tla → stats
    const statsMap = {};
    totalStanding.table.forEach(entry => {
      const tla = entry.team?.tla;
      if (tla) {
        statsMap[tla] = {
          code: tla,
          played: entry.playedGames || 0,
          won: entry.won || 0,
          draw: entry.draw || 0,
          lost: entry.lost || 0,
          goalsFor: entry.goalsFor || 0,
          goalsAgainst: entry.goalsAgainst || 0,
          goalDifference: entry.goalDifference || 0,
          points: entry.points || 0,
        };
      }
    });

    // For each group, find team stats and sort by points > GD > GF
    Object.keys(GROUPS).forEach(groupKey => {
      const group = GROUPS[groupKey];
      const teamCodes = group.teams;

      const groupStandings = teamCodes
        .map(code => statsMap[code] || {
          code, played: 0, won: 0, draw: 0, lost: 0,
          goalsFor: 0, goalsAgainst: 0, goalDifference: 0, points: 0,
        })
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
          return b.goalsFor - a.goalsFor;
        });

      // Update group teams order and store full standings
      group.teams = groupStandings.map(s => s.code);
      group.standings = groupStandings;
    });
  }

  // ─── Check if any match is currently live ─────────
  function checkLiveStatus(matches) {
    if (!matches) return false;
    return matches.some(m =>
      m.status === 'live' || m._apiStatus === 'IN_PLAY' || m._apiStatus === 'PAUSED'
    );
  }

  // ─── Start polling for live updates ───────────────
  function startPolling(onUpdate) {
    stopPolling();
    pollTimer = setInterval(async () => {
      const matches = await fetchMatches();
      if (matches) {
        mergeMatchesIntoLocal(matches);
        isLive = checkLiveStatus(matches);
        lastUpdated = new Date();
        if (typeof onUpdate === 'function') {
          onUpdate(matches);
        }
      }
    }, POLL_INTERVAL);
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  // ─── Get status info ─────────────────────────────
  function getStatus() {
    return {
      usingAPI,
      isLive,
      lastUpdated,
      lastUpdatedText: lastUpdated ? getTimeAgo(lastUpdated) : 'Never'
    };
  }

  function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 10) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  }

  // Public API
  return {
    fetchMatches,
    fetchTeams,
    fetchGroups,
    fetchStadiums,
    mergeMatchesIntoLocal,
    mergeStandingsIntoLocal,
    startPolling,
    stopPolling,
    getStatus,
    checkLiveStatus,
    BASE_URL,
    COMPETITION,
  };
})();
