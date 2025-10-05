import React, {useEffect, useState} from 'react';
//import './SearchBar.css';
import axios from "axios";
import './Home.css'
import {Link, NavLink, Route, BrowserRouter as Router, BrowserRouter} from 'react-router-dom';
import DetailsPage from "../details/DetailsPage.jsx";


function Home_API2({setMoviesHandler}) {

    const [id, setId] = useState('');
    const [film, setFilm] = useState([]);
    //const [films, setFilms] = useState([]);

    //const [MoviesHandler, setMoviesHandler] = useState([]);
    //const [filmstitle, setFilmsTitle] = useState([]);
    //const [filmsyear, setFilmsYear] = useState([]);
    //const [star, fivenext] = useState(0)
    //function reset() {
    //setFilm( []);
    //}



        useEffect(() => {

            setId(setMoviesHandler);

            async function fetchData() {
                //toggleError(false);
                //toggleLoading(true);

                try {

                    //const $id = query.replace("/title/", "").substring(0,query.length-8)


                    const films = await axios.get('https://api.themoviedb.org/3/movie/' + id + '?api_key=0701d685bef48809de766bf21ee0e924&language=en-US'
                    );
                    setFilm(films.data)
                    //setFilmsTitle([...Object.values(film.data.title), film.data.title])
                    //setFilmsTitle([...filmstitle, film.data.title])
                    //setFilmsYear([...Object.values(film.data.year), film.data.title])
                    //setFilmsYear([...filmsyear, film.data.year])

                    console.log(films.data)
                } catch (e) {
                    console.error(e);
                    //toggleError(true);
                }
                //toggleLoading(false);

            }

            fetchData()

            // if (id) {
            //     fetchData(setMoviesHandler);
            //     //reset()
            // }
        }, [id]);


        return (
<>

    <section className="film-card">

        <Link to={`/DetailsPage/${film.id}`}>{film.original_title}</Link>

        {/*{film.original_title}*/}
        {/*<ul><p>{film.overview}</p></ul>*/}
        <img
            alt="Afbeelding"
                    src={'https://image.tmdb.org/t/p/w200/' + film.backdrop_path}
                />

                <li>{film.tagline}</li>
                <br/>
            </section>
</>

        );

    }
export default Home_API2;