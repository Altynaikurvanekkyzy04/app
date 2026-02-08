import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Player from './components/Player';
import Home from './pages/Home';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import Recommendations from './pages/Recommendations';
import './App.css';

function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const toggleFavorite = (track) => {
    const isFavorite = favorites.some(fav => fav.id === track.id);
    let newFavorites;
    
    if (isFavorite) {
      newFavorites = favorites.filter(fav => fav.id !== track.id);
    } else {
      newFavorites = [...favorites, track];
    }
    
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const isFavorite = (trackId) => {
    return favorites.some(fav => fav.id === trackId);
  };

  return (
    <Router>
      <div className="app">
        <Navigation />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home playTrack={playTrack} />} />
            <Route 
              path="/search" 
              element={
                <Search 
                  playTrack={playTrack} 
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              } 
            />
            <Route 
              path="/favorites" 
              element={
                <Favorites 
                  favorites={favorites} 
                  playTrack={playTrack}
                  toggleFavorite={toggleFavorite}
                />
              } 
            />
            <Route 
              path="/recommendations" 
              element={
                <Recommendations 
                  playTrack={playTrack}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                  favorites={favorites}
                />
              } 
            />
          </Routes>
        </div>
        {currentTrack && (
          <Player 
            track={currentTrack}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            isFavorite={isFavorite(currentTrack.id)}
            toggleFavorite={() => toggleFavorite(currentTrack)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;