import { Link } from "react-router-dom";

function HomeMovieCard({ movie }) {
    const hasTmdbScore =
        typeof movie.vote_average === "number" &&
        typeof movie.vote_count === "number" &&
        movie.vote_count > 0;

    const hasMetaScore =
        typeof movie.metaScore === "number" &&
        Number.isFinite(movie.metaScore) &&
        movie.metaScore > 0;

    return (
        <div className="movie-card">
            <h3>{movie.title}</h3>

            {movie.poster_path && (
                <img
                    src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`}
                    alt={movie.title}
                />
            )}

            <p>Critics score (Metascore): {hasMetaScore ? movie.metaScore : "No score"}</p>
            <p>TMDb score: {hasTmdbScore ? movie.vote_average.toFixed(1) : "No score"}</p>

            <Link to={`/details/${movie.id}`} className="details-button">
                View details
            </Link>
        </div>
    );
}

export default HomeMovieCard;