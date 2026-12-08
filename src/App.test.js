import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Hello World', () => {
    render(<App />);
    expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

test('increments the counter', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByText('6')).toBeInTheDocument();
});

test('filters produce by search', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Search produce'), {
        target: { value: 'app' }
    });
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.queryByText('Banana')).not.toBeInTheDocument();
});

test('combines search and type filters', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Search produce'), {
        target: { value: 'app' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.click(screen.getByText('Vegetables'));
    expect(screen.queryByText('Apple')).not.toBeInTheDocument();
});
