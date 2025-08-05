import "./App.css";
import { Route, Routes } from "react-router-dom";
import Main from "./pages/Main/Main";
import Events from "./pages/Events/Events";
import About from "./pages/About/About";
import MemberShip from "./pages/MemberShip/MemberShip";
import Navbar from "./layers/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/Events" element={<Events />} />
        <Route path="/About" element={<About />} />
        <Route path="/MemberShip" element={<MemberShip />} />
      </Routes>
    </>
  );
}

export default App;
