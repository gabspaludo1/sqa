import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Header from './Header';
import { AuthContext } from '../contexts/AuthContext';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('Componente: Header', () => {
  test('deve mostrar os botões de entrar e criar conta quando o usuário estiver deslogado', () => {
    render(
      <AuthContext.Provider value={{ isAuthenticated: false, user: null, login: async () => {}, logout: () => {} } as any}>
        <Header />
      </AuthContext.Provider>
    );

    expect(screen.getByText('Entrar')).toBeInTheDocument();
    expect(screen.getByText('Criar Conta')).toBeInTheDocument();
  });
});