const signs = require('../data/signs.json');
const planets = require('../data/planets.json');
const houses = require('../data/houses.json');
const aspectsData = require('../data/aspects.json');

// Get sign name from longitude (0-360)
function getSignName(longitude) {
  const signIndex = Math.floor(longitude / 30);
  const signNames = ['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
  return signNames[signIndex];
}

// Generate interpretation for a single planet
function interpretPlanet(planetName, longitude, house) {
  const sign = getSignName(longitude);
  const planetData = planets[planetName] || { keywords: '' };
  const signData = signs[sign] || { keywords: '' };
  const houseData = houses[house] || { area: '' };
  return {
    summary: `${planetName} in ${sign} in house ${house}`,
    details: `Your ${planetName} represents ${planetData.keywords}. It is placed in ${sign}, which brings ${signData.keywords} energy. This falls in the ${house} house of ${houseData.area}, suggesting that ${planetData.keywords} manifests in areas related to ${houseData.area}.`
  };
}

// Generate full chart interpretation
function interpretFullChart(positions, housesData, aspects) {
  const interpretations = [];
  
  // Planets in signs and houses
  for (let [planet, pos] of Object.entries(positions)) {
    // Determine house: we need to map longitude to house cusp (simplified: use house number based on cusp boundaries)
    // For simplicity, we'll just use the house number from the positions array (not implemented here)
    // In a real app, you'd calculate which house contains the planet's longitude.
    const houseNum = 1; // placeholder
    interpretations.push(interpretPlanet(planet, pos.longitude, houseNum));
  }
  
  // Aspects
  const aspectInterpretations = aspects.map(asp => {
    const aspData = aspectsData[asp.aspect] || { nature: '', keywords: '' };
    return {
      summary: `${asp.planet1} ${asp.aspect} ${asp.planet2} (orb ${asp.orb}°)`,
      details: `This ${asp.aspect} (${aspData.nature}) creates a relationship between your ${asp.planet1} and ${asp.planet2}. ${aspData.keywords}`
    };
  });
  
  return {
    planets: interpretations,
    aspects: aspectInterpretations
  };
}

// Deeper meaning feature: incorporate user context
function deeperMeaning(context, chartData) {
  // This could use a simple template or call an AI API (OpenAI) with the chart data and user context.
  // For now, just a placeholder.
  return `Considering your context: "${context}", your chart suggests that... [personalized insight based on planetary transits or progressions].`;
}

module.exports = {
  interpretFullChart,
  deeperMeaning
};
