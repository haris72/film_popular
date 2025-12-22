import React from "react";
import { Link } from "react-router-dom";

function HomeMovieCard({ movie }) {
    return (
        <div className="movie-card">
            <h3>{movie.title}</h3>

            <img
                src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                alt={movie.title}
            />

            <p>Rating: {movie.vote_average}</p>

            <Link to={`/details/${movie.id}`}>Details</Link>
        </div>
    );
}

export default HomeMovieCard;
