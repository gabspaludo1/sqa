import { isEmailValid } from '../utils/email';

describe('Utils: isEmailValid', () => {
  test('retorna true para um email válido', () => {
    expect(isEmailValid('teste@fag.edu.br')).toBe(true);
  });
});