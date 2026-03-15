import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Gallery } from "./pages/Gallery";
import { Contact } from "./pages/Contact";
import { GalaxyLayout } from "./components/GalaxyLayout";

function App() {
  return (
    <Router>
      <GalaxyLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </GalaxyLayout>
    </Router> 
  );
}

export default App;