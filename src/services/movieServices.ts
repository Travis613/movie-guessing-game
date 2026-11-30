import { imdbMovieIds } from "../movies.ts";
import type { MovieType } from "../movieType.ts";

export function pickARandomMovie() {
  return imdbMovieIds[Math.floor(Math.random() * imdbMovieIds.length)];
}

export async function getMovies(): Promise<MovieType | undefined> {
  try {
    const response = await fetch(
      `http://www.omdbapi.com/?i=${pickARandomMovie()}&apikey=2011831`,
    );
    if (!response.ok) {
      return {} as MovieType;
    } else {
      const movie = await response.json();
      return {
        title: movie.Title,
        poster: movie.Poster,
      } as MovieType;
    }
  } catch (error) {
    console.error(error);
  }
}
