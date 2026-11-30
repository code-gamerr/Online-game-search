import axios from 'axios';

const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
const BASE_URL = 'https://api.rawg.io/api';

// Check if API key is configured
if (!API_KEY) {
  console.error('RAWG API key is missing. Please set VITE_RAWG_API_KEY in your .env file.');
}

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY,
  },
});

const checkApiKey = () => {
  if (!API_KEY) {
    throw new Error('RAWG API key is not configured. Please add VITE_RAWG_API_KEY to your .env file. Visit https://rawg.io/apidocs to get a free API key.');
  }
};

export const gameAPI = {
  // Search games by name
  searchGames: async (query, page = 1, pageSize = 20) => {
    checkApiKey();
    try {
      const response = await api.get('/games', {
        params: {
          search: query,
          page,
          page_size: pageSize,
        },
      });
      return response.data;
    } catch {
      throw new Error('Failed to search games');
    }
  },

  // Get popular/trending games
  getPopularGames: async (page = 1, pageSize = 20) => {
    checkApiKey();
    try {
      const response = await api.get('/games', {
        params: {
          ordering: '-added',
          page,
          page_size: pageSize,
        },
      });
      return response.data;
    } catch {
      throw new Error('Failed to fetch popular games');
    }
  },

  // Get game details by ID
  getGameDetails: async (id) => {
    checkApiKey();
    try {
      const response = await api.get(`/games/${id}`);
      return response.data;
    } catch {
      throw new Error('Failed to fetch game details');
    }
  },

  // Get game screenshots
  getGameScreenshots: async (id) => {
    checkApiKey();
    try {
      const response = await api.get(`/games/${id}/screenshots`);
      return response.data;
    } catch {
      throw new Error('Failed to fetch game screenshots');
    }
  },

  // Get game trailers
  getGameTrailers: async (id) => {
    checkApiKey();
    try {
      const response = await api.get(`/games/${id}/movies`);
      return response.data;
    } catch {
      throw new Error('Failed to fetch game trailers');
    }
  },
};

export default gameAPI;
