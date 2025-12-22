import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main style={{ textAlign: "center", marginTop: "4rem" }}>
            <h1>404</h1>
            <p>Page not found</p>
            <Link to="/">← Back to Home</Link>
        </main>
    );
}

export default NotFound;