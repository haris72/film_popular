import React, {useEffect, useState, useContext} from 'react';
//import './SearchBar.css';
import axios from "axios";
import './Home.css'
import {Link, NavLink, Route, Switch, BrowserRouter as Router, BrowserRouter} from 'react-router-dom';
import { Context } from '../../context/Context';
//import {findAllByDisplayValue} from "@testing-library/react";
//import DetailsPage from "../details/DetailsPage";
// Added state variable location to App.jsx
// Passed state-setter-function as callback prop to SearchBar in App.jsx



function Home2() {

    //const [id, setId] = useState('');
    const [film, setFilm] = useState([]);

    const { setMoviesHandler } = useContext(Context);

    //function reset() {
    //setFilm( []);
    //}

    useEffect(() => {

        async function fetchData() {
            //toggleError(false);
            //toggleLoading(true);

            try {
                const films = await axios.get(
                    'https://api.themoviedb.org/3/movie/popular?api_key=0701d685bef48809de766bf21ee0e924&language=en-US&page=1'
                );
                setFilm(films.data.results)

                //setFilmsTitle([...Object.values(film.data.title), film.data.title])
                //setFilmsTitle([...filmstitle, film.data.title])
                //setFilmsYear([...Object.values(film.data.year), film.data.title])
                //setFilmsYear([...filmsyear, film.data.year])

                console.log(films)
            } catch (e) {
                console.error(e);
                //toggleError(true);
            }
            //toggleLoading(false);

        }


            fetchData();
            //reset()

    }, []);


    return (


        <section className="home">
            {film.map((datas) => {


            return <span key = {datas.id} className="film-card">


{/*//{setMoviesHandler(datas.id)}*/}

            <Link to={`/details/${datas.original_title}`}>{datas.original_title}</Link>

            {/*<ul><p>{film.overview}</p></ul>*/}
            <img
                alt="Afbeelding"
                src={'https://image.tmdb.org/t/p/w200/' + datas.backdrop_path}
            />

            <li>{datas.title}</li>
</span>

            })}

            <br/>
        </section>

    );

}

export default Home2;