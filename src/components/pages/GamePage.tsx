import { Header } from "../simple/Header.tsx";
import { getMovies } from "../../services/movieServices.ts";
import { useEffect, useState } from "react";
import type { MovieType } from "../../movieType.ts";
import { Game } from "../simple/Game.tsx";

export function GamePage() {
  const [movie, setMovie] = useState<MovieType>();
  const [guesses, setGuesses] = useState(0);

  useEffect(() => {
    getMovies().then((value) => setMovie(value));
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <Header onSetMovie={setMovie} onSetGuesses={setGuesses} />
      {movie ? (
        <Game
          movie={movie}
          guesses={guesses}
          onSetGuesses={setGuesses}
          onSetMovie={setMovie}
        />
      ) : (
        <p>Game Loading...</p>
      )}
    </div>
  );
}
