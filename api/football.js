/**
 * Vercel Serverless Function — CORS proxy for football-data.org
 * Handles: /api/football?endpoint=/v4/competitions/WC/matches
 */
export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const { endpoint } = req.query;
  if (!endpoint) {
    return res.status(400).json({ error: 'Missing endpoint query parameter' });
  }

  const API_KEY = process.env.FOOTBALL_API_KEY || '3dc0798af6d44663a8d2a00decca2305';
  const url = `https://api.football-data.org${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'X-Auth-Token': API_KEY,
        'Accept': 'application/json',
      },
    });

    const data = await response.json();

    // Cache for 60 seconds on Vercel edge
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(502).json({ error: 'Failed to fetch from football-data.org', details: err.message });
  }
}
