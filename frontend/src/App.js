import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import CollectionsPage from "./pages/CollectionsPage";
import MoodboardPage from "./pages/MoodboardPage";
import { MoodboardProvider } from "./context/MoodboardContext";
import CollectionSlugRouter from "./pages/CollectionSlugRouter";
import Contact from "./pages/Contact";
import { Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import PageTransition from "./components/PageTransition";


export function AppContent() {
  return (
    <HelmetProvider>
      <MoodboardProvider>
        <ScrollToTop />
        <PageTransition>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Páginas principais */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/moodboard" element={<MoodboardPage />} />
            <Route path="/collections/:slug" element={<CollectionSlugRouter />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </MoodboardProvider>
    </HelmetProvider>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
