import {GuessesUsedStatCard} from "./GuessesUsedStatCard.tsx";
import {AmountRightStatCard} from "./AmountRightStatCard.tsx";
import {AmountWrongStatCard} from "./AmountWrongStatCard.tsx";
import {HintCard} from "./HintCard.tsx";
import {GuessInput} from "./GuessInput.tsx";
import type {MovieType} from "../../movieType.ts";
import {useState} from "react";

interface GameProps {
    movie: MovieType;
}

export function Game({movie}: GameProps){
    const [guesses, setGuesses] = useState(0);

    return (
        <div>
            <div className="flex align-items justify-center gap-5">
                <GuessesUsedStatCard guesses={guesses}/>
                <AmountRightStatCard/>
                <AmountWrongStatCard/>
            </div>
            <HintCard hint={movie?.plot ?? "No hint to display"}/>
            <GuessInput onSetGuesses={() => setGuesses(guesses + 1)}/>
        </div>
    )
}