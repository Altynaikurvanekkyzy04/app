import axios from 'axios';

const API_KEY = 'b628d35452msh77090e225e8245ap12eeb5jsne5a71a4a3fab';
const API_HOST = 'spotify23.p.rapidapi.com';

const api = axios.create({
  baseURL: 'https://spotify23.p.rapidapi.com',
  headers: {
    'x-rapidapi-host': API_HOST,
    'x-rapidapi-key': API_KEY
  }
});

const spotifyAPI = {
  searchTracks: async (query) => {
    try {
      const response = await api.get('/search/', {
        params: {
          q: query,
          type: 'tracks',
          offset: 0,
          limit: 20,
          numberOfTopResults: 5
        }
      });
      return response.data;
    } catch (error) {
      console.error('Search error:', error);
      throw error;
    }
  },



  getTrackLyrics: async (trackId) => {
    try {
      const response = await api.get('/track_lyrics/', {
        params: { id: trackId }
      });
      return response.data;
    } catch (error) {
      console.error('Lyrics error:', error);
      throw error;
    }
  },

 
  getTrackDetails: async (trackId) => {
    try {
      const response = await api.get('/tracks/', {
        params: { ids: trackId }
      });
      return response.data;
    } catch (error) {
      console.error('Track details error:', error);
      throw error;
    }
  },


  getRecommendations: async (seedTracks) => {
    try {
      const response = await api.get('/recommendations/', {
        params: {
          limit: 20,
          seed_tracks: seedTracks
        }
      });
      return response.data;
    } catch (error) {
      console.error('Recommendations error:', error);
      throw error;
    }
  },


  getAlbum: async (albumId) => {
    try {
      const response = await api.get('/albums/', {
        params: { ids: albumId }
      });
      return response.data;
    } catch (error) {
      console.error('Album error:', error);
      throw error;
    }
  },


  getPlaylist: async (playlistId) => {
    try {
      const response = await api.get('/playlist_tracks/', {
        params: { id: playlistId }
      });
      return response.data;
    } catch (error) {
      console.error('Playlist error:', error);
      throw error;
    }
  }
};

export { spotifyAPI };
export default spotifyAPI;