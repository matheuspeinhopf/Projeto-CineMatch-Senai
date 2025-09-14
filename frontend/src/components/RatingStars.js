import React from "react";

export default function RatingStars({ current, onRate }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          className={`btn btn-sm me-1 ${
            current === s ? "btn-warning" : "btn-outline-secondary"
          }`}
          onClick={() => onRate(s)}
        >
          {s} ⭐
        </button>
      ))}
    </div>
  );
}
