import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import GameCard from '../GameCard';

const mockGame = {
  id: 1,
  name: 'Test Game',
  background_image: 'https://example.com/image.jpg',
  rating: 4.5,
  released: '2023-01-15',
  platforms: [
    { platform: { name: 'PC' } },
    { platform: { name: 'PlayStation 5' } },
    { platform: { name: 'Xbox Series X' } },
  ],
};

const renderGameCard = (game = mockGame) => {
  return render(
    <BrowserRouter>
      <GameCard game={game} />
    </BrowserRouter>
  );
};

describe('GameCard', () => {
  it('renders game name', () => {
    renderGameCard();
    expect(screen.getByText('Test Game')).toBeInTheDocument();
  });

  it('renders game rating', () => {
    renderGameCard();
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('renders release year', () => {
    renderGameCard();
    expect(screen.getByText('2023')).toBeInTheDocument();
  });

  it('renders platform names', () => {
    renderGameCard();
    expect(screen.getByText('PC, PlayStation 5, Xbox Series X')).toBeInTheDocument();
  });

  it('renders image with correct alt text', () => {
    renderGameCard();
    const image = screen.getByAltText('Test Game');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://example.com/image.jpg');
  });

  it('renders link to game details page', () => {
    renderGameCard();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/game/1');
  });

  it('handles missing rating gracefully', () => {
    const gameWithoutRating = { ...mockGame, rating: null };
    renderGameCard(gameWithoutRating);
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('handles missing platforms gracefully', () => {
    const gameWithoutPlatforms = { ...mockGame, platforms: [] };
    renderGameCard(gameWithoutPlatforms);
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('displays TBA for missing release date', () => {
    const gameWithoutDate = { ...mockGame, released: null };
    renderGameCard(gameWithoutDate);
    expect(screen.getByText('TBA')).toBeInTheDocument();
  });

  it('limits platforms display to first 3', () => {
    const gameWithManyPlatforms = {
      ...mockGame,
      platforms: [
        { platform: { name: 'PC' } },
        { platform: { name: 'PS5' } },
        { platform: { name: 'Xbox' } },
        { platform: { name: 'Switch' } },
        { platform: { name: 'Mobile' } },
      ],
    };
    renderGameCard(gameWithManyPlatforms);
    expect(screen.getByText('PC, PS5, Xbox')).toBeInTheDocument();
  });
});
