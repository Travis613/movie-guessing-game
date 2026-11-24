import {BrowserRouter, Routes, Route} from "react-router";
import {Game} from "./components/pages/Game.tsx";


export default function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Game/>}/>
            </Routes>
        </BrowserRouter>
    )
}