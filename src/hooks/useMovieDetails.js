import { useEffect, useState } from "react";
import { getMovieDetails, getMovieCredits, getPersonDetails } from "../api/tmdb";
import { getOmdbData } from "../api/omdb";


export function useMovieDetails(id) {
    const [movie, setMovie] = useState(null);
    const [cast, setCast] = useState([]);
    const [director, setDirector] = useState(null);
    const [directorKnownFor, setDirectorKnownFor] = useState([]);
    const [critics, setCritics] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [criticsLoading, setCriticsLoading] = useState(false);

    useEffect(() => {
        async function load() {
            try {
                const tmdbMovie = await getMovieDetails(id);
                setMovie(tmdbMovie);


                // Fetch credits for cast & director
                const credits = await getMovieCredits(id);
                setCast(credits.cast.slice(0, 10)); // Get top 10 cast members
                // Zoek regisseur in crew
                const directorObj = credits.crew.find(person => person.job === 'Director');
                setDirector(directorObj);
                // Haal bekende films van regisseur op via TMDB person details
                if (directorObj && directorObj.id) {
                    try {
                        const personDetails = await getPersonDetails(directorObj.id);
                        // Filter op regie-werk en sorteer op populariteit
                        const directedMovies = (personDetails.movie_credits.crew || [])
                            .filter(m => m.job === 'Director')
                            .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
                            .slice(0, 5)
                            .map(f => ({ id: f.id, title: f.title }));
                        setDirectorKnownFor(directedMovies);
                    } catch (e) {
                        setDirectorKnownFor([]);
                    }
                } else {
                    setDirectorKnownFor([]);
                }

                setLoading(false); // Set loading to false after movie and cast are loaded

                // Load critics separately
                if (tmdbMovie.imdb_id) {
                    setCriticsLoading(true);
                    try {
                        const omdbData = await getOmdbData(tmdbMovie.imdb_id);
                        setCritics(omdbData);
                        setReviews(omdbData.Ratings || []);
                    } catch (metaError) {
                        console.error('Failed to fetch OMDB data:', metaError);
                        setCritics(null);
                        setReviews([]);
                    } finally {
                        setCriticsLoading(false);
                    }
                }
            } catch (e) {
                console.error(e);
                setLoading(false);
            }
        }

        load();
    }, [id]);

    return { movie, cast, director, directorKnownFor, critics, reviews, loading, criticsLoading };
}
