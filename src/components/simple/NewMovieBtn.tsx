import {Sparkles} from "lucide-react";

export function NewMovieBtn() {
    return (
        <div>
            <button className="flex border-2 border-gray-300 rounded-lg py-1 px-2 gap-1 bg-white hover:bg-blue-50">
                <Sparkles className="text-amber-400"/>
                New Movie
            </button>
        </div>
    )
}