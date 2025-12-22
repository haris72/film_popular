import axios from "axios";

export async function getMetaCriticByImdb(imdbId) {
    const res = await axios.get(
        `https://metacriticapi.p.rapidapi.com/movies/${imdbId}`,
        {
            headers: {
                "x-rapidapi-key": 'c7401172c6msh77c0da62f826c97p1d1c1fjsn225728c984a7',
                "x-rapidapi-host": "metacriticapi.p.rapidapi.com"
            }
        }
    );

    return res.data;
}
