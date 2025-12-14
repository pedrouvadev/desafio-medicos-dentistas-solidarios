import { BrowserRouter, Route, Routes } from "react-router-dom";
import TopBar from "./components/header/Header";
import HomePage from "./pages/home/Home";
import BottomBar from "./components/footer/Footer";
import VolunteerPage from "./pages/sejaVoluntario/SejaVoluntario";

import "./globalStyle.scss";

export default function MainApp() {
  return (
    <BrowserRouter>
      <TopBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/voluntario" element={<VolunteerPage />} />
      </Routes>
      <BottomBar />
    </BrowserRouter>
  );
}