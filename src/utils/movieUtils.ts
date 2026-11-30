import { imdbMovieIds } from "../movies.ts";

export function pickARandomMovie() {
  return imdbMovieIds[Math.floor(Math.random() * imdbMovieIds.length)];
}

export function checkGuess(title: string, guess: string) {
  guess = guess.toLowerCase().trim().replaceAll(" ", "");
  title = title.toLowerCase().trim().replaceAll(" ", "");

  return guess === title;
}
