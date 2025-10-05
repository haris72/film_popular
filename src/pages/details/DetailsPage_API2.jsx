import React, {useEffect, useState} from 'react';
//import './SearchBar.css';
import axios from "axios";
import '../home/Home.css'
import {Link, NavLink, Route, BrowserRouter as Router, BrowserRouter} from 'react-router-dom';
import DetailsPage from "../details/DetailsPage.jsx";


function DetailsPage_API2({setMoviesCritics}) {

    const [name, setName] = useState([]);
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

            setName(setMoviesCritics);

            async function fetchData() {
                //toggleError(false);
                //toggleLoading(true);

                try {

                    //const $id = query.replace("/title/", "").substring(0,query.length-8)


                    const films = await axios.get('https://metacriticapi.p.rapidapi.com/movies/' + name,
                        {
                            headers: {
                                'x-rapidapi-key': 'c7401172c6msh77c0da62f826c97p1d1c1fjsn225728c984a7'
                            }
                        });


                    setFilm(films.data)
                    //setFilmsTitle([...Object.values(film.data.title), film.data.title])
                    //setFilmsTitle([...filmstitle, film.data.title])
                    //setFilmsYear([...Object.values(film.data.year), film.data.title])
                    //setFilmsYear([...filmsyear, film.data.year])

                    //console.log(films.data)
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
        }, [name]);


        return (
<>

    <section className="film-card">

        {/*<Link to={`/DetailsPage/${film.id}`}>{film.original_title}</Link>*/}

        {/*{film.original_title}*/}
        {/*<ul><p>{film.overview}</p></ul>*/}
        {/*<img*/}
        {/*    alt="Afbeelding"*/}
        {/*            src={'https://image.tmdb.org/t/p/w200/' + film.backdrop_path}*/}
        {/*        />*/}

                <li>{film.metaScore}</li>
                <br/>
            </section>
</>

        );

    }
export default DetailsPage_API2;