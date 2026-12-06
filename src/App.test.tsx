import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

test('renders the Beaming Displays navigation', () => {
  vi.stubGlobal('matchMedia', (media: string) => ({
    matches: false, media, onchange: null,
    addListener() {}, removeListener() {},
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
  }));
  try {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Contact Us' })).toBeTruthy();
    expect(screen.getByText('Our Vision')).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});
