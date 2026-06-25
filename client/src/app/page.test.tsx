import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from './page';
import { AuthContext } from '../contexts/AuthContext';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

jest.mock('../service/posts/posts', () => ({
  __esModule: true,
  postsService: {
    getPosts: () => Promise.resolve({
      posts: [{ id: 1, title: 'post de teste Q.A', body: 'conteúdo do post', liked: false }]
    }),
    toggleLikePost: () => Promise.resolve(),
  }
}));

jest.mock('@/service/posts/posts', () => ({
  __esModule: true,
  postsService: {
    getPosts: () => Promise.resolve({
      posts: [{ id: 1, title: 'post de teste Q.A', body: 'conteúdo do post', liked: false }]
    }),
    toggleLikePost: () => Promise.resolve(),
  }
}), { virtual: true });

jest.mock('../service/api', () => ({
  __esModule: true,
  default: {
    get: () => Promise.resolve({ data: { posts: [] } }),
    post: () => Promise.resolve({ data: {} }),
  }
}), { virtual: true });

delete (window as any).alert;
window.alert = jest.fn();

describe('Integração: Feed de Posts (Home)', () => {
  test('deve exibir um alert ao tentar dar like sem estar autenticado', async () => {
    render(
      <AuthContext.Provider value={{ isAuthenticated: false, user: null, isLoading: false } as any}>
        <Home />
      </AuthContext.Provider>
    );

    const botoesCurtir = await screen.findAllByRole('button', { name: /curtir/i });
    fireEvent.click(botoesCurtir[0]);

    expect(window.alert).toHaveBeenCalledWith('Você precisa estar autenticado para curtir posts!');
  });
});