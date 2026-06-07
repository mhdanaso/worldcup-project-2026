// ============================================================================
// FIFA World Cup 2026™ — Complete Match & Tournament Data
// Canada • Mexico • USA
// ============================================================================

// ----------------------------------------------------------------------------
// 1. TEAMS — All 48 teams keyed by FIFA 3-letter code
// ----------------------------------------------------------------------------
const TEAMS = {
  // Group A
  MEX: { name: 'Mexico', code: 'MEX', flag: '🇲🇽', group: 'A', confederation: 'CONCACAF' },
  RSA: { name: 'South Africa', code: 'RSA', flag: '🇿🇦', group: 'A', confederation: 'CAF' },
  KOR: { name: 'South Korea', code: 'KOR', flag: '🇰🇷', group: 'A', confederation: 'AFC' },
  CZE: { name: 'Czechia', code: 'CZE', flag: '🇨🇿', group: 'A', confederation: 'UEFA' },

  // Group B
  CAN: { name: 'Canada', code: 'CAN', flag: '🇨🇦', group: 'B', confederation: 'CONCACAF' },
  ITA: { name: 'Italy', code: 'ITA', flag: '🇮🇹', group: 'B', confederation: 'UEFA' },
  QAT: { name: 'Qatar', code: 'QAT', flag: '🇶🇦', group: 'B', confederation: 'AFC' },
  SUI: { name: 'Switzerland', code: 'SUI', flag: '🇨🇭', group: 'B', confederation: 'UEFA' },

  // Group C
  BRA: { name: 'Brazil', code: 'BRA', flag: '🇧🇷', group: 'C', confederation: 'CONMEBOL' },
  MAR: { name: 'Morocco', code: 'MAR', flag: '🇲🇦', group: 'C', confederation: 'CAF' },
  HAI: { name: 'Haiti', code: 'HAI', flag: '🇭🇹', group: 'C', confederation: 'CONCACAF' },
  SCO: { name: 'Scotland', code: 'SCO', flag: '🏴', group: 'C', confederation: 'UEFA' },

  // Group D
  USA: { name: 'USA', code: 'USA', flag: '🇺🇸', group: 'D', confederation: 'CONCACAF' },
  PAR: { name: 'Paraguay', code: 'PAR', flag: '🇵🇾', group: 'D', confederation: 'CONMEBOL' },
  AUS: { name: 'Australia', code: 'AUS', flag: '🇦🇺', group: 'D', confederation: 'AFC' },
  TUR: { name: 'Türkiye', code: 'TUR', flag: '🇹🇷', group: 'D', confederation: 'UEFA' },

  // Group E
  GER: { name: 'Germany', code: 'GER', flag: '🇩🇪', group: 'E', confederation: 'UEFA' },
  CUW: { name: 'Curaçao', code: 'CUW', flag: '🇨🇼', group: 'E', confederation: 'CONCACAF' },
  CIV: { name: 'Ivory Coast', code: 'CIV', flag: '🇨🇮', group: 'E', confederation: 'CAF' },
  ECU: { name: 'Ecuador', code: 'ECU', flag: '🇪🇨', group: 'E', confederation: 'CONMEBOL' },

  // Group F
  NED: { name: 'Netherlands', code: 'NED', flag: '🇳🇱', group: 'F', confederation: 'UEFA' },
  JPN: { name: 'Japan', code: 'JPN', flag: '🇯🇵', group: 'F', confederation: 'AFC' },
  POL: { name: 'Poland', code: 'POL', flag: '🇵🇱', group: 'F', confederation: 'UEFA' },
  TUN: { name: 'Tunisia', code: 'TUN', flag: '🇹🇳', group: 'F', confederation: 'CAF' },

  // Group G
  BEL: { name: 'Belgium', code: 'BEL', flag: '🇧🇪', group: 'G', confederation: 'UEFA' },
  EGY: { name: 'Egypt', code: 'EGY', flag: '🇪🇬', group: 'G', confederation: 'CAF' },
  IRN: { name: 'Iran', code: 'IRN', flag: '🇮🇷', group: 'G', confederation: 'AFC' },
  NZL: { name: 'New Zealand', code: 'NZL', flag: '🇳🇿', group: 'G', confederation: 'OFC' },

  // Group H
  ESP: { name: 'Spain', code: 'ESP', flag: '🇪🇸', group: 'H', confederation: 'UEFA' },
  CPV: { name: 'Cape Verde', code: 'CPV', flag: '🇨🇻', group: 'H', confederation: 'CAF' },
  KSA: { name: 'Saudi Arabia', code: 'KSA', flag: '🇸🇦', group: 'H', confederation: 'AFC' },
  URU: { name: 'Uruguay', code: 'URU', flag: '🇺🇾', group: 'H', confederation: 'CONMEBOL' },

  // Group I
  FRA: { name: 'France', code: 'FRA', flag: '🇫🇷', group: 'I', confederation: 'UEFA' },
  SEN: { name: 'Senegal', code: 'SEN', flag: '🇸🇳', group: 'I', confederation: 'CAF' },
  IRQ: { name: 'Iraq', code: 'IRQ', flag: '🇮🇶', group: 'I', confederation: 'AFC' },
  NOR: { name: 'Norway', code: 'NOR', flag: '🇳🇴', group: 'I', confederation: 'UEFA' },

  // Group J
  ARG: { name: 'Argentina', code: 'ARG', flag: '🇦🇷', group: 'J', confederation: 'CONMEBOL' },
  ALG: { name: 'Algeria', code: 'ALG', flag: '🇩🇿', group: 'J', confederation: 'CAF' },
  AUT: { name: 'Austria', code: 'AUT', flag: '🇦🇹', group: 'J', confederation: 'UEFA' },
  JOR: { name: 'Jordan', code: 'JOR', flag: '🇯🇴', group: 'J', confederation: 'AFC' },

  // Group K
  POR: { name: 'Portugal', code: 'POR', flag: '🇵🇹', group: 'K', confederation: 'UEFA' },
  COD: { name: 'DR Congo', code: 'COD', flag: '🇨🇩', group: 'K', confederation: 'CAF' },
  UZB: { name: 'Uzbekistan', code: 'UZB', flag: '🇺🇿', group: 'K', confederation: 'AFC' },
  COL: { name: 'Colombia', code: 'COL', flag: '🇨🇴', group: 'K', confederation: 'CONMEBOL' },

  // Group L
  ENG: { name: 'England', code: 'ENG', flag: '🏴', group: 'L', confederation: 'UEFA' },
  CRO: { name: 'Croatia', code: 'CRO', flag: '🇭🇷', group: 'L', confederation: 'UEFA' },
  GHA: { name: 'Ghana', code: 'GHA', flag: '🇬🇭', group: 'L', confederation: 'CAF' },
  PAN: { name: 'Panama', code: 'PAN', flag: '🇵🇦', group: 'L', confederation: 'CONCACAF' },
};

