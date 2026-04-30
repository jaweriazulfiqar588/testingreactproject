import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Movies() {

  const movies = [
    {
      id: 1,
      title: "Avengers",
      poster: "https://via.placeholder.com/300x200",
      rating: "8.5"
    },
    {
      id: 2,
      title: "Inception",
      poster: "https://via.placeholder.com/300x200",
      rating: "9.0"
    },
    {
      id: 3,
      title: "Interstellar",
      poster: "https://via.placeholder.com/300x200",
      rating: "8.8"
    },
    {
      id: 4,
      title: "Batman",
      poster: "https://via.placeholder.com/300x200",
      rating: "7.9"
    }
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🎬 Movies</h2>

      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-3 col-sm-6 mb-4" key={movie.id}>
            <div className="card h-100 shadow-sm">

              <img
                src={movie.poster}
                alt={movie.title}
                className="card-img-top"
                style={{ height: "300px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h6 className="card-title">{movie.title}</h6>
                <p className="text-warning fw-bold">
                  ⭐ {movie.rating}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;