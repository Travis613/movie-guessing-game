import {Header} from "../simple/Header.tsx";
import {GuessesUsedStatCard} from "../simple/GuessesUsedStatCard.tsx";
import {AmountRightStatCard} from "../simple/AmountRightStatCard.tsx";
import {AmountWrongStatCard} from "../simple/AmountWrongStatCard.tsx";
import {HintCard} from "../simple/HintCard.tsx";
import {GuessInput} from "../simple/GuessInput.tsx";
import {getMovies} from "../../services/movieServices.ts";
import {useEffect, useState} from "react";
import type {MovieType} from "../../movieType.ts";

export function Game() {
    const [movie, setMovie] = useState<MovieType>();

    useEffect(()=>{
        getMovies().then((value) => setMovie(value));
    }, [])

    return (
        <div className="max-w-6xl mx-auto">
            <Header/>
            <div className="flex align-items justify-center gap-5">
                <GuessesUsedStatCard/>
                <AmountRightStatCard/>
                <AmountWrongStatCard/>
            </div>
            <HintCard hint={movie?.plot ?? "No hint to display"}/>
            <GuessInput/>
        </div>
    )
}