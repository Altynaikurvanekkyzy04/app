import React from 'react';
import './Home.css';

function Home({ playTrack }) {
  const featuredPlaylists = [
    {
      id: 1,
      name: 'Хиты 2024',
      description: 'Топ треки этого года',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      name: 'Чиллаут',
      description: 'Расслабляющая музыка',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      name: 'Тренировка',
      description: 'Энергия для спорта',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 4,
      name: 'Фокус',
      description: 'Музыка для концентрации',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const quickActions = [
    { icon: '⌕', text: 'Найти музыку', link: '/search' },
    { icon: '♥', text: 'Избранное', link: '/favorites' },
    { icon: '✦', text: 'Рекомендации', link: '/recommendations' }
  ];

  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Добро пожаловать в VIBEFY</h1>
        <p className="hero-subtitle">
          Открывай новую музыку каждый день
        </p>
        
        <div className="quick-actions">
          {quickActions.map((action, index) => (
            <a 
              key={index} 
              href={action.link} 
              className="quick-action-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="action-icon">{action.icon}</span>
              <span className="action-text">{action.text}</span>
            </a>
          ))}
        </div>
      </div>

      <section className="playlists-section">
        <h2>Популярные плейлисты</h2>
        <div className="playlists-grid">
          {featuredPlaylists.map((playlist, index) => (
            <div 
              key={playlist.id} 
              className="playlist-card"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                background: playlist.gradient
              }}
            >
              <div className="playlist-image-wrapper">
                <img 
                  src={playlist.image} 
                  alt={playlist.name}
                  className="playlist-image"
                />
              </div>
              <div className="playlist-info">
                <h3 className="playlist-name">{playlist.name}</h3>
                <p className="playlist-description">{playlist.description}</p>
              </div>
              <button className="playlist-play-btn">
                ▶
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="features-section">
        <h2>Возможности</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⌕</div>
            <h3>Умный поиск</h3>
            <p>Находи любимые треки за секунды</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">♥</div>
            <h3>Избранное</h3>
            <p>Сохраняй любимые песни</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✦</div>
            <h3>Рекомендации</h3>
            <p>Открывай новую музыку на основе вкусов</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎵</div>
            <h3>Высокое качество</h3>
            <p>Наслаждайся чистым звуком</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;