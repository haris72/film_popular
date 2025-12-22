import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthContextProvider from "./context/AuthContext";
import NavBar from "./components/NavBar";

import Home from "./pages/home/Home";
import DetailsPage from "./pages/details/DetailsPage";
import SignIn from "./pages/signin/SignIn";
import SignUp from "./pages/signup/SignUp";
import Profile from "./pages/profile/Profile";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <BrowserRouter>
            <AuthContextProvider>
                <NavBar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/details/:id" element={<DetailsPage />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </AuthContextProvider>
        </BrowserRouter>
    );
}

export default App;
