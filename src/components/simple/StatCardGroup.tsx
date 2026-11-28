import {GuessesUsedStatCard} from "./GuessesUsedStatCard.tsx";
import {AmountRightStatCard} from "./AmountRightStatCard.tsx";
import {AmountWrongStatCard} from "./AmountWrongStatCard.tsx";

export function StatCardGroup(){
    return (
        <div className="flex align-items justify-center gap-5">
            <GuessesUsedStatCard/>
            <AmountRightStatCard/>
            <AmountWrongStatCard/>
        </div>
    )
}