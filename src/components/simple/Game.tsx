import { HintCard } from "./HintCard.tsx";
import { GuessInput } from "./GuessInput.tsx";
import type { MovieType } from "../../movieType.ts";
import { useState } from "react";
import { StatCardGroup } from "./StatCardGroup.tsx";

interface GameProps {
  movie: MovieType;
  guesses: number;
  onSetGuesses: (guesses: number) => void;
}

export function Game({ movie, guesses, onSetGuesses }: GameProps) {
  const [input, setInput] = useState("");

  return (
    <div>
      <StatCardGroup guesses={guesses} />
      <HintCard
        hint={movie?.poster ?? "No poster to display"}
        guesses={guesses}
      />
      <GuessInput
        onSetGuesses={() => onSetGuesses(guesses + 1)}
        input={input}
        onSetInput={setInput}
      />
    </div>
  );
}
