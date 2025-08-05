// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UrlShortenerForm from "./Components/UrlShortenerForm";
import StatisticsPage from "./Components/StatisticsPage";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<UrlShortenerForm />} />
      <Route path="/stats/:shortcode" element={<StatisticsPage />} />
    </Routes>
  </Router>
);

export default App;
