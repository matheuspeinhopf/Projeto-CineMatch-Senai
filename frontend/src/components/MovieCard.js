import React from "react";
import RatingStars from "./RatingStars";

export default function MovieCard({ movie, userRating, onRate }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={movie.poster_url}
        className="card-img-top"
        alt={movie.nome}
        style={{ height: "320px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{movie.nome}</h5>
        <p className="text-muted mb-1">
          {movie.genero} • {movie.ano}
        </p>
        <p className="mb-2">
          ⭐ {movie.nota.toFixed(1)} (nota global)
        </p>
        <div className="mt-auto">
          <RatingStars
            current={userRating}
            onRate={(stars) => onRate(stars)}
          />
        </div>
      </div>
    </div>
  );
}
