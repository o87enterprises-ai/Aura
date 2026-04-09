// In-memory search index for astrology content
const astrologyIndex = {
  planets: [
    { id: 'sun', type: 'planet', title: 'Sun', description: 'Core identity, ego, and life force. Creativity, vitality, and the conscious self.', symbol: '☉' },
    { id: 'moon', type: 'planet', title: 'Moon', description: 'Emotions, instincts, and the subconscious. Nurturing, intuition, and emotional patterns.', symbol: '☽' },
    { id: 'mercury', type: 'planet', title: 'Mercury', description: 'Communication, intellect, and reasoning. How you think, speak, and process information.', symbol: '☿' },
    { id: 'venus', type: 'planet', title: 'Venus', description: 'Love, beauty, and values. Relationships, aesthetics, and what you find pleasurable.', symbol: '♀' },
    { id: 'mars', type: 'planet', title: 'Mars', description: 'Action, desire, and aggression. Drive, energy, and how you pursue goals.', symbol: '♂' },
    { id: 'jupiter', type: 'planet', title: 'Jupiter', description: 'Expansion, luck, and philosophy. Growth, abundance, and higher learning.', symbol: '♃' },
    { id: 'saturn', type: 'planet', title: 'Saturn', description: 'Discipline, responsibility, and limitations. Structure, karma, and life lessons.', symbol: '♄' },
    { id: 'uranus', type: 'planet', title: 'Uranus', description: 'Innovation, rebellion, and sudden change. Awakening and originality.', symbol: '♅' },
    { id: 'neptune', type: 'planet', title: 'Neptune', description: 'Dreams, illusions, and spirituality. Imagination, compassion, and the mystical.', symbol: '♆' },
    { id: 'pluto', type: 'planet', title: 'Pluto', description: 'Transformation, power, and rebirth. Deep psychological processes and regeneration.', symbol: '♇' },
  ],
  signs: [
    { id: 'aries', type: 'sign', title: 'Aries', description: 'Fire sign. Initiative, courage, action.', symbol: '♈︎' },
    { id: 'taurus', type: 'sign', title: 'Taurus', description: 'Earth sign. Stability, patience, sensuality.', symbol: '♉︎' },
    { id: 'gemini', type: 'sign', title: 'Gemini', description: 'Air sign. Communication, curiosity, adaptability.', symbol: '♊︎' },
    { id: 'cancer', type: 'sign', title: 'Cancer', description: 'Water sign. Emotion, nurturing, intuition.', symbol: '♋︎' },
    { id: 'leo', type: 'sign', title: 'Leo', description: 'Fire sign. Creativity, confidence, expression.', symbol: '♌︎' },
    { id: 'virgo', type: 'sign', title: 'Virgo', description: 'Earth sign. Analysis, service, precision.', symbol: '♍︎' },
    { id: 'libra', type: 'sign', title: 'Libra', description: 'Air sign. Balance, harmony, relationships.', symbol: '♎︎' },
    { id: 'scorpio', type: 'sign', title: 'Scorpio', description: 'Water sign. Intensity, transformation, depth.', symbol: '♏︎' },
    { id: 'sagittarius', type: 'sign', title: 'Sagittarius', description: 'Fire sign. Exploration, philosophy, freedom.', symbol: '♐︎' },
    { id: 'capricorn', type: 'sign', title: 'Capricorn', description: 'Earth sign. Ambition, structure, responsibility.', symbol: '♑︎' },
    { id: 'aquarius', type: 'sign', title: 'Aquarius', description: 'Air sign. Innovation, community, individuality.', symbol: '♒︎' },
    { id: 'pisces', type: 'sign', title: 'Pisces', description: 'Water sign. Spirituality, compassion, imagination.', symbol: '♓︎' },
  ],
  aspects: [
    { id: 'conjunction', type: 'aspect', title: 'Conjunction', description: '0° - Blending energies together', symbol: '☌' },
    { id: 'opposition', type: 'aspect', title: 'Opposition', description: '180° - Tension and polarity', symbol: '☍' },
    { id: 'trine', type: 'aspect', title: 'Trine', description: '120° - Harmony and flow', symbol: '△' },
    { id: 'square', type: 'aspect', title: 'Square', description: '90° - Challenges and friction', symbol: '□' },
    { id: 'sextile', type: 'aspect', title: 'Sextile', description: '60° - Opportunities', symbol: '⚹' },
  ],
};

const searchInIndex = (query, type) => {
  const normalizedQuery = query.toLowerCase().trim();
  const results = [];
  
  const categories = type ? [type] : Object.keys(astrologyIndex);
  
  categories.forEach(category => {
    const items = astrologyIndex[category];
    if (!items) return;
    
    items.forEach(item => {
      const titleMatch = item.title.toLowerCase().includes(normalizedQuery);
      const descMatch = item.description.toLowerCase().includes(normalizedQuery);
      
      if (titleMatch || descMatch) {
        let relevance = titleMatch ? 2 : 1;
        if (item.title.toLowerCase() === normalizedQuery) relevance = 3;
        results.push({ ...item, relevance });
      }
    });
  });
  
  return results.sort((a, b) => b.relevance - a.relevance);
};

const search = async (req, res) => {
  try {
    const { query, q, type, mode } = req.query;
    const bodyQuery = req.body ? (req.body.query || req.body.q) : null;
    const searchQuery = query || q || bodyQuery;
    
    if (!searchQuery || searchQuery.trim().length === 0) {
      return res.status(400).json({
        error: 'Search query is required',
        suggestions: ['Try: sun, moon, aries, trine']
      });
    }
    
    // Search astrology index
    const astrologyResults = searchInIndex(searchQuery, type);
    
    // For news/geopolitical queries, return a message
    const isNewsQuery = /war|conflict|iran|news|politics|election|government/i.test(searchQuery);
    
    res.json({
      query: searchQuery,
      type: type || 'all',
      mode: mode || 'standard',
      count: astrologyResults.length,
      results: astrologyResults,
      ...(isNewsQuery && {
        notice: 'News/geopolitical search is not yet integrated. Showing astrology results.',
        newsResults: []
      }),
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({
      error: 'Search failed',
      message: error.message
    });
  }
};

module.exports = { search };
