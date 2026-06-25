import { isPasswordValid } from './password';

describe('Utils: isPasswordValid', () => {
  test('BUG: Deve aceitar o ponto (.) como caractere especial válido', () => {
    const senhaComPonto = 'Senha123.';

    expect(isPasswordValid(senhaComPonto)).toBe(true);
  });
});