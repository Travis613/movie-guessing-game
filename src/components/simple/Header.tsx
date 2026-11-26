import { Clapperboard } from 'lucide-react';
import {NewMovieBtn} from "./NewMovieBtn.tsx";

export function Header() {
    return (
        <header className="flex flex-col  my-4 gap-7">
            <div className="flex justify-between">
                <div className="flex  items-center gap-2">
                    <div className="rounded-lg bg-amber-400 p-1">
                        <Clapperboard className="text-white"/>
                    </div>
                    <h1 className="text-2xl font-bold font-sans">
                        Movie Guessing Game
                    </h1>
                </div>
                <NewMovieBtn />
        </div>
            <hr className="text-gray-200"/>
        </header>
    )
}