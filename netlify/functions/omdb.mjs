// Haalt beoordelingen op bij OMDb. De sleutel blijft op de server.
import process from "node:process";

function json(body, status = 200) {
    return Response.json(body, {
        status,
        headers: {
            "Cache-Control": status === 200 ? "public, max-age=300" : "no-store",
        },
    });
}

export default async function handler(req) {
    if (req.method !== "GET") return json({ error: "Alleen GET is toegestaan." }, 405);

    const imdbId = new URL(req.url).searchParams.get("i") ?? "";
    if (!/^tt\d{7,10}$/.test(imdbId)) return json({ error: "Ongeldig IMDb-nummer." }, 400);

    const apiKey = process.env.OMDB_API_KEY;
    if (!apiKey) return json({ error: "OMDB_API_KEY is niet ingesteld." }, 500);

    const params = new URLSearchParams({ i: imdbId, apikey: apiKey });

    try {
        const res = await fetch(`https://www.omdbapi.com/?${params}`, {
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) {
            console.error(`OMDb gaf status ${res.status}`);
            return json({ error: "OMDb gaf een fout.", upstreamStatus: res.status }, 502);
        }
        return json(await res.json());
    } catch {
        // De fout zelf niet loggen: daar kan het adres met de sleutel in staan.
        console.error("OMDb is niet bereikbaar");
        return json({ error: "OMDb is niet bereikbaar." }, 502);
    }
}
