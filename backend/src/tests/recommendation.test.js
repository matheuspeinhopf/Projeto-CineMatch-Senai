const recommendationService = require('../services/recommendationService');

test('recomendação - cenários básicos', () => {
  const movies = recommendationService.getMovies();
  // cenário: avaliar 5 filmes (ids arbitrários) criando preferencia em Ficção Científica
  const ratings = {
    1: 5, // A Origem - ficcao
    2: 4, // Matrix
    13: 5, // Batman (acao)
    14: 4, // Mad Max (acao)
    19: 2  // Corra! (terror)
  };
  const recs = recommendationService.recommend(movies, ratings);
  expect(Array.isArray(recs)).toBe(true);
  // deve retornar até 5 itens
  expect(recs.length).toBeLessThanOrEqual(5);
});
