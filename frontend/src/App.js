import React, { useEffect, useState } from "react";
import api from "./services/api";
import MovieCard from "./components/MovieCard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [ratings, setRatings] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/movies")
      .then((res) => setMovies(res.data))
      .catch(() => setMessage("❌ Erro ao carregar filmes"));
  }, []);

  const onRate = async (movieId, stars) => {
    try {
      await api.post("/ratings", { movie_id: movieId, stars });
      setRatings((prev) => ({ ...prev, [movieId]: stars }));
    } catch (e) {
      setMessage("❌ Erro ao salvar avaliação");
    }
  };

  const getRecommendations = async () => {
    try {
      const res = await api.get("/recommendations");
      if (res.data.message) {
        setMessage(res.data.message);
      } else {
        setMessage(
          "🎬 Recomendações: " + res.data.map((m) => m.nome).join(", ")
        );
      }
    } catch (e) {
      setMessage("❌ Erro ao gerar recomendações");
    }
  };

  const clear = async () => {
    await api.delete("/ratings");
    setRatings({});
    setMessage("✅ Avaliações apagadas");
  };

  const ratedCount = Object.keys(ratings).length;

  return (
    <div className="container py-4">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold text-primary">🎥 CineMatch</h1>
        <div>
          <button
            className="btn btn-success me-2"
            disabled={ratedCount < 5}
            onClick={getRecommendations}
          >
            Ver Recomendações
          </button>
          <button className="btn btn-outline-danger" onClick={clear}>
            Desfazer Avaliações
          </button>
        </div>
      </header>

      {message && <div className="alert alert-info">{message}</div>}

      <div className="row g-3">
        {movies.map((m) => (
          <div key={m.id} className="col-sm-6 col-md-4 col-lg-3">
            <MovieCard
              movie={m}
              userRating={ratings[m.id]}
              onRate={(stars) => onRate(m.id, stars)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
