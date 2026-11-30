import { HintCard } from "./HintCard.tsx";
import { GuessInput } from "./GuessInput.tsx";
import type { MovieType } from "../../movieType.ts";
import { useState } from "react";
import { StatCardGroup } from "./StatCardGroup.tsx";

interface GameProps {
  movie: MovieType;
}

export function Game({ movie }: GameProps) {
  const [guesses, setGuesses] = useState(0);
  const [input, setInput] = useState("");
  console.log(input);
  return (
    <div>
      <StatCardGroup guesses={guesses} />
      <HintCard
        hint={movie?.poster ?? "No poster to display"}
        guesses={guesses}
      />
      <GuessInput
        onSetGuesses={() => setGuesses(guesses + 1)}
        input={input}
        onSetInput={setInput}
      />
    </div>
  );
}