// ----------------------------------------------------------------------------
// 2. GROUPS — All 12 groups
// ----------------------------------------------------------------------------
const GROUPS = {
  A: { name: 'Group A', teams: ['MEX', 'RSA', 'KOR', 'CZE'] },
  B: { name: 'Group B', teams: ['CAN', 'ITA', 'QAT', 'SUI'] },
  C: { name: 'Group C', teams: ['BRA', 'MAR', 'HAI', 'SCO'] },
  D: { name: 'Group D', teams: ['USA', 'PAR', 'AUS', 'TUR'] },
  E: { name: 'Group E', teams: ['GER', 'CUW', 'CIV', 'ECU'] },
  F: { name: 'Group F', teams: ['NED', 'JPN', 'POL', 'TUN'] },
  G: { name: 'Group G', teams: ['BEL', 'EGY', 'IRN', 'NZL'] },
  H: { name: 'Group H', teams: ['ESP', 'CPV', 'KSA', 'URU'] },
  I: { name: 'Group I', teams: ['FRA', 'SEN', 'IRQ', 'NOR'] },
  J: { name: 'Group J', teams: ['ARG', 'ALG', 'AUT', 'JOR'] },
  K: { name: 'Group K', teams: ['POR', 'COD', 'UZB', 'COL'] },
  L: { name: 'Group L', teams: ['ENG', 'CRO', 'GHA', 'PAN'] },
};

