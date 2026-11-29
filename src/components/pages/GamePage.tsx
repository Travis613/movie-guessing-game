import {Header} from "../simple/Header.tsx";
import {getMovies} from "../../services/movieServices.ts";
import {useEffect, useState} from "react";
import type {MovieType} from "../../movieType.ts";
import {Game} from "../simple/Game.tsx";

export function GamePage() {
    const [movie, setMovie] = useState<MovieType>();

    useEffect(()=>{
        getMovies().then((value) => setMovie(value));
    }, [])

    return (
        <div className="max-w-6xl mx-auto">
            <Header/>
            {movie ? <Game movie={movie}/> : <p>Game Loading...</p>}
        </div>
    )
}