import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Redirect from "./pages/Redirect";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-btn">Home</Link>
        <Link to="/about" className="nav-btn">About us</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/:code" element={<Redirect />} />
      </Routes>
    </>
  );
}
