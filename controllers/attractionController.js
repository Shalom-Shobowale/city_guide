const Attraction = require('../models/Attraction');

exports.getAttractionsByCity = async (req, res) => {
  try {
    const { category, sort } = req.query;
    const filter = { cityId: req.params.cityId };
    if (category) filter.category = category;

    let query = Attraction.find(filter);
    if (sort === 'rating') query = query.sort({ avgRating: -1 });

    const attractions = await query.exec();
    res.json(attractions);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAttractionById = async (req, res) => {
  try {
    const attraction = await Attraction.findById(req.params.id);
    if (!attraction) return res.status(404).json({ error: 'Attraction not found' });
    res.json(attraction);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
