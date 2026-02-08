import React from 'react';
import './Favorites.css';

function Favorites({ favorites, playTrack, toggleFavorite }) {
  const handlePlayTrack = (track) => {
    playTrack(track);
  };

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <div className="header-icon">♥</div>
        <div className="header-content">
          <h1>Избранное</h1>
          <p className="favorites-count">
            {favorites.length} {favorites.length === 1 ? 'трек' : 'треков'}
          </p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">♡</div>
          <h3>Твоё избранное пусто</h3>
          <p>Добавляй любимые треки, чтобы слушать их позже</p>
          <a href="/search" className="btn btn-primary">
            Найти музыку
          </a>
        </div>
      ) : (
        <div className="favorites-content">
          <div className="favorites-controls">
            <button className="btn btn-primary play-all-btn">
              ▶ Воспроизвести всё
            </button>
            <button className="btn btn-outline shuffle-btn">
              🔀 Перемешать
            </button>
          </div>

          <div className="favorites-list">
            {favorites.map((track, index) => (
              <div 
                key={track.id} 
                className="favorite-item"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="item-number">{index + 1}</div>
                
                <img
                  src={track.image || track.album?.images?.[0]?.url || 'https://via.placeholder.com/60'}
                  alt={track.name}
                  className="item-image"
                  onClick={() => handlePlayTrack(track)}
                />

                <div className="item-info" onClick={() => handlePlayTrack(track)}>
                  <div className="item-name">{track.name}</div>
                  <div className="item-artist">
                    {track.artists?.map(a => a.name).join(', ') || track.artist}
                  </div>
                </div>

                <div className="item-duration">
                  {track.duration_ms 
                    ? `${Math.floor(track.duration_ms / 60000)}:${String(Math.floor((track.duration_ms % 60000) / 1000)).padStart(2, '0')}`
                    : '0:30'
                  }
                </div>

                <button
                  className="item-favorite active"
                  onClick={() => toggleFavorite(track)}
                  title="Удалить из избранного"
                >
                  ♥
                </button>

                <button
                  className="item-play"
                  onClick={() => handlePlayTrack(track)}
                >
                  ▶
                </button>
              </div>
            ))}
          </div>

          <div className="favorites-stats">
            <div className="stat-card">
              <div className="stat-value">{favorites.length}</div>
              <div className="stat-label">Всего треков</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {Math.floor(favorites.reduce((acc, track) => acc + (track.duration_ms || 30000), 0) / 60000)}
              </div>
              <div className="stat-label">Минут музыки</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {new Set(favorites.map(t => t.artists?.[0]?.name || t.artist)).size}
              </div>
              <div className="stat-label">Исполнителей</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Favorites;