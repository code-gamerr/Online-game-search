import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../SearchBar';

describe('SearchBar', () => {
  it('renders search input', () => {
    render(<SearchBar onSearch={vi.fn()} isLoading={false} />);
    const input = screen.getByPlaceholderText('Search for games...');
    expect(input).toBeInTheDocument();
  });

  it('calls onSearch with trimmed query on form submit', async () => {
    const handleSearch = vi.fn();
    const user = userEvent.setup();
    
    render(<SearchBar onSearch={handleSearch} isLoading={false} />);
    
    const input = screen.getByPlaceholderText('Search for games...');
    await user.type(input, 'Zelda');
    
    const form = input.closest('form');
    fireEvent.submit(form);
    
    expect(handleSearch).toHaveBeenCalledWith('Zelda');
  });

  it('trims whitespace from query before search', async () => {
    const handleSearch = vi.fn();
    const user = userEvent.setup();
    
    render(<SearchBar onSearch={handleSearch} isLoading={false} />);
    
    const input = screen.getByPlaceholderText('Search for games...');
    await user.type(input, '  Mario  ');
    
    const form = input.closest('form');
    fireEvent.submit(form);
    
    expect(handleSearch).toHaveBeenCalledWith('Mario');
  });

  it('does not call onSearch with empty query', async () => {
    const handleSearch = vi.fn();
    const user = userEvent.setup();
    
    render(<SearchBar onSearch={handleSearch} isLoading={false} />);
    
    const input = screen.getByPlaceholderText('Search for games...');
    await user.type(input, '   ');
    
    const form = input.closest('form');
    fireEvent.submit(form);
    
    expect(handleSearch).not.toHaveBeenCalled();
  });

  it('disables input when loading', () => {
    render(<SearchBar onSearch={vi.fn()} isLoading={true} />);
    const input = screen.getByPlaceholderText('Search for games...');
    expect(input).toBeDisabled();
  });

  it('shows loading spinner when isLoading is true', () => {
    render(<SearchBar onSearch={vi.fn()} isLoading={true} />);
    const spinner = document.querySelector('.border-blue-500');
    expect(spinner).toBeInTheDocument();
  });

  it('updates input value as user types', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={vi.fn()} isLoading={false} />);
    
    const input = screen.getByPlaceholderText('Search for games...');
    await user.type(input, 'Test Game');
    
    expect(input).toHaveValue('Test Game');
  });

  it('shows search suggestion hint when typing', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={vi.fn()} isLoading={false} />);
    
    const input = screen.getByPlaceholderText('Search for games...');
    await user.click(input);
    await user.type(input, 'Test');
    
    expect(screen.getByText(/Press Enter to search for "Test"/)).toBeInTheDocument();
  });
});
