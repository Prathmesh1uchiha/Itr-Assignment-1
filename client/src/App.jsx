import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Scan from "./pages/Scan";
import History from "./pages/History";
import About from "./pages/About";
import Assistant from "./pages/Assistant";
import Learn from "./pages/Learn";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/history" element={<History />} />
        <Route path="/about" element={<About />} />
        <Route
    path="/assistant"
    element={<Assistant />}
/>
<Route
  path="/learn"
  element={<Learn />}
/>
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;