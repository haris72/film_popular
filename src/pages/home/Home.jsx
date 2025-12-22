import { useEffect, useState } from "react";
import { getLatestMoviesWithCriticScore, getMovieDetails } from "../../api/tmdb";
import { getOmdbData } from "../../api/omdb";
import HomeMovieCard from "./HomeMovieCard";
import "./Home.css";

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function mapWithConcurrency(items, mapper, concurrency = 5) {
            const results = new Array(items.length);
            let index = 0;

            async function worker() {
                while (index < items.length) {
                    const current = index++;
                    results[current] = await mapper(items[current], current);
                }
            }

            const workers = Array.from(
                { length: Math.min(concurrency, items.length) },
                () => worker()
            );

            await Promise.all(workers);
            return results;
        }

        async function load() {
            try {
                // 2 pages -> ~40 candidates
                const [page1, page2] = await Promise.all([
                    getLatestMoviesWithCriticScore(1),
                    getLatestMoviesWithCriticScore(2),
                ]);

                // Remove duplicates
                const combined = [...page1, ...page2];
                const seen = new Set();
                const candidates = [];
                for (const movie of combined) {
                    if (!seen.has(movie.id)) {
                        seen.add(movie.id);
                        candidates.push(movie);
                    }
                }

                // Get imdb_id via TMDb details -> get Metascore via OMDb
                const enriched = await mapWithConcurrency(
                    candidates,
                    async (movie) => {
                        let imdbId = null;
                        try {
                            const details = await getMovieDetails(movie.id);
                            imdbId = details?.imdb_id || null;
                        } catch {
                            imdbId = null;
                        }

                        let metaScore = null;
                        try {
                            if (imdbId) {
                                const omdb = await getOmdbData(imdbId);
                                const raw = omdb?.Metascore; // "81" or "N/A"
                                const parsed = Number(raw);
                                metaScore = Number.isFinite(parsed) ? parsed : null;
                            }
                        } catch {
                            metaScore = null;
                        }

                        return {
                            ...movie,
                            imdb_id: imdbId,
                            metaScore,
                        };
                    },
                    5
                );

                // Sort: Metascore (high->low), fallback to TMDb vote_average
                enriched.sort((a, b) => {
                    const aMeta = a.metaScore ?? -1;
                    const bMeta = b.metaScore ?? -1;
                    if (bMeta !== aMeta) return bMeta - aMeta;

                    const aTmdb = typeof a.vote_average === "number" ? a.vote_average : 0;
                    const bTmdb = typeof b.vote_average === "number" ? b.vote_average : 0;
                    return bTmdb - aTmdb;
                });

                setMovies(enriched.slice(0, 30));
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }

        load();
    }, []);

    if (loading) return <p>Loading movies...</p>;

    return (
        <div className="home" style={{ gridTemplateColumns: "repeat(10, 1fr)" }}>
            <h1 style={{ gridColumn: "1 / -1", textAlign: "left", margin: "0 0 1rem 0" }}>
                30 Best Movies in the Last 12 Months
            </h1>

            {movies.map((movie) => (
                <HomeMovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default Home;