const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../data/cinematch_movies.json');
let movies = JSON.parse(fs.readFileSync(file, 'utf8'));

exports.list = (req, res) => {
  // filtros: genero, titulo (busca), ano
  const { genero, titulo, ano } = req.query;
  let result = movies.slice();
  if (genero) result = result.filter(m => m.genero === genero);
  if (titulo) result = result.filter(m => m.nome.toLowerCase().includes(titulo.toLowerCase()));
  if (ano) result = result.filter(m => String(m.ano) === String(ano));
  return res.json(result);
};

exports._raw = () => movies; // para testes
