import { Link, useParams } from "react-router-dom";
import { useMovieDetails } from "../../hooks/useMovieDetails";
import createDateString from "../../helpers/createDateString";

function DetailsPage() {
    const { id } = useParams();
    const { movie, cast, director, directorKnownFor, critics, reviews, loading, criticsLoading } = useMovieDetails(id);

    if (loading) return <p>Loading details...</p>;
    if (!movie) return <p>Movie not found</p>;

    return (
        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>{movie.title}</h1>

            <p style={{ textAlign: 'center', fontSize: '18px', marginBottom: '30px' }}>{movie.overview}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '20px', alignItems: 'start' }}>
                <div>
                    <h2>Details</h2>
                    <p><strong>Release date:</strong> {movie.release_date}</p>
                    <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
                    <p><strong>Average score:</strong> {movie.vote_average}/10 ({movie.vote_count} votes)</p>
                    <p><strong>Genres:</strong> {movie.genres.map(g => g.name).join(', ')}</p>

                    <h2 style={{ marginTop: '20px' }}>Cast</h2>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {cast.slice(0, 5).map(actor => (
                            <li key={actor.id} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                                {actor.profile_path && (
                                    <img
                                        src={`https://image.tmdb.org/t/p/w45${actor.profile_path}`}
                                        alt={actor.name}
                                        style={{ width: '45px', height: '45px', borderRadius: '50%', marginRight: '10px' }}
                                    />
                                )}
                                <div>
                                    <strong>{actor.name}</strong><br />
                                    <small>as {actor.character}</small>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div style={{ textAlign: 'center' }}>
                    {movie.backdrop_path && (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                            alt={movie.title}
                            style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}
                        />
                    )}

                    {director && (
                        <div style={{ marginTop: '18px', marginBottom: '10px', textAlign: 'center' }}>
                            <strong>Director:</strong> {director.name}
                            {directorKnownFor && directorKnownFor.length > 0 && (
                                <div style={{ fontSize: '0.95em', marginTop: '6px' }}>
                                    Known for: {directorKnownFor.map((f, i) => (
                                        <span key={f.id}>
                                            <a
                                                href={`https://www.themoviedb.org/movie/${f.id}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ color: '#007bff', textDecoration: 'underline' }}
                                            >
                                                {f.title}
                                            </a>
                                            {i < directorKnownFor.length - 1 ? ', ' : ''}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div>
                    <h2>Critics Scores</h2>
                    {criticsLoading ? (
                        <p>Loading critics...</p>
                    ) : critics && critics.Ratings ? (
                        critics.Ratings.map((rating, index) => {
                            let url = null;
                            if (rating.Source === "Internet Movie Database" && movie.imdb_id) {
                                url = `https://www.imdb.com/title/${movie.imdb_id}/reviews`;
                            } else if (rating.Source === "Rotten Tomatoes") {
                                url = `https://www.rottentomatoes.com/search?search=${encodeURIComponent(movie.title)}`;
                            } else if (rating.Source === "Metacritic") {
                                url = `https://www.metacritic.com/search/all/${encodeURIComponent(movie.title)}/results`;
                            }

                            let firstSentence = rating.Text ? rating.Text.split('. ')[0] + '.' : rating.Value;

                            return (
                                <div key={index} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
                                    <strong>{rating.Source}:</strong> {firstSentence}{" "}
                                    {url && (
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: '#007bff', fontWeight: 400, fontSize: '0.95em', marginLeft: 4 }}
                                        >
                                            [Read more]
                                        </a>
                                    )}
                                </div>
                            );
                        })
                    ) : (
                        <p>No critic data available</p>
                    )}
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontSize: '18px' }}>
                    ← Back to Home
                </Link>
            </div>
        </main>
    );
}

export default DetailsPage;