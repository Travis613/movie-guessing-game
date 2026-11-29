import {BrowserRouter, Routes, Route} from "react-router";
import {GamePage} from "./components/pages/GamePage.tsx";


export default function App(){
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<GamePage/>}/>
            </Routes>
        </BrowserRouter>
    )
}