import {Header} from "../simple/Header.tsx";
import {StatCardGroup} from "../simple/StatCardGroup.tsx";

export function Game() {
    return (
        <div className="max-w-6xl mx-auto">
            <Header/>
            <StatCardGroup/>
        </div>
    )
}