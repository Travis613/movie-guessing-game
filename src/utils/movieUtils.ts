import { imdbMovieIds } from "../movies.ts";

export function pickARandomMovie() {
  return imdbMovieIds[Math.floor(Math.random() * imdbMovieIds.length)];
}

export function checkGuess(title: string, guess: string) {
  guess = guess.toLowerCase();
  title = title.toLowerCase();

  return guess === title;
}
