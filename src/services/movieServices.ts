import type { MovieType } from "../movieType.ts";
import { pickARandomMovie } from "../utils/movieUtils.ts";

export async function getMovies(): Promise<MovieType | undefined> {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${pickARandomMovie()}&apikey=2011831`,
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
