/**
 * FIFA World Cup 2026 — Live API Integration
 * Fetches live data from worldcup26.ir, falls back to local data.js
 */

const WC_API = (function () {
  'use strict';

  const BASE_URL = 'https://worldcup26.ir';
  const POLL_INTERVAL = 60000; // 60 seconds
  let pollTimer = null;
  let lastUpdated = null;
  let isLive = false;
  let usingAPI = false;

  // ─── Fetch with timeout + error handling ──────────
  async function apiFetch(endpoint) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        signal: controller.signal,
        headers: { 'Accept': 'application/json' }
      });
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data;
    } catch (err) {
      clearTimeout(timeout);
      console.warn(`[WC_API] Failed to fetch ${endpoint}:`, err.message);
      return null;
    }
  }

  // ─── Fetch all live match data ────────────────────
  async function fetchMatches() {
    const data = await apiFetch('/get/games');
    if (data && (Array.isArray(data) || data.data)) {
      usingAPI = true;
      lastUpdated = new Date();
      return Array.isArray(data) ? data : data.data;
    }
    return null;
  }

  // ─── Fetch teams ─────────────────────────────────
  async function fetchTeams() {
    const data = await apiFetch('/get/teams');
    if (data && (Array.isArray(data) || data.data)) {
      return Array.isArray(data) ? data : data.data;
    }
    return null;
  }

  // ─── Fetch group standings ───────────────────────
  async function fetchGroups() {
    const data = await apiFetch('/get/groups');
    if (data && (Array.isArray(data) || data.data)) {
      return Array.isArray(data) ? data : data.data;
    }
    return null;
  }

  // ─── Fetch stadiums ──────────────────────────────
  async function fetchStadiums() {
    const data = await apiFetch('/get/stadiums');
    if (data && (Array.isArray(data) || data.data)) {
      return Array.isArray(data) ? data : data.data;
    }
    return null;
  }

  // ─── Check if any match is currently live ────────
  function checkLiveStatus(matches) {
    if (!matches) return false;
    return matches.some(m => 
      m.status === 'live' || m.status === 'in_progress' || m.status === 'first_half' || m.status === 'second_half' || m.status === 'half_time'
    );
  }

  // ─── Start polling for live updates ──────────────
  function startPolling(onUpdate) {
    stopPolling();
    pollTimer = setInterval(async () => {
      const matches = await fetchMatches();
      if (matches) {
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

  // ─── Get status info ────────────────────────────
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
    startPolling,
    stopPolling,
    getStatus,
    checkLiveStatus,
    BASE_URL
  };
})();
