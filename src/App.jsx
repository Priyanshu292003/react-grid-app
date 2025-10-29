import React, { useState, useEffect, useRef } from "react";
import "./app.css";

function App() {
  const [images, setImages] = useState([]);
  const [gridSize, setGridSize] = useState(3);
  const [loading, setLoading] = useState(false);
  const [fade, setFade] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const pageRef = useRef(1); // 👈 Keeps track of pages (for infinite loading)

  // Generate random images
  const generateImages = (count = 9) => {
    const newImages = [];
    for (let i = 0; i < count; i++) {
      newImages.push(`https://picsum.photos/200?random=${Math.floor(Math.random() * 10000)}`);
    }
    return newImages;
  };

  // Load initial images
  const loadInitialImages = () => {
    setLoading(true);
    setFade(false);
    setTimeout(() => {
      const initial = generateImages(gridSize * gridSize);
      setImages(initial);
      setLoading(false);
      setFade(true);
      pageRef.current = 1;
    }, 1000);
  };

  // Load more images when scrolling down
  const loadMoreImages = () => {
    setLoading(true);
    setFade(false);
    setTimeout(() => {
      const extra = generateImages(gridSize);
      setImages((prev) => [...prev, ...extra]);
      setLoading(false);
      setFade(true);
      pageRef.current += 1;
    }, 1000);
  };

  // Detect scroll position
  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 50 &&
      !loading
    ) {
      loadMoreImages();
    }
  };

  useEffect(() => {
    loadInitialImages();
  }, [gridSize]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <div className="top-bar">
        <h1>Infinite Image Grid ✨</h1>
        <button className="mode-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="controls">
        <button className="refresh-btn" onClick={loadInitialImages}>
          🔄 Refresh Grid
        </button>

        <select
          className="dropdown"
          value={gridSize}
          onChange={(e) => setGridSize(parseInt(e.target.value))}
        >
          <option value={3}>3 × 3 Grid</option>
          <option value={4}>4 × 4 Grid</option>
          <option value={5}>5 × 5 Grid</option>
        </select>
      </div>

      <div
        className={`grid ${fade ? "fade-in" : ""}`}
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 200px)`,
        }}
      >
        {images.map((img, index) => (
          <div className="box" key={index}>
            <img src={img} alt={`Random ${index}`} />
          </div>
        ))}
      </div>

      {loading && <div className="loading">Loading more images...</div>}
    </div>
  );
}

export default App;