// ----------------------------------------------------------------------------
// 3. VENUES — All 16 venues
// ----------------------------------------------------------------------------
const VENUES = {
  mexico_city: { id: 'mexico_city', name: 'Estadio Azteca', city: 'Mexico City', country: 'Mexico', countryFlag: '🇲🇽', capacity: 72766, timezone: 'America/Mexico_City', utcOffset: -6 },
  guadalajara: { id: 'guadalajara', name: 'Estadio Akron', city: 'Guadalajara', country: 'Mexico', countryFlag: '🇲🇽', capacity: 44330, timezone: 'America/Mexico_City', utcOffset: -6 },
  monterrey: { id: 'monterrey', name: 'Estadio BBVA', city: 'Monterrey', country: 'Mexico', countryFlag: '🇲🇽', capacity: 50113, timezone: 'America/Monterrey', utcOffset: -6 },
  toronto: { id: 'toronto', name: 'BMO Field', city: 'Toronto', country: 'Canada', countryFlag: '🇨🇦', capacity: 44315, timezone: 'America/Toronto', utcOffset: -4 },
  vancouver: { id: 'vancouver', name: 'BC Place', city: 'Vancouver', country: 'Canada', countryFlag: '🇨🇦', capacity: 48821, timezone: 'America/Vancouver', utcOffset: -7 },
  new_york: { id: 'new_york', name: 'MetLife Stadium', city: 'New York/New Jersey', country: 'USA', countryFlag: '🇺🇸', capacity: 87157, timezone: 'America/New_York', utcOffset: -4 },
  los_angeles: { id: 'los_angeles', name: 'SoFi Stadium', city: 'Los Angeles', country: 'USA', countryFlag: '🇺🇸', capacity: 70240, timezone: 'America/Los_Angeles', utcOffset: -7 },
  miami: { id: 'miami', name: 'Hard Rock Stadium', city: 'Miami', country: 'USA', countryFlag: '🇺🇸', capacity: 64767, timezone: 'America/New_York', utcOffset: -4 },
  atlanta: { id: 'atlanta', name: 'Mercedes-Benz Stadium', city: 'Atlanta', country: 'USA', countryFlag: '🇺🇸', capacity: 67382, timezone: 'America/New_York', utcOffset: -4 },
  seattle: { id: 'seattle', name: 'Lumen Field', city: 'Seattle', country: 'USA', countryFlag: '🇺🇸', capacity: 68740, timezone: 'America/Los_Angeles', utcOffset: -7 },
  houston: { id: 'houston', name: 'NRG Stadium', city: 'Houston', country: 'USA', countryFlag: '🇺🇸', capacity: 72220, timezone: 'America/Chicago', utcOffset: -5 },
  philadelphia: { id: 'philadelphia', name: 'Lincoln Financial Field', city: 'Philadelphia', country: 'USA', countryFlag: '🇺🇸', capacity: 67594, timezone: 'America/New_York', utcOffset: -4 },
  kansas_city: { id: 'kansas_city', name: 'Arrowhead Stadium', city: 'Kansas City', country: 'USA', countryFlag: '🇺🇸', capacity: 76416, timezone: 'America/Chicago', utcOffset: -5 },
  boston: { id: 'boston', name: 'Gillette Stadium', city: 'Boston', country: 'USA', countryFlag: '🇺🇸', capacity: 63815, timezone: 'America/New_York', utcOffset: -4 },
  dallas: { id: 'dallas', name: 'AT&T Stadium', city: 'Dallas', country: 'USA', countryFlag: '🇺🇸', capacity: 70122, timezone: 'America/Chicago', utcOffset: -5 },
  san_francisco: { id: 'san_francisco', name: "Levi's Stadium", city: 'San Francisco Bay Area', country: 'USA', countryFlag: '🇺🇸', capacity: 68500, timezone: 'America/Los_Angeles', utcOffset: -7 },
};

