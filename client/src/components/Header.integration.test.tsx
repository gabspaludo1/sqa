import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from './Header';
import { AuthContext } from '../contexts/AuthContext';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe('Integração: Navegação pelo Header', () => {
  test('deve redirecionar para a rota "/" quando clicar no título', () => {
    render(
      <AuthContext.Provider value={{ isAuthenticated: false, user: null, login: async () => {}, logout: () => {} } as any}>
        <Header />
      </AuthContext.Provider>
    );

    const titulo = screen.getByText('SQA Social Media');
    fireEvent.click(titulo);

    expect(mockPush).toHaveBeenCalledWith('/');
  });
});