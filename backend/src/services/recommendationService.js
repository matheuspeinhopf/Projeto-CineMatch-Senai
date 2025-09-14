const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '../data/cinematch_movies.json');
const MOVIES = JSON.parse(fs.readFileSync(file, 'utf8'));

function pointsFromStars(stars){
  switch(stars){
    case 1: return -2;
    case 2: return -1;
    case 3: return 0;
    case 4: return 1;
    case 5: return 2;
    default: return 0;
  }
}

function groupGenreScores(ratings){
  const genreScores = {};
  for(const [movieIdStr, stars] of Object.entries(ratings)){
    const id = Number(movieIdStr);
    const movie = MOVIES.find(m => m.id === id);
    if(!movie) continue;
    const g = movie.genero;
    genreScores[g] = (genreScores[g] || 0) + pointsFromStars(stars);
  }
  return genreScores;
}

function classifyGenre(score){
  if(score > 0) return 'Preferido';
  if(score === 0) return 'Neutro';
  return 'Rejeitado';
}

function getMovies(){
  return MOVIES.slice();
}

function recommend(movies, ratings){
  const totalMovies = movies.length;
  const ratedIds = new Set(Object.keys(ratings).map(x=>Number(x)));
  if(ratedIds.size === totalMovies){
    // caso extra RN003.7
    // identificar genero mais preferido
    const genreScores = groupGenreScores(ratings);
    const prefGenres = Object.keys(genreScores).filter(g => genreScores[g] > 0);
    if(prefGenres.length === 0){
      // retorna top 5 por nota global
      const top = movies.sort((a,b)=>b.nota - a.nota || a.id - b.id).slice(0,5);
      return top;
    }
    // escolher gênero preferido com critério adicional
    prefGenres.sort((a,b)=>{
      const bestA = movies.filter(m=>m.genero===a).reduce((mx,c)=> Math.max(mx,c.nota), 0);
      const bestB = movies.filter(m=>m.genero===b).reduce((mx,c)=> Math.max(mx,c.nota), 0);
      if(bestB !== bestA) return bestB - bestA;
      return 0; // desempate por id do filme será aplicado abaixo
    });
    const chosenGenre = prefGenres[0];
    const finalists = movies.filter(m=>m.genero===chosenGenre).sort((a,b)=> b.nota - a.nota || a.id - b.id).slice(0,5);
    return finalists;
  }

  const genreScores = groupGenreScores(ratings);
  // tratar generos não avaliados com score 0
  for(const m of movies){ if(!(m.genero in genreScores)) genreScores[m.genero] = 0; }

  // Calcular score final para filmes não avaliados
  const candidates = movies.filter(m => !ratedIds.has(m.id)).map(m => {
    const scoreGenero = genreScores[m.genero];
    const scoreFinal = (scoreGenero * 0.7) + (m.nota * 0.3);
    return { ...m, scoreGenero, scoreFinal };
  });

  // ordenar por scoreFinal desc, desempate por nota global maior, depois menor id
  candidates.sort((a,b) => {
    if (b.scoreFinal !== a.scoreFinal) return b.scoreFinal - a.scoreFinal;
    if (b.nota !== a.nota) return b.nota - a.nota;
    return a.id - b.id;
  });

  // selecionar até 5 com no máximo 3 de mesmo genero
  const selected = [];
  const genreCount = {};

  // Primeiro preencher respeitando max 3 por gênero, mas reservando a última vaga para gênero neutro
  for(const c of candidates){
    if(selected.length >= 4) break; // manter espaço para a última vaga
    const cnt = genreCount[c.genero] || 0;
    if(cnt >= 3) continue;
    selected.push(c);
    genreCount[c.genero] = cnt + 1;
  }

  // A última vaga: preferir gênero Neutro (scoreGenero == 0) que ainda não foi incluído
  const remaining = candidates.filter(c => !selected.some(s => s.id===c.id) );
  let last = remaining.find(c => c.scoreGenero === 0 && (genreCount[c.genero]||0) < 3);
  if(!last){
    // segundo critério: maior scoreFinal respeitando max 3 genero
    last = remaining.find(c => (genreCount[c.genero]||0) < 3);
  }
  if(last){ selected.push(last); }

  // Se não houver filmes suficientes, retornar os selecionados (pode ser <5)
  return selected.slice(0,5);
}

module.exports = { recommend, getMovies };
