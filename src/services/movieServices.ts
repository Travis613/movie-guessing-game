import {imdbMovieIds} from "../movies.ts";

function pickARandomMovie(){
    return imdbMovieIds[Math.floor(Math.random() * imdbMovieIds.length)];
}

export async function getMovies() {
    try{
        const response = await fetch(`http://www.omdbapi.com/?i=${pickARandomMovie()}&apikey=2011831`);
        if(!response.ok){
            return "Could not find fetch a movie";
        }else{
            const movie = await response.json();
            return {
                plot: movie.Plot,
                title: movie.Title,
                actors: movie.Actors,
                director: movie.Director,
                genre: movie.Genre,
                awards: movie.Awards,
            }
        }
    }catch(error){
        console.error(error);
    }

}