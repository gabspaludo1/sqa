import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import PostCard from './PostCard';

const mockPost = { id: 1, title: 'post de teste Q.A', body: 'conteúdo do post', liked: false };

describe('Componente: PostCard', () => {
  test('deve renderizar o título e o body do post', () => {
    render(
      <PostCard
        post={mockPost}
        isAuthenticated={false}
        onLike={async (postId) => {}}
      />
    );

    expect(screen.getByText('post de teste Q.A')).toBeInTheDocument();
    expect(screen.getByText('conteúdo do post')).toBeInTheDocument();
  });
});