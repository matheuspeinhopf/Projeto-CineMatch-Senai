const recommendationService = require('../services/recommendationService');

// Avaliações em memória (para facilitar execução). Pode ser substituído por DB se preferir.
let ratings = {}; // { movieId: stars }

exports.create = (req, res) => {
  const { movie_id, stars } = req.body;
  if (!movie_id || !stars) return res.status(400).json({ error: 'movie_id e stars são obrigatórios' });
  if (stars < 1 || stars > 5) return res.status(400).json({ error: 'stars deve ser 1 a 5' });
  ratings[movie_id] = stars;
  return res.status(201).json({ movie_id, stars });
};

exports.clear = (req, res) => {
  ratings = {};
  return res.status(200).json({ ok: true });
};

exports.recommend = (req, res) => {
  const movies = recommendationService.getMovies();
  const recommendations = recommendationService.recommend(movies, ratings);
  if (recommendations.error) return res.status(200).json({ message: recommendations.error });
  return res.json(recommendations);
};

exports._test_reset = () => { ratings = {}; };
exports._test_getRatings = () => ratings;