// ----------------------------------------------------------------------------
// 4. GROUP_MATCHES — All 72 group stage matches
// ----------------------------------------------------------------------------
const GROUP_MATCHES = [
  // ==================== MATCHDAY 1 (June 11–17) ====================

  // --- Group A ---
  { id: 1, group: 'A', stage: 'group', matchday: 1, dateUTC: '2026-06-11', timeUTC: '01:00', home: 'MEX', away: 'RSA', venue: 'mexico_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 2, group: 'A', stage: 'group', matchday: 1, dateUTC: '2026-06-12', timeUTC: '00:00', home: 'KOR', away: 'CZE', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group B ---
  { id: 3, group: 'B', stage: 'group', matchday: 1, dateUTC: '2026-06-12', timeUTC: '00:00', home: 'CAN', away: 'ITA', venue: 'toronto', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 4, group: 'B', stage: 'group', matchday: 1, dateUTC: '2026-06-12', timeUTC: '20:00', home: 'QAT', away: 'SUI', venue: 'san_francisco', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group C ---
  { id: 5, group: 'C', stage: 'group', matchday: 1, dateUTC: '2026-06-12', timeUTC: '23:00', home: 'BRA', away: 'MAR', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 6, group: 'C', stage: 'group', matchday: 1, dateUTC: '2026-06-13', timeUTC: '00:00', home: 'HAI', away: 'SCO', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group D ---
  { id: 7, group: 'D', stage: 'group', matchday: 1, dateUTC: '2026-06-13', timeUTC: '03:00', home: 'USA', away: 'PAR', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 8, group: 'D', stage: 'group', matchday: 1, dateUTC: '2026-06-13', timeUTC: '20:00', home: 'AUS', away: 'TUR', venue: 'vancouver', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group E ---
  { id: 9, group: 'E', stage: 'group', matchday: 1, dateUTC: '2026-06-13', timeUTC: '23:00', home: 'GER', away: 'CUW', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 10, group: 'E', stage: 'group', matchday: 1, dateUTC: '2026-06-14', timeUTC: '00:00', home: 'CIV', away: 'ECU', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group F ---
  { id: 11, group: 'F', stage: 'group', matchday: 1, dateUTC: '2026-06-14', timeUTC: '20:00', home: 'NED', away: 'JPN', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 12, group: 'F', stage: 'group', matchday: 1, dateUTC: '2026-06-14', timeUTC: '23:00', home: 'POL', away: 'TUN', venue: 'kansas_city', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group G ---
  { id: 13, group: 'G', stage: 'group', matchday: 1, dateUTC: '2026-06-14', timeUTC: '17:00', home: 'BEL', away: 'EGY', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 14, group: 'G', stage: 'group', matchday: 1, dateUTC: '2026-06-14', timeUTC: '03:00', home: 'IRN', away: 'NZL', venue: 'seattle', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group H ---
  { id: 15, group: 'H', stage: 'group', matchday: 1, dateUTC: '2026-06-15', timeUTC: '00:00', home: 'ESP', away: 'CPV', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 16, group: 'H', stage: 'group', matchday: 1, dateUTC: '2026-06-15', timeUTC: '20:00', home: 'KSA', away: 'URU', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group I ---
  { id: 17, group: 'I', stage: 'group', matchday: 1, dateUTC: '2026-06-15', timeUTC: '23:00', home: 'FRA', away: 'SEN', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 18, group: 'I', stage: 'group', matchday: 1, dateUTC: '2026-06-15', timeUTC: '17:00', home: 'IRQ', away: 'NOR', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group J ---
  { id: 19, group: 'J', stage: 'group', matchday: 1, dateUTC: '2026-06-16', timeUTC: '00:00', home: 'ARG', away: 'ALG', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 20, group: 'J', stage: 'group', matchday: 1, dateUTC: '2026-06-16', timeUTC: '20:00', home: 'AUT', away: 'JOR', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group K ---
  { id: 21, group: 'K', stage: 'group', matchday: 1, dateUTC: '2026-06-16', timeUTC: '23:00', home: 'POR', away: 'COD', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 22, group: 'K', stage: 'group', matchday: 1, dateUTC: '2026-06-16', timeUTC: '17:00', home: 'UZB', away: 'COL', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group L ---
  { id: 23, group: 'L', stage: 'group', matchday: 1, dateUTC: '2026-06-16', timeUTC: '20:00', home: 'ENG', away: 'CRO', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 24, group: 'L', stage: 'group', matchday: 1, dateUTC: '2026-06-17', timeUTC: '00:00', home: 'GHA', away: 'PAN', venue: 'kansas_city', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== MATCHDAY 2 (June 17–23) ====================

  // --- Group A ---
  { id: 25, group: 'A', stage: 'group', matchday: 2, dateUTC: '2026-06-17', timeUTC: '23:00', home: 'MEX', away: 'KOR', venue: 'monterrey', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 26, group: 'A', stage: 'group', matchday: 2, dateUTC: '2026-06-18', timeUTC: '00:00', home: 'RSA', away: 'CZE', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group B ---
  { id: 27, group: 'B', stage: 'group', matchday: 2, dateUTC: '2026-06-18', timeUTC: '20:00', home: 'CAN', away: 'QAT', venue: 'toronto', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 28, group: 'B', stage: 'group', matchday: 2, dateUTC: '2026-06-18', timeUTC: '23:00', home: 'ITA', away: 'SUI', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group C ---
  { id: 29, group: 'C', stage: 'group', matchday: 2, dateUTC: '2026-06-18', timeUTC: '17:00', home: 'BRA', away: 'HAI', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 30, group: 'C', stage: 'group', matchday: 2, dateUTC: '2026-06-19', timeUTC: '00:00', home: 'MAR', away: 'SCO', venue: 'san_francisco', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group D ---
  { id: 31, group: 'D', stage: 'group', matchday: 2, dateUTC: '2026-06-19', timeUTC: '20:00', home: 'USA', away: 'AUS', venue: 'kansas_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 32, group: 'D', stage: 'group', matchday: 2, dateUTC: '2026-06-19', timeUTC: '23:00', home: 'PAR', away: 'TUR', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group E ---
  { id: 33, group: 'E', stage: 'group', matchday: 2, dateUTC: '2026-06-19', timeUTC: '17:00', home: 'GER', away: 'CIV', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 34, group: 'E', stage: 'group', matchday: 2, dateUTC: '2026-06-20', timeUTC: '00:00', home: 'CUW', away: 'ECU', venue: 'monterrey', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group F ---
  { id: 35, group: 'F', stage: 'group', matchday: 2, dateUTC: '2026-06-20', timeUTC: '20:00', home: 'NED', away: 'POL', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 36, group: 'F', stage: 'group', matchday: 2, dateUTC: '2026-06-20', timeUTC: '23:00', home: 'JPN', away: 'TUN', venue: 'seattle', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group G ---
  { id: 37, group: 'G', stage: 'group', matchday: 2, dateUTC: '2026-06-20', timeUTC: '17:00', home: 'BEL', away: 'IRN', venue: 'toronto', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 38, group: 'G', stage: 'group', matchday: 2, dateUTC: '2026-06-20', timeUTC: '03:00', home: 'EGY', away: 'NZL', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group H ---
  { id: 39, group: 'H', stage: 'group', matchday: 2, dateUTC: '2026-06-21', timeUTC: '00:00', home: 'ESP', away: 'KSA', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 40, group: 'H', stage: 'group', matchday: 2, dateUTC: '2026-06-21', timeUTC: '20:00', home: 'CPV', away: 'URU', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group I ---
  { id: 41, group: 'I', stage: 'group', matchday: 2, dateUTC: '2026-06-21', timeUTC: '23:00', home: 'FRA', away: 'IRQ', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 42, group: 'I', stage: 'group', matchday: 2, dateUTC: '2026-06-21', timeUTC: '17:00', home: 'SEN', away: 'NOR', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group J ---
  { id: 43, group: 'J', stage: 'group', matchday: 2, dateUTC: '2026-06-22', timeUTC: '00:00', home: 'ARG', away: 'AUT', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 44, group: 'J', stage: 'group', matchday: 2, dateUTC: '2026-06-22', timeUTC: '20:00', home: 'ALG', away: 'JOR', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group K ---
  { id: 45, group: 'K', stage: 'group', matchday: 2, dateUTC: '2026-06-22', timeUTC: '23:00', home: 'POR', away: 'UZB', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 46, group: 'K', stage: 'group', matchday: 2, dateUTC: '2026-06-22', timeUTC: '17:00', home: 'COD', away: 'COL', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group L ---
  { id: 47, group: 'L', stage: 'group', matchday: 2, dateUTC: '2026-06-22', timeUTC: '20:00', home: 'ENG', away: 'GHA', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 48, group: 'L', stage: 'group', matchday: 2, dateUTC: '2026-06-23', timeUTC: '00:00', home: 'CRO', away: 'PAN', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== MATCHDAY 3 (June 23–27) ====================

  // --- Group A ---
  { id: 49, group: 'A', stage: 'group', matchday: 3, dateUTC: '2026-06-23', timeUTC: '22:00', home: 'MEX', away: 'CZE', venue: 'mexico_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 50, group: 'A', stage: 'group', matchday: 3, dateUTC: '2026-06-23', timeUTC: '22:00', home: 'KOR', away: 'RSA', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group B ---
  { id: 51, group: 'B', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '00:00', home: 'CAN', away: 'SUI', venue: 'toronto', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 52, group: 'B', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '00:00', home: 'ITA', away: 'QAT', venue: 'san_francisco', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group C ---
  { id: 53, group: 'C', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '20:00', home: 'BRA', away: 'SCO', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 54, group: 'C', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '20:00', home: 'MAR', away: 'HAI', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group D ---
  { id: 55, group: 'D', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '23:00', home: 'USA', away: 'TUR', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 56, group: 'D', stage: 'group', matchday: 3, dateUTC: '2026-06-24', timeUTC: '23:00', home: 'PAR', away: 'AUS', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group E ---
  { id: 57, group: 'E', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '00:00', home: 'GER', away: 'ECU', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 58, group: 'E', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '00:00', home: 'CUW', away: 'CIV', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group F ---
  { id: 59, group: 'F', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '20:00', home: 'NED', away: 'TUN', venue: 'seattle', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 60, group: 'F', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '20:00', home: 'JPN', away: 'POL', venue: 'vancouver', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group G ---
  { id: 61, group: 'G', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '23:00', home: 'BEL', away: 'NZL', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 62, group: 'G', stage: 'group', matchday: 3, dateUTC: '2026-06-25', timeUTC: '23:00', home: 'EGY', away: 'IRN', venue: 'kansas_city', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group H ---
  { id: 63, group: 'H', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '00:00', home: 'ESP', away: 'URU', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 64, group: 'H', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '00:00', home: 'CPV', away: 'KSA', venue: 'monterrey', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group I ---
  { id: 65, group: 'I', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '20:00', home: 'FRA', away: 'NOR', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 66, group: 'I', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '20:00', home: 'SEN', away: 'IRQ', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group J ---
  { id: 67, group: 'J', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '23:00', home: 'ARG', away: 'JOR', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 68, group: 'J', stage: 'group', matchday: 3, dateUTC: '2026-06-26', timeUTC: '23:00', home: 'ALG', away: 'AUT', venue: 'san_francisco', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group K ---
  { id: 69, group: 'K', stage: 'group', matchday: 3, dateUTC: '2026-06-27', timeUTC: '00:00', home: 'POR', away: 'COL', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 70, group: 'K', stage: 'group', matchday: 3, dateUTC: '2026-06-27', timeUTC: '00:00', home: 'COD', away: 'UZB', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },

  // --- Group L ---
  { id: 71, group: 'L', stage: 'group', matchday: 3, dateUTC: '2026-06-27', timeUTC: '20:00', home: 'ENG', away: 'PAN', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 72, group: 'L', stage: 'group', matchday: 3, dateUTC: '2026-06-27', timeUTC: '20:00', home: 'CRO', away: 'GHA', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },
];

// ----------------------------------------------------------------------------
// 5. KNOCKOUT_MATCHES — All 32 knockout stage matches
// ----------------------------------------------------------------------------
const KNOCKOUT_MATCHES = [
  // ==================== ROUND OF 32 (June 28 – July 2) ====================
  { id: 73, stage: 'round32', matchNum: 1, dateUTC: '2026-06-28', timeUTC: '17:00', home: 'TBD', homeLabel: '1A', away: 'TBD', awayLabel: '3C/D/E', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 74, stage: 'round32', matchNum: 2, dateUTC: '2026-06-28', timeUTC: '20:00', home: 'TBD', homeLabel: '2C', away: 'TBD', awayLabel: '2D', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 75, stage: 'round32', matchNum: 3, dateUTC: '2026-06-28', timeUTC: '23:00', home: 'TBD', homeLabel: '1B', away: 'TBD', awayLabel: '3A/F/I', venue: 'toronto', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 76, stage: 'round32', matchNum: 4, dateUTC: '2026-06-29', timeUTC: '00:00', home: 'TBD', homeLabel: '2A', away: 'TBD', awayLabel: '2B', venue: 'mexico_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 77, stage: 'round32', matchNum: 5, dateUTC: '2026-06-29', timeUTC: '17:00', home: 'TBD', homeLabel: '1D', away: 'TBD', awayLabel: '3B/G/H', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 78, stage: 'round32', matchNum: 6, dateUTC: '2026-06-29', timeUTC: '20:00', home: 'TBD', homeLabel: '1C', away: 'TBD', awayLabel: '3A/B/F', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 79, stage: 'round32', matchNum: 7, dateUTC: '2026-06-29', timeUTC: '23:00', home: 'TBD', homeLabel: '2E', away: 'TBD', awayLabel: '2F', venue: 'seattle', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 80, stage: 'round32', matchNum: 8, dateUTC: '2026-06-30', timeUTC: '00:00', home: 'TBD', homeLabel: '1E', away: 'TBD', awayLabel: '3G/H/J', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 81, stage: 'round32', matchNum: 9, dateUTC: '2026-06-30', timeUTC: '17:00', home: 'TBD', homeLabel: '1F', away: 'TBD', awayLabel: '3E/I/J', venue: 'boston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 82, stage: 'round32', matchNum: 10, dateUTC: '2026-06-30', timeUTC: '20:00', home: 'TBD', homeLabel: '2G', away: 'TBD', awayLabel: '2H', venue: 'kansas_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 83, stage: 'round32', matchNum: 11, dateUTC: '2026-06-30', timeUTC: '23:00', home: 'TBD', homeLabel: '1G', away: 'TBD', awayLabel: '3I/K/L', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 84, stage: 'round32', matchNum: 12, dateUTC: '2026-07-01', timeUTC: '00:00', home: 'TBD', homeLabel: '2I', away: 'TBD', awayLabel: '2J', venue: 'monterrey', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 85, stage: 'round32', matchNum: 13, dateUTC: '2026-07-01', timeUTC: '17:00', home: 'TBD', homeLabel: '1H', away: 'TBD', awayLabel: '3D/J/K', venue: 'san_francisco', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 86, stage: 'round32', matchNum: 14, dateUTC: '2026-07-01', timeUTC: '20:00', home: 'TBD', homeLabel: '2K', away: 'TBD', awayLabel: '2L', venue: 'guadalajara', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 87, stage: 'round32', matchNum: 15, dateUTC: '2026-07-02', timeUTC: '20:00', home: 'TBD', homeLabel: '1I', away: 'TBD', awayLabel: '3G/H/L', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 88, stage: 'round32', matchNum: 16, dateUTC: '2026-07-02', timeUTC: '23:00', home: 'TBD', homeLabel: '1J', away: 'TBD', awayLabel: '3A/B/C', venue: 'vancouver', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== ROUND OF 16 (July 4–7) ====================
  { id: 89, stage: 'round16', matchNum: 1, dateUTC: '2026-07-04', timeUTC: '20:00', home: 'TBD', homeLabel: 'W73', away: 'TBD', awayLabel: 'W74', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 90, stage: 'round16', matchNum: 2, dateUTC: '2026-07-04', timeUTC: '23:00', home: 'TBD', homeLabel: 'W75', away: 'TBD', awayLabel: 'W76', venue: 'mexico_city', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 91, stage: 'round16', matchNum: 3, dateUTC: '2026-07-05', timeUTC: '20:00', home: 'TBD', homeLabel: 'W77', away: 'TBD', awayLabel: 'W78', venue: 'atlanta', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 92, stage: 'round16', matchNum: 4, dateUTC: '2026-07-05', timeUTC: '23:00', home: 'TBD', homeLabel: 'W79', away: 'TBD', awayLabel: 'W80', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 93, stage: 'round16', matchNum: 5, dateUTC: '2026-07-06', timeUTC: '20:00', home: 'TBD', homeLabel: 'W81', away: 'TBD', awayLabel: 'W82', venue: 'philadelphia', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 94, stage: 'round16', matchNum: 6, dateUTC: '2026-07-06', timeUTC: '23:00', home: 'TBD', homeLabel: 'W83', away: 'TBD', awayLabel: 'W84', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 95, stage: 'round16', matchNum: 7, dateUTC: '2026-07-07', timeUTC: '20:00', home: 'TBD', homeLabel: 'W85', away: 'TBD', awayLabel: 'W86', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 96, stage: 'round16', matchNum: 8, dateUTC: '2026-07-07', timeUTC: '23:00', home: 'TBD', homeLabel: 'W87', away: 'TBD', awayLabel: 'W88', venue: 'seattle', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== QUARTER-FINALS (July 9–11) ====================
  { id: 97, stage: 'quarterfinal', matchNum: 1, dateUTC: '2026-07-09', timeUTC: '22:00', home: 'TBD', homeLabel: 'W89', away: 'TBD', awayLabel: 'W90', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 98, stage: 'quarterfinal', matchNum: 2, dateUTC: '2026-07-10', timeUTC: '00:00', home: 'TBD', homeLabel: 'W91', away: 'TBD', awayLabel: 'W92', venue: 'houston', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 99, stage: 'quarterfinal', matchNum: 3, dateUTC: '2026-07-11', timeUTC: '00:00', home: 'TBD', homeLabel: 'W93', away: 'TBD', awayLabel: 'W94', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 100, stage: 'quarterfinal', matchNum: 4, dateUTC: '2026-07-11', timeUTC: '22:00', home: 'TBD', homeLabel: 'W95', away: 'TBD', awayLabel: 'W96', venue: 'los_angeles', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== SEMI-FINALS (July 14–15) ====================
  { id: 101, stage: 'semifinal', matchNum: 1, dateUTC: '2026-07-14', timeUTC: '23:00', home: 'TBD', homeLabel: 'W97', away: 'TBD', awayLabel: 'W98', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
  { id: 102, stage: 'semifinal', matchNum: 2, dateUTC: '2026-07-15', timeUTC: '23:00', home: 'TBD', homeLabel: 'W99', away: 'TBD', awayLabel: 'W100', venue: 'dallas', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== THIRD-PLACE MATCH (July 18) ====================
  { id: 103, stage: 'third_place', matchNum: 1, dateUTC: '2026-07-18', timeUTC: '22:00', home: 'TBD', homeLabel: 'L101', away: 'TBD', awayLabel: 'L102', venue: 'miami', homeScore: null, awayScore: null, status: 'upcoming' },

  // ==================== FINAL (July 19) ====================
  { id: 104, stage: 'final', matchNum: 1, dateUTC: '2026-07-19', timeUTC: '23:00', home: 'TBD', homeLabel: 'W101', away: 'TBD', awayLabel: 'W102', venue: 'new_york', homeScore: null, awayScore: null, status: 'upcoming' },
];

// ----------------------------------------------------------------------------
// 6. TOURNAMENT_INFO — General tournament metadata
// ----------------------------------------------------------------------------
const TOURNAMENT_INFO = {
  name: 'FIFA World Cup 2026™',
  tagline: 'Canada • Mexico • USA',
  startDate: '2026-06-11',
  endDate: '2026-07-19',
  totalTeams: 48,
  totalMatches: 104,
  totalVenues: 16,
  totalCities: 16,
  totalCountries: 3,
};
