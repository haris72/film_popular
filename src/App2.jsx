//import logo from './logo.svg';

import React, {useEffect, useState} from 'react';
//import SearchMovies from './components/searchMovies/SearchMovies';
import axios from 'axios'
import './App.css';
import {BrowserRouter as Router, Route, Switch} from "react-router-dom";
import Home2 from './pages/home/Home2';
import DetailsPage from './pages/details/DetailsPage';


//const [endpoint, setEndpoint] = useState('https://pokeapi.co/api/v2/pokemon/');
//const apiKey = 'c7401172c6msh77c0da62f826c97p1d1c1fjsn225728c984a7'

function App() {


    return (
<>

            {/*<div className="tab-wrapper">*/}

                <Switch>
                    <Route exact path="/" >
                        <Home2/>
                    </Route>

                    <Route path='/details/:id'>
                        <DetailsPage/>
                    </Route>

                </Switch>


</>

    );

}

export default App;



