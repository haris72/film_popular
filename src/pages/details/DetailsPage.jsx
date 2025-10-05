import React, {useEffect, useState, useContext} from 'react';
import {Link, useParams} from 'react-router-dom';
import axios from 'axios';
import { Context } from '../../context/Context';
import '../home/Home.css'
import createDateString from "../../helpers/createDateString.js";

//import DetailsPage_API2 from "./DetailsPage_API2.jsx";
function DetailsPage() {
    //const [details, setDetails] = useState({});
    //const [id, setId] = useState('');
    const {id} = useParams();

    const [film, setFilm] = useState([]);
    const [films_title, setFilms] = useState([]);
    const [critics, setCritics] = useState([]);
    const [criticsReviews, setCriticsReviews] = useState([]);

    useEffect(() => {

        async function fetchData() {


            try {

                const films = await axios.get('https://api.themoviedb.org/3/movie/' + id + '?api_key=0701d685bef48809de766bf21ee0e924&language=en-US'
                );
                setFilm(films.data)
                setFilms(films.data.title.replace(/\s+/g, '-'))


                // const timer = setTimeout(() => {
                // }, 5000);

                //setFilms(film)
                //console.log(films_critics)
            } catch (e) {
                console.error(e);
                //toggleError(true);
            }
            //toggleLoading(false);

        }

        if (id) {
            fetchData();
            //reset()
        }
    }, [id]);


    useEffect(() => {

        //setName(setMoviesCritics);

        async function fetchData() {
            //toggleError(false);
            //toggleLoading(true);

            try {

                //const $id = query.replace("/title/", "").substring(0,query.length-8)


                const films = await axios.get('https://metacriticapi.p.rapidapi.com/movies/' + films_title,
                    {
                        headers: {
                            'x-rapidapi-key': 'c7401172c6msh77c0da62f826c97p1d1c1fjsn225728c984a7'
                        }
                    });


                setCritics(films.data)
                setCriticsReviews(films.data.recentReviews)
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

        fetchData(films_title)

        // if (id) {
        //     fetchData(setMoviesHandler);
        //     //reset()
        // }
    }, [films_title]);

    return (
        <>
            <main>
                <section className="film-card">
                    <h1>
                        <li>{film.title}</li>
                    </h1>
                    <ul><p>Director: {critics.director}</p></ul>
                    <ul><p>Genre: {critics.genre}</p></ul>
                    <ul><p>{film.overview}</p></ul>
                    <img
                        alt="Afbeelding"
                        src={'https://image.tmdb.org/t/p/w200' + film.backdrop_path}
                    />

                    <li>{film.tagline}</li>

                    <br/>


                    <div className="home">

                        {/*<DetailsPage_API2 setMoviesCritics={films_title}/>*/}
                        {criticsReviews.map((home, index) =>
                            <ul>
                                <li key={index}>{home.name} ({createDateString(home.date)})</li>
                                <li key={index}>grade: {home.grade}</li>
                                <li key={index}>{home.body}</li>
                            </ul>
                        )

                        }
                    </div>

                    <p>Terug naar de <Link to="/">Homepagina</Link></p>
                </section>
            </main>

        </>
    );
}

export default DetailsPage;