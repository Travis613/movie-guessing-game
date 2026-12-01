import { HashRouter, Routes, Route } from "react-router";
import { GamePage } from "./components/pages/GamePage.tsx";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<GamePage />} />
      </Routes>
    </HashRouter>
  );
}
