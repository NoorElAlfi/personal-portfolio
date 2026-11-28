import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import ScrollManager from "./components/ScrollManager";
import { postRoutes } from "./data/posts";

function getInitialDarkMode() {
  const stored = localStorage.getItem("theme");
  if (stored) return stored === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function App() {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="relative isolate flex min-h-screen flex-col bg-canvas text-ink">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <div className="site-backdrop" aria-hidden="true" />

        <header className="site-header sticky top-0 z-40">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        </header>

        <main id="main-content" tabIndex={-1} className="site-main mx-auto w-full max-w-[80rem] flex-1 px-5 sm:px-8 lg:px-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            {Object.entries(postRoutes).map(([slug, Post]) => (
              <Route key={slug} path={`/blog/${slug}`} element={<Post />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
