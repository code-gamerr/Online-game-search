import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockGet = vi.hoisted(() => vi.fn());

vi.mock('axios', () => {
  return {
    default: {
      create: vi.fn(() => ({
        get: mockGet,
      })),
    },
  };
});

import { gameAPI } from '../gameAPI';

describe('gameAPI', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGet.mockReset();
  });

  describe('searchGames', () => {
    it('searches games successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            { id: 1, name: 'Game 1' },
            { id: 2, name: 'Game 2' },
          ],
          count: 2,
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const result = await gameAPI.searchGames('test query', 1, 20);

      expect(result).toEqual(mockResponse.data);
      expect(mockGet).toHaveBeenCalledWith('/games', {
        params: {
          search: 'test query',
          page: 1,
          page_size: 20,
        },
      });
    });

    it('handles search errors', async () => {
      mockGet.mockRejectedValue(new Error('Network error'));

      await expect(gameAPI.searchGames('test')).rejects.toThrow(
        'Failed to search games'
      );
    });
  });

  describe('getPopularGames', () => {
    it('fetches popular games successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            { id: 1, name: 'Popular Game 1' },
            { id: 2, name: 'Popular Game 2' },
          ],
          count: 2,
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const result = await gameAPI.getPopularGames(1, 20);

      expect(result).toEqual(mockResponse.data);
      expect(mockGet).toHaveBeenCalledWith('/games', {
        params: {
          ordering: '-added',
          page: 1,
          page_size: 20,
        },
      });
    });

    it('handles fetch errors', async () => {
      mockGet.mockRejectedValue(new Error('Network error'));

      await expect(gameAPI.getPopularGames()).rejects.toThrow(
        'Failed to fetch popular games'
      );
    });
  });

  describe('getGameDetails', () => {
    it('fetches game details successfully', async () => {
      const mockResponse = {
        data: {
          id: 1,
          name: 'Test Game',
          description: 'A test game',
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const result = await gameAPI.getGameDetails(1);

      expect(result).toEqual(mockResponse.data);
      expect(mockGet).toHaveBeenCalledWith('/games/1');
    });

    it('handles fetch errors', async () => {
      mockGet.mockRejectedValue(new Error('Network error'));

      await expect(gameAPI.getGameDetails(1)).rejects.toThrow(
        'Failed to fetch game details'
      );
    });
  });

  describe('getGameScreenshots', () => {
    it('fetches game screenshots successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            { id: 1, image: 'screenshot1.jpg' },
            { id: 2, image: 'screenshot2.jpg' },
          ],
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const result = await gameAPI.getGameScreenshots(1);

      expect(result).toEqual(mockResponse.data);
      expect(mockGet).toHaveBeenCalledWith('/games/1/screenshots');
    });

    it('handles fetch errors', async () => {
      mockGet.mockRejectedValue(new Error('Network error'));

      await expect(gameAPI.getGameScreenshots(1)).rejects.toThrow(
        'Failed to fetch game screenshots'
      );
    });
  });

  describe('getGameTrailers', () => {
    it('fetches game trailers successfully', async () => {
      const mockResponse = {
        data: {
          results: [
            { id: 1, name: 'Trailer 1' },
            { id: 2, name: 'Trailer 2' },
          ],
        },
      };

      mockGet.mockResolvedValue(mockResponse);

      const result = await gameAPI.getGameTrailers(1);

      expect(result).toEqual(mockResponse.data);
      expect(mockGet).toHaveBeenCalledWith('/games/1/movies');
    });

    it('handles fetch errors', async () => {
      mockGet.mockRejectedValue(new Error('Network error'));

      await expect(gameAPI.getGameTrailers(1)).rejects.toThrow(
        'Failed to fetch game trailers'
      );
    });
  });
});
