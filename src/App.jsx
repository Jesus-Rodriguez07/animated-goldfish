
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import RoutesPage from "./pages/RoutesPage.jsx";
import NavBottom from "./components/user/BottomNav.jsx";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/rutas" element={<RoutesPage />} />
      </Routes>

      <NavBottom />

    </BrowserRouter>
  );
}

export default App;
