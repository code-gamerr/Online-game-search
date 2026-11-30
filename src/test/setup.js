import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

// Set a test API key for all tests
vi.stubEnv('VITE_RAWG_API_KEY', 'test-api-key-12345');

afterEach(() => {
  cleanup();
});
