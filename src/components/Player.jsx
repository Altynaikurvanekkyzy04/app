import React, { useRef, useEffect, useState } from 'react';
import './Player.css';


function Player({ track, isPlaying, setIsPlaying, isFavorite, toggleFavorite }) {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

useEffect(() => {
  setError(false);
  setCurrentTime(0);

  if (!audioRef.current || !track.preview_url) {
    setError(true);
    return;
  }

  if (isPlaying) {
    audioRef.current.play().catch(() => {
      setError(true);
      setIsPlaying(false);
    });
  } else {
    audioRef.current.pause();
  }
}, [isPlaying, track.preview_url, setIsPlaying]);


const togglePlay = () => {
  if (!track.preview_url) {
    setError(true);
    return;
  }
  setIsPlaying(prev => !prev);
};




  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressClick = (e) => {
    if (audioRef.current && duration) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      const newTime = percentage * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="player">
      <div className="player-track-info">
        <img 
          src={track.album?.images?.[0]?.url || track.image || 'https://via.placeholder.com/60'} 
          alt={track.name} 
          className="player-image"
        />
        <div className="player-details">
          <div className="player-track-name">{track.name}</div>
          <div className="player-artist-name">
            {track.artists?.map(a => a.name).join(', ') || track.artist}
          </div>
          {error && (
            <div className="player-error">
              Preview недоступен
            </div>
          )}
        </div>
        <button 
          className={`player-favorite ${isFavorite ? 'active' : ''}`}
          onClick={toggleFavorite}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="player-controls">
        <div className="player-buttons">
          <button className="control-btn" disabled>⟲</button>
          <button className="control-btn" disabled>⟨⟨</button>
          <button 
            className="control-btn play-btn" 
            onClick={togglePlay}
            disabled={error}
            title={error ? 'Preview недоступен' : ''}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <button className="control-btn" disabled>⟩⟩</button>
          <button className="control-btn" disabled>⟳</button>
        </div>
        <div className="player-progress">
          <span className="time">{formatTime(currentTime)}</span>
          <div className="progress-bar" onClick={handleProgressClick}>
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <span className="time">
            {duration ? formatTime(duration) : formatTime(track.duration_ms / 1000)}
          </span>
        </div>
      </div>

      <div className="player-volume">
        <span className="volume-icon">
          {volume === 0 ? '🔇' : volume < 50 ? '🔉' : '🔊'}
        </span>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="volume-slider"
        />
      </div>

      {track.preview_url && (
        <audio 
          ref={audioRef} 
          src={track.preview_url}
          onEnded={() => setIsPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onError={() => {
            setError(true);
            setIsPlaying(false);
          }}
        />
      )}
    </div>
  );
}

export default Player;