import axios from "axios";

const API_KEY = "0701d685bef48809de766bf21ee0e924";
const BASE_URL = "https://api.themoviedb.org/3";

// Haal populaire films op
export async function getPopularMovies() {
    const res = await axios.get(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
    );
    return res.data.results;
}

// Haal details van een film op
export async function getMovieDetails(id) {
    const res = await axios.get(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`
    );
    return res.data;
}

// Haal credits van een film op
export async function getMovieCredits(id) {
    const res = await axios.get(
        `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
    );
    return res.data;
}

// Haal details van een persoon (regisseur) op, inclusief bekende films
export async function getPersonDetails(personId) {
    const res = await axios.get(
        `${BASE_URL}/person/${personId}?api_key=${API_KEY}&language=en-US&append_to_response=movie_credits`
    );
    return res.data;
}

// Nieuw: laatste films (12 maanden) op hoogste score
export async function getLatestMoviesWithCriticScore(page = 1) {
    const today = new Date();
    const lastYear = new Date(today);
    lastYear.setFullYear(today.getFullYear() - 1);

    const fromDate = lastYear.toISOString().split("T")[0];
    const toDate = today.toISOString().split("T")[0];

    const res = await axios.get(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}` +
            `&language=en-US` +
            `&sort_by=vote_average.desc` +
            `&primary_release_date.gte=${fromDate}` +
            `&primary_release_date.lte=${toDate}` +
            `&vote_count.gte=50` +
            `&include_adult=false` +
            `&page=${page}`
    );

    return res.data.results;
}