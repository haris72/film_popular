//import logo from './logo.svg';

import React, {useContext, useState} from 'react';
//import SearchMovies from './components/searchMovies/SearchMovies';
import './App.css';
import {Navigate, Route, Routes, useNavigate} from "react-router-dom";
import Home from './pages/home/Home.jsx';
import DetailsPage from './pages/details/DetailsPage.jsx';
import NavBar from './components/NavBar.jsx';
import SignIn from './pages/signin/SignIn.jsx';
import SignUp from './pages/signup/SignUp.jsx';

import { AuthContext } from './context/AuthContext.jsx';
import Profile from "./pages/profile/Profile.jsx";

function App() {
    const { isAuth } = useContext(AuthContext);
    //let i = 0;
    const [error, toggleError] = useState(false);
    const [films, setFilms] = useState([]);
    const [loading, toggleLoading] = useState(false);
    const navigate = useNavigate();
    const clearState = () => {
        setFilms([]);
    };

    return (
        <>
            {/*<div className="tab-wrapper">*/}

            <NavBar />
            <div className="content">
                <Routes>
                    <Route path='/' element={<Home />}/>
                    <Route path="/detailspage/:id" element={<DetailsPage />}/>
                    <Route path="/profile" element={isAuth ? <Profile /> : <Navigate to="/"/>}/>
                    <Route path="/signin" element={<SignIn />}/>
                    <Route path="/signup" element={<SignUp />}/>


                </Routes>

            {/*</div>*/}

            </div>


        </>

    );

}

export default App;



