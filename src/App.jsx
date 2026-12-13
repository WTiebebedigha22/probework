import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/common/Navbar/navbar";
import Footer from "./components/common/Footer/Footer";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Safety from "./pages/Safety/Safety";
import Services from "./pages/Services/Services";
import Contact from "./pages/Contact/Contact";
import RouteSeo from "./seo/RouteSeo";

function App() {
  return (
    <BrowserRouter>
      <RouteSeo />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page-not-found"><h1>Page not found</h1><p>The page you are looking for may have moved.</p><a href="/">Return home</a></main>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
