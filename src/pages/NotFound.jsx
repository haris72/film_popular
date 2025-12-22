import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main style={{ textAlign: "center", marginTop: "4rem" }}>
            <h1>404</h1>
            <p>Pagina niet gevonden</p>
            <Link to="/">← Terug naar Home</Link>
        </main>
    );
}

export default NotFound;
