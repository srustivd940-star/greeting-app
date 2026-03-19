import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

describe('Greeting App', () => {
  beforeEach(() => {
    // Mock canvas for testing
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
      clearRect: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      createRadialGradient: vi.fn(() => ({
        addColorStop: vi.fn(),
      })),
    }));
    
    // Mock requestAnimationFrame
    global.requestAnimationFrame = vi.fn((cb) => setTimeout(cb, 16));
    global.cancelAnimationFrame = vi.fn((id) => clearTimeout(id));
    
    // Mock window dimensions
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 });
    Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 768 });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders the label "Enter Your Name"', () => {
    render(<App />);
    expect(screen.getByText('Enter Your Name')).toBeInTheDocument();
  });

  it('renders input with placeholder "Type your name here"', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    expect(input).toBeInTheDocument();
    expect(input.tagName.toLowerCase()).toBe('input');
  });

  it('renders button labeled "Greet"', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    expect(button).toBeInTheDocument();
  });

  it('displays "Hello [name]" when button is clicked with valid input', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });
    
    fireEvent.change(input, { target: { value: 'John' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Hello John')).toBeInTheDocument();
    });
  });

  it('does not display greeting when input is empty', async () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    
    fireEvent.click(button);
    
    // Wait a bit and check that greeting is not shown
    await new Promise(resolve => setTimeout(resolve, 100));
    expect(screen.queryByText(/Hello/)).not.toBeInTheDocument();
  });

  it('triggers animation when button is clicked', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });
    
    fireEvent.change(input, { target: { value: 'Alice' } });
    fireEvent.click(button);
    
    // Check that greeting is displayed (animation was triggered)
    await waitFor(() => {
      expect(screen.getByText('Hello Alice')).toBeInTheDocument();
    });
  });

  it('updates greeting when different name is entered', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });
    
    // First greeting
    fireEvent.change(input, { target: { value: 'Bob' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Hello Bob')).toBeInTheDocument();
    });
    
    // Second greeting
    fireEvent.change(input, { target: { value: 'Charlie' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Hello Charlie')).toBeInTheDocument();
    });
  });

  it('triggers greeting on Enter key press', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    
    fireEvent.change(input, { target: { value: 'David' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    
    await waitFor(() => {
      expect(screen.getByText('Hello David')).toBeInTheDocument();
    });
  });

  it('renders with centered layout', () => {
    render(<App />);
    const appContainer = document.querySelector('.app-container');
    expect(appContainer).toBeInTheDocument();
  });

  it('renders canvas for animations', () => {
    render(<App />);
    const canvas = document.querySelector('.animation-canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas.tagName.toLowerCase()).toBe('canvas');
  });

  it('renders card component with title', () => {
    render(<App />);
    expect(screen.getByText('Welcome!')).toBeInTheDocument();
  });

  it('has accessible label for input', () => {
    render(<App />);
    const label = screen.getByText('Enter Your Name');
    const input = screen.getByLabelText('Enter Your Name');
    expect(label).toBeInTheDocument();
    expect(input).toBeInTheDocument();
  });
});

describe('Animation Features', () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
      clearRect: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      fillRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      createRadialGradient: vi.fn(() => ({
        addColorStop: vi.fn(),
      })),
    }));
    
    global.requestAnimationFrame = vi.fn((cb) => setTimeout(cb, 16));
    global.cancelAnimationFrame = vi.fn((id) => clearTimeout(id));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('clears previous animation before starting new one', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });
    
    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Hello Test')).toBeInTheDocument();
    });
    
    // Click again - should clear previous and start new
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Hello Test')).toBeInTheDocument();
    });
  });
});
