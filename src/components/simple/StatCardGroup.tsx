import {AmountWrongStatCard} from "./AmountWrongStatCard.tsx";
import {AmountRightStatCard} from "./AmountRightStatCard.tsx";
import {GuessesUsedStatCard} from "./GuessesUsedStatCard.tsx";

interface StatCardGroupProps {
    guesses: number;
}

export function StatCardGroup({guesses}: StatCardGroupProps){
    return (
        <div className="flex align-items justify-center gap-5">
            <GuessesUsedStatCard guesses={guesses}/>
            <AmountRightStatCard/>
            <AmountWrongStatCard/>
        </div>
    )
}