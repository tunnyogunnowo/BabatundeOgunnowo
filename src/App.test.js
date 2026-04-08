import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Babatunde Ogunnowo heading', () => {
  render(<App />);
  expect(screen.getByText('Babatunde Ogunnowo')).toBeInTheDocument();
});
