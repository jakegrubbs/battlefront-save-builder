import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('says that files stay in the browser', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Battlefront save builder');
  expect(screen.getByText(/never leave this browser/)).toBeVisible();
});
