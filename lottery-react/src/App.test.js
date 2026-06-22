import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByRole('heading', { name: 'Lottery Contract', level: 2 });
  expect(linkElement).toBeInTheDocument();
});
