import React, {useEffect, useState} from 'react';
//import './SearchBar.css';
import axios from "axios";
import './Home.css'
import {Link, NavLink, Route, BrowserRouter as Router, BrowserRouter} from 'react-router-dom';
import DetailsPage from "../details/DetailsPage.jsx";
import Home_API2 from "./Home_API2.jsx";
// Added state variable location to App.jsx
// Passed state-setter-function as callback prop to SearchBar in App.jsx


function Home() {

   // const [id, setId] = useState('');
    //const [film, setFilm] = useState([]);
    const [films, setFilms] = useState([]);

    //let [MoviesHandler, setMoviesHandler] = useState([]);
    //const [filmstitle, setFilmsTitle] = useState([]);
    //const [filmsyear, setFilmsYear] = useState([]);
    //const [star, fivenext] = useState(0)
    //function reset() {
    //setFilm( []);
    //}

    useEffect(() => {


        async function fetchData() {
            // toggleError(false);
            // toggleLoading(true);
            //clearState();


            try {
                const result = await axios.get(
                    'https://api.themoviedb.org/3/movie/popular?api_key=0701d685bef48809de766bf21ee0e924&language=en-US&page=1'
                );

                console.log(result)
                setFilms(result.data.results)


            } catch (e) {
                console.error(e);
                // toggleError(true);
                // ging er iets mis? Plaatsen we geen data in de state
            }
            // toggleLoading(false);
        }

        //const timer = setTimeout(() => {
        //}, 5000);

        fetchData();




    }, []);



        return (
<>
    <div className="home">
        {
            films.map((datas, star) => {
                return <Home_API2 key={star} setMoviesHandler={datas.id}/>
            })
        }
    </div>

</>

        );

    }
export default Home;