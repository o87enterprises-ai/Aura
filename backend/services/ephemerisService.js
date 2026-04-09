const swisseph = require('swisseph');
const path = require('path');

// Set ephemeris path (absolute or relative to this file)
const ephePath = path.join(__dirname, '../ephe');
swisseph.swe_set_ephe_path(ephePath);

// Helper: convert calendar date to Julian day (UT)
function dateToJulian(year, month, day, hour, minute, second = 0) {
  const ut = hour + minute / 60 + second / 3600;
  return swisseph.swe_julday(year, month, day, ut, swisseph.SE_GREG_CAL);
}

// Helper: get planet position (UT)
function getPlanetPosition(jd, planetId) {
  const flags = swisseph.SEFLG_SWIEPH; // use Swiss Ephemeris
  const result = swisseph.swe_calc_ut(jd, planetId, flags);
  if (result.error) throw new Error(`Planet ${planetId} error: ${result.error}`);
  return {
    longitude: result.data[0],
    latitude: result.data[1],
    distance: result.data[2],
    longitudeSpeed: result.data[3],
    latitudeSpeed: result.data[4],
    distanceSpeed: result.data[5]
  };
}

// List of planets we want (IDs from swisseph constants)
const planetList = [
  { id: swisseph.SE_SUN, name: 'Sun' },
  { id: swisseph.SE_MOON, name: 'Moon' },
  { id: swisseph.SE_MERCURY, name: 'Mercury' },
  { id: swisseph.SE_VENUS, name: 'Venus' },
  { id: swisseph.SE_MARS, name: 'Mars' },
  { id: swisseph.SE_JUPITER, name: 'Jupiter' },
  { id: swisseph.SE_SATURN, name: 'Saturn' },
  { id: swisseph.SE_URANUS, name: 'Uranus' },
  { id: swisseph.SE_NEPTUNE, name: 'Neptune' },
  { id: swisseph.SE_PLUTO, name: 'Pluto' }
];

// Get positions for all planets
function getAllPlanetPositions(jd) {
  const positions = {};
  planetList.forEach(p => {
    positions[p.name] = getPlanetPosition(jd, p.id);
  });
  return positions;
}

// Calculate houses (Placidus system)
function calculateHouses(jd, latitude, longitude) {
  // 'P' = Placidus; other options: 'K' (Koch), 'R' (Regiomontanus), etc.
  const houseSystem = 'P';
  const result = swisseph.swe_houses_ex(jd, 0, latitude, longitude, houseSystem);
  if (result.error) throw new Error(`House calculation error: ${result.error}`);
  return {
    houses: result.house,        // array of 12 house cusps
    ascendant: result.ascendant,
    mc: result.mc,
    armc: result.armc,
    vertex: result.vertex,
    equatorialAscendant: result.equatorialAscendant,
    coAscendant1: result.coAscendant1,
    coAscendant2: result.coAscendant2,
    polarAscendant: result.polarAscendant
  };
}

// Calculate aspects between planets (simplified)
function calculateAspects(positions) {
  // This is a placeholder. Real aspect calculation requires comparing longitudes,
  // applying orbs, and considering planet speeds.
  // You'll need to implement aspect logic based on astrological rules.
  const aspects = [];
  const planetNames = Object.keys(positions);
  for (let i = 0; i < planetNames.length; i++) {
    for (let j = i + 1; j < planetNames.length; j++) {
      const p1 = planetNames[i];
      const p2 = planetNames[j];
      const lon1 = positions[p1].longitude;
      const lon2 = positions[p2].longitude;
      const diff = Math.abs(lon1 - lon2) % 360;
      const possibleAspects = [
        { angle: 0, name: 'Conjunction', orb: 8 },
        { angle: 60, name: 'Sextile', orb: 6 },
        { angle: 90, name: 'Square', orb: 6 },
        { angle: 120, name: 'Trine', orb: 6 },
        { angle: 180, name: 'Opposition', orb: 8 }
      ];
      for (let asp of possibleAspects) {
        const deviation = Math.min(Math.abs(diff - asp.angle), Math.abs(360 - diff - asp.angle));
        if (deviation <= asp.orb) {
          aspects.push({
            planet1: p1,
            planet2: p2,
            aspect: asp.name,
            angle: asp.angle,
            orb: deviation.toFixed(2),
            exact: deviation === 0
          });
          break; // only one aspect per pair (simplified)
        }
      }
    }
  }
  return aspects;
}

module.exports = {
  dateToJulian,
  getPlanetPosition,
  getAllPlanetPositions,
  calculateHouses,
  calculateAspects,
  planetList,
  swisseph // expose if needed
};
