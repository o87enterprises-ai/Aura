const { dateToJulian, getAllPlanetPositions, calculateHouses, calculateAspects } = require('../services/ephemerisService');
const { interpretFullChart, deeperMeaning } = require('../services/interpretationService');

exports.calculateChart = (req, res) => {
  try {
    const { year, month, day, hour, minute, latitude, longitude, timezone, context } = req.body;
    
    // Convert to Julian day (UT)
    const jd = dateToJulian(year, month, day, hour - timezone, minute);
    
    // Get planetary positions
    const positions = getAllPlanetPositions(jd);
    
    // Calculate houses
    const houses = calculateHouses(jd, latitude, longitude);
    
    // Calculate aspects
    const aspects = calculateAspects(positions);
    
    // Generate interpretation
    const interpretation = interpretFullChart(positions, houses, aspects);
    
    // If user provided context, add deeper meaning
    let deeper = null;
    if (context) {
      deeper = deeperMeaning(context, { positions, houses, aspects });
    }
    
    res.json({
      success: true,
      data: {
        julianDay: jd,
        positions,
        houses,
        aspects,
        interpretation,
        deeperMeaning: deeper
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
