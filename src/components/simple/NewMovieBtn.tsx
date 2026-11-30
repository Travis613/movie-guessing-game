import { Sparkles } from "lucide-react";
import type { MovieType } from "../../movieType.ts";
import { getMovies } from "../../services/movieServices.ts";

interface GamePageProps {
  onSetMovie: (movie: MovieType | undefined) => void;
  onSetGuesses: (guesses: number) => void;
}

export function NewMovieBtn({ onSetMovie, onSetGuesses }: GamePageProps) {
  return (
    <div>
      <button
        onClick={() =>
          getMovies().then((value) => {
            onSetMovie(value as MovieType);
            onSetGuesses(0);
          })
        }
        className="flex border-2 border-gray-300 rounded-lg py-1 px-2 gap-1 bg-white hover:bg-blue-50"
      >
        <Sparkles className="text-amber-400" />
        New Movie
      </button>
    </div>
  );
}
