import { HintCard } from "./HintCard.tsx";
import { GuessInput } from "./GuessInput.tsx";
import type { MovieType } from "../../movieType.ts";
import { useState } from "react";

interface GameProps {
  movie: MovieType;
  onSetMovie: (movie: MovieType | undefined) => void;
  guesses: number;
  onSetGuesses: (guesses: number) => void;
}

export function Game({ movie, guesses, onSetGuesses, onSetMovie }: GameProps) {
  const [input, setInput] = useState("");

  return (
    <div>
      <HintCard
        hint={movie?.poster ?? "No poster to display"}
        guesses={guesses}
      />
      <GuessInput
        guesses={guesses}
        onSetGuesses={onSetGuesses}
        input={input}
        onSetInput={setInput}
        movieTitle={movie.title}
        onSetMovie={onSetMovie}
      />
    </div>
  );
}
