import React, { useState } from 'react';
import { spotifyAPI } from '../services/api';
import './Search.css';

function Search({ playTrack, toggleFavorite, isFavorite }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const transformTrackData = (apiTrack) => {
    if (!apiTrack || !apiTrack.data) {
      return getEmptyTrack();
    }
    
    const trackData = apiTrack.data;
    const artistsItems = trackData.artists?.items || [];
    const artists = Array.isArray(artistsItems) 
      ? artistsItems.map(artist => ({
          id: artist?.uri?.split(':').pop() || `artist-${Date.now()}`,
          name: artist?.profile?.name || 'Unknown Artist',
          uri: artist?.uri || null
        }))
      : [];
    
    const coverSources = trackData.albumOfTrack?.coverArt?.sources || [];
    const albumImages = Array.isArray(coverSources)
      ? coverSources.map(source => ({
          url: source?.url || '',
          width: source?.width || 300,
          height: source?.height || 300
        }))
      : [];
    
    const transformed = {
      id: trackData.id || `track-${Date.now()}`,
      name: trackData.name || 'Unknown Track',
      uri: trackData.uri || null,
      artists: artists,
      album: {
        id: trackData.albumOfTrack?.id || '',
        name: trackData.albumOfTrack?.name || 'Unknown Album',
        uri: trackData.albumOfTrack?.uri || null,
        images: albumImages
      },
      duration_ms: trackData.duration?.totalMilliseconds || 30000,
      contentRating: trackData.contentRating?.label || 'NONE',
      playability: trackData.playability?.playable || false,
      preview_url: null 
    };
    

    transformed.artist = transformed.artists[0]?.name || 'Unknown Artist';

    const mediumImage = albumImages.find(img => img.width === 300) || albumImages[0];
    transformed.image = mediumImage?.url || 'https://via.placeholder.com/300';
    

    if (transformed.uri) {
      const trackId = transformed.uri.split(':').pop();
      transformed.preview_url = `https://p.scdn.co/mp3-preview/${trackId}`;
    }
    
    transformed.hasPreview = !!transformed.preview_url;
    
    return transformed;
  };

  const getEmptyTrack = () => ({
    id: `empty-${Date.now()}`,
    name: 'Unknown Track',
    artist: 'Unknown Artist',
    artists: [],
    album: {
      name: 'Unknown Album',
      images: []
    },
    image: 'https://via.placeholder.com/200',
    preview_url: null,
    duration_ms: 30000,
    hasPreview: false,
    playability: false
  });

  const handleSearch = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const data = await spotifyAPI.searchTracks(query);
      console.log('API Response structure:', {
        hasTracks: !!data.tracks,
        hasItems: !!data.tracks?.items,
        itemsCount: data.tracks?.items?.length || 0
      });
      
      let tracks = [];
      

      if (data.tracks?.items && Array.isArray(data.tracks.items)) {
        tracks = data.tracks.items;
        console.log(`Found ${tracks.length} tracks in data.tracks.items`);
      } else {
        console.log('Unexpected data structure:', data);
      }
      
     
      const transformedTracks = tracks
        .filter(track => track && track.data) 
        .map(track => transformTrackData(track));
      
      console.log(`Transformed ${transformedTracks.length} tracks`);
      
      if (transformedTracks.length > 0) {
        console.log('First transformed track:', transformedTracks[0]);
      }
      
      setResults(transformedTracks);
      
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTrack = (transformedTrack) => {
    console.log('Attempting to play track:', transformedTrack);
    
    if (!transformedTrack || !transformedTrack.hasPreview) {
      console.warn('No preview available for track:', transformedTrack?.name);
      alert('Предпросмотр недоступен для этого трека. Нужен другой эндпоинт для получения preview_url.');
      return;
    }
    
    const playerTrack = {
      id: transformedTrack.id,
      name: transformedTrack.name,
      artist: transformedTrack.artist,
      artists: transformedTrack.artists || [],
      album: transformedTrack.album,
      image: transformedTrack.image,
      preview_url: transformedTrack.preview_url,
      duration_ms: transformedTrack.duration_ms
    };
    
    console.log('Sending to player:', playerTrack);
    playTrack(playerTrack);
  };

  const handleToggleFavorite = (track) => {
    if (!track) return;
    
    const trackToSave = {
      id: track.id,
      name: track.name,
      artist: track.artist,
      image: track.image,
      artists: track.artists || [],
      album: track.album,
      preview_url: track.preview_url,
      duration_ms: track.duration_ms
    };
    
    toggleFavorite(trackToSave);
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Найди свой трек</h1>
        <p className="search-subtitle">Ищи среди миллионов песен</p>
      </div>

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Название песни, исполнитель..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          ⌕
        </button>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Ищем треки...</p>
        </div>
      )}

      {!loading && searched && results.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>Ничего не найдено</h3>
          <p>Попробуй другой запрос</p>
          <button 
            onClick={() => console.log('Debug info:', { query, results })}
            className="debug-btn"
          >
            Отладка
          </button>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="search-results">
          <h2>Найдено треков: {results.length}</h2>
          <div className="track-grid">
            {results.map((track, index) => {
              if (!track) return null;
              
              const safeArtists = Array.isArray(track.artists) ? track.artists : [];
              const artistNames = safeArtists.map(a => a.name).join(', ');
              const isExplicit = track.contentRating === 'EXPLICIT';
              
              return (
                <div 
                  key={`${track.id}-${index}`} 
                  className={`track-card ${!track.hasPreview ? 'no-preview' : ''}`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <button
                    className={`favorite-btn ${isFavorite(track.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite(track);
                    }}
                  >
                    {isFavorite(track.id) ? '♥' : '♡'}
                  </button>

                  <div 
                    className="track-content" 
                    onClick={() => track.hasPreview && handlePlayTrack(track)}
                  >
                    <div className="track-image-container">
                      <img
                        src={track.image}
                        alt={track.name}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300';
                        }}
                      />
                      {isExplicit && <span className="explicit-badge">E</span>}
                    </div>
                    <div className="track-info">
                      <div className="track-title" title={track.name}>
                        {track.name}
                      </div>
                      <div className="track-artist" title={artistNames}>
                        {artistNames}
                      </div>
                      <div className="track-duration">
                        {Math.floor(track.duration_ms / 60000)}:
                        {String(Math.floor((track.duration_ms % 60000) / 1000)).padStart(2, '0')}
                      </div>
                      {!track.hasPreview && (
                        <div className="no-preview-label">
                          ⚠️ Нет предпросмотра
                        </div>
                      )}
                      {track.playability === false && (
                        <div className="not-playable-label">
                          Недоступен
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {track.hasPreview && track.playability && (
                    <button 
                      className="play-overlay"
                      onClick={() => handlePlayTrack(track)}
                      title="Воспроизвести предпросмотр"
                    >
                      ▶
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!searched && !loading && (
        <div className="search-suggestions">
          <h3>Попробуй искать:</h3>
          <div className="suggestions-grid">
            {['The Weeknd', 'Drake', 'Taylor Swift', 'Billie Eilish', 'Bad Bunny', 'Ed Sheeran'].map((suggestion, index) => (
              <button
                key={index}
                className="suggestion-chip"
                onClick={() => {
                  setQuery(suggestion);
                  handleSearch({ preventDefault: () => {} });
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;