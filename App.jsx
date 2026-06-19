
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Destinations from "./Destinations";
import Booking from "./Booking";
import Packages from "./Packages";
import Domestic from "./Domestic";
import International from "./International";
import Adventure from "./Adventure";
import Profile from "./Profile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/profile" element={<Profile />} />

        {/* Nested Routing */}
        <Route path="/packages" element={<Packages />}>
          <Route path="domestic" element={<Domestic />} />
          <Route path="international" element={<International />} />
          <Route path="adventure" element={<Adventure />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
