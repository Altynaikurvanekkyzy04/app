import React, { useState, useCallback } from 'react';
import { spotifyAPI } from '../services/api';
import './Recommendations.css';

function Recommendations({ playTrack, toggleFavorite, isFavorite, favorites }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
const loadRecommendations = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {
    if (favorites.length === 0) {
      setError('Добавьте треки в избранное');
      return;
    }

    const randomFavorite =
      favorites[Math.floor(Math.random() * favorites.length)];

    const artistName =
      randomFavorite.artists?.[0]?.name || randomFavorite.artist;

    console.log('Searching recommendations for:', artistName);

    const data = await spotifyAPI.searchTracks(artistName);

    if (!data?.tracks?.items) {
      setError('Не удалось загрузить рекомендации');
      return;
    }

    const favoriteIds = new Set(favorites.map(f => f.id));

    const formatted = data.tracks.items
      .filter(track => {
        const trackId = track.data?.id || track.id;
        return !favoriteIds.has(trackId);
      })
      .slice(0, 20)
      .map(track => {
        const trackData = track.data || track;
        return {
          id:
            trackData.id ||
            `rec-${Date.now()}-${Math.random()}`,
          name: trackData.name || 'Unknown Track',
          artists:
            trackData.artists?.items?.map(a => ({
              name: a.profile?.name || 'Unknown'
            })) || [{ name: 'Unknown Artist' }],
          album: {
            images:
              trackData.albumOfTrack?.coverArt?.sources || []
          },
          preview_url: null,
          duration_ms:
            trackData.duration?.totalMilliseconds || 30000
        };
      });

    setRecommendations(formatted);
  } catch (err) {
    console.error('Failed to load recommendations:', err);
    setError('Не удалось загрузить рекомендации. Попробуйте позже.');
  } finally {
    setLoading(false);
  }
}, [favorites]);


  const handlePlayTrack = (track) => {
    playTrack(track);
  };

  const handleRefresh = () => {
    loadRecommendations();
  };

  if (favorites.length === 0) {
    return (
      <div className="recommendations-page">
        <div className="recommendations-header">
          <div className="header-icon">✦</div>
          <div className="header-content">
            <h1>Рекомендации</h1>
            <p>Персональные рекомендации на основе твоих вкусов</p>
          </div>
        </div>

        <div className="empty-state">
          <div className="empty-icon">🎵</div>
          <h3>Добавь треки в избранное</h3>
          <p>Чтобы получить персональные рекомендации, добавь несколько любимых треков в избранное</p>
          <a href="/search" className="btn btn-primary">
            Найти музыку
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations-page">
      <div className="recommendations-header">
        <div className="header-icon">✦</div>
        <div className="header-content">
          <h1>Рекомендации для тебя</h1>
          <p>На основе {favorites.length} {favorites.length === 1 ? 'трека' : 'треков'} из избранного</p>
        </div>
        <button 
          className={`refresh-btn ${loading ? 'spinning' : ''}`}
          onClick={handleRefresh} 
          disabled={loading}
        >
          ⟳
        </button>
      </div>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Подбираем треки специально для тебя...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error-state">
          <div className="error-icon">⚠</div>
          <h3>{error}</h3>
          <button className="btn btn-primary" onClick={handleRefresh}>
            Попробовать снова
          </button>
        </div>
      )}

      {!loading && !error && recommendations.length > 0 && (
        <div className="recommendations-content">
          <div className="recommendations-intro">
            <h2>Тебе может понравиться</h2>
            <p>Мы подобрали {recommendations.length} треков специально для тебя</p>
          </div>

          <div className="track-grid">
            {recommendations.map((track, index) => (
              <div 
                key={`${track.id}-${index}`}
                className="track-card"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  className={`favorite-btn ${isFavorite(track.id) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(track);
                  }}
                >
                  {isFavorite(track.id) ? '♥' : '♡'}
                </button>

                <div onClick={() => handlePlayTrack(track)}>
                  <img
                    src={track.album?.images?.[0]?.url || 'https://via.placeholder.com/200'}
                    alt={track.name}
                  />
                  <div className="track-title">{track.name}</div>
                  <div className="track-artist">
                    {track.artists?.map(a => a.name).join(', ')}
                  </div>
                </div>

                <button 
                  className="play-overlay"
                  onClick={() => handlePlayTrack(track)}
                >
                  ▶
                </button>
              </div>
            ))}
          </div>

          <div className="recommendations-footer">
            <button className="btn btn-outline" onClick={handleRefresh}>
              🔄 Обновить рекомендации
            </button>
          </div>
        </div>
      )}

      {!loading && !error && recommendations.length === 0 && favorites.length > 0 && (
        <div className="empty-state">
          <div className="empty-icon">🎵</div>
          <h3>Не удалось найти рекомендации</h3>
          <p>Попробуйте добавить больше треков в избранное</p>
          <button className="btn btn-primary" onClick={handleRefresh}>
            Попробовать снова
          </button>
        </div>
      )}
    </div>
  );
}

export default Recommendations;