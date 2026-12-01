import { Delete, Send } from "lucide-react";
import { checkGuess } from "../../utils/movieUtils.ts";
import type { MovieType } from "../../movieType.ts";
import { getMovies } from "../../services/movieServices.ts";

interface GuessInputProps {
  guesses: number;
  onSetGuesses: (guesses: number) => void;
  input: string;
  onSetInput: (newInput: string) => void;
  movieTitle: string;
  onSetMovie: (movie: MovieType | undefined) => void;
}

export function GuessInput({
  guesses,
  onSetGuesses,
  input,
  onSetInput,
  movieTitle,
  onSetMovie,
}: GuessInputProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-4 mt-2">
      <input
        value={input}
        onChange={(e) => onSetInput(e.target.value)}
        placeholder="Guess a movie title..."
        className="p-4 rounded-2xl w-full sm:w-7/12 bg-white border border-gray-200"
      />
      <div className="flex flex-row gap-1">
        <button
          onClick={() => {
            onSetInput("");
          }}
          className="text-sm font-medium text-gray-500 p-4 rounded-2xl bg-white border border-gray-200 hover:bg-blue-50 flex items-center gap-1"
        >
          <Delete size={15} />
          Clear
        </button>
        <button
          onClick={() => {
            const isAnswerCorrect = checkGuess(movieTitle, input);

            if (isAnswerCorrect) {
              onSetGuesses(0);
              onSetInput("");
              getMovies().then((value) => onSetMovie(value));
            } else {
              onSetGuesses(guesses + 1);
            }

            if (guesses === 5) {
              onSetGuesses(0);
              onSetInput("");
              getMovies().then((value) => onSetMovie(value));
            }
          }}
          className="p-4 rounded-2xl text-white flex items-center gap-1 bg-amber-400 border border-gray-200 hover:bg-amber-500 text-sm font-medium"
        >
          Guess
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
