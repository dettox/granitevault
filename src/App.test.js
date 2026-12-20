// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders granitevault title', () => {
    render(<App />);
    const titleElement = screen.getByText(/granitevault/i);
    expect(titleElement).toBeInTheDocument();
});
