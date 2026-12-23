// Haalt filmgegevens op bij TMDB. De sleutel blijft op de server.
import process from "node:process";

const BASE_URL = "https://api.themoviedb.org/3";

function json(body, status = 200) {
    return Response.json(body, {
        status,
        headers: {
            "Cache-Control": status === 200 ? "public, max-age=300" : "no-store",
        },
    });
}

function isoDate(date) {
    return date.toISOString().split("T")[0];
}

// Vertaalt een verzoek van de app naar een vast TMDB-adres.
// Geeft null terug als het verzoek niet is toegestaan.
function buildRequest(query) {
    const type = query.get("type");

    if (type === "popular") {
        return { path: "/movie/popular", params: { page: "1" } };
    }

    if (type === "discover") {
        const page = query.get("page") ?? "1";
        if (!/^[1-9]\d{0,2}$/.test(page) || Number(page) > 500) return null;

        const today = new Date();
        const lastYear = new Date(today);
        lastYear.setFullYear(today.getFullYear() - 1);

        return {
            path: "/discover/movie",
            params: {
                sort_by: "vote_average.desc",
                "primary_release_date.gte": isoDate(lastYear),
                "primary_release_date.lte": isoDate(today),
                "vote_count.gte": "50",
                include_adult: "false",
                page,
            },
        };
    }

    const id = query.get("id") ?? "";
    if (!/^\d{1,10}$/.test(id)) return null;

    if (type === "movie") return { path: `/movie/${id}`, params: {} };
    if (type === "credits") return { path: `/movie/${id}/credits`, params: {} };
    if (type === "person") {
        return {
            path: `/person/${id}`,
            params: { append_to_response: "movie_credits" },
        };
    }

    return null;
}

export default async function handler(req) {
    if (req.method !== "GET") return json({ error: "Alleen GET is toegestaan." }, 405);

    const request = buildRequest(new URL(req.url).searchParams);
    if (!request) return json({ error: "Ongeldig verzoek." }, 400);

    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) return json({ error: "TMDB_API_KEY is niet ingesteld." }, 500);

    const params = new URLSearchParams({
        ...request.params,
        language: "en-US",
        api_key: apiKey,
    });

    try {
        const res = await fetch(`${BASE_URL}${request.path}?${params}`, {
            signal: AbortSignal.timeout(8000),
        });
        if (res.status === 404) return json({ error: "Niet gevonden." }, 404);
        if (!res.ok) {
            console.error(`TMDB gaf status ${res.status}`);
            return json({ error: "TMDB gaf een fout.", upstreamStatus: res.status }, 502);
        }
        return json(await res.json());
    } catch {
        // De fout zelf niet loggen: daar kan het adres met de sleutel in staan.
        console.error("TMDB is niet bereikbaar");
        return json({ error: "TMDB is niet bereikbaar." }, 502);
    }
}
