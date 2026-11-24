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
            return await response.json();
        }
    }catch(error){
        console.error(error);
    }

}