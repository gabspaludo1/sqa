import { test, expect } from '@playwright/test';

const API_URL = 'http://localhost:8080';

const emailUnico = `user_${Date.now()}@gmail.com`;

test.describe.serial('Testes de API - Autenticação', () => {

    test('1. Deve cadastrar usuário com sucesso', async ({ request }) => {
        const response = await request.post(`${API_URL}/auth/signup`, {
            data: {
                email: emailUnico,
                password: 'Password@123'
            }
        });
    expect(response.status()).toBe(200);
    });

    test('2. Deve autenticar usuário com credenciais válidas', async ({ request }) => {
        const response = await request.post(`${API_URL}/auth/signin`, {
        data: {
            email: emailUnico,
            password: 'Password@123'
        }
        });
        expect(response.status()).toBe(200);
    });

    test('3. Deve retornar erro ao tentar cadastrar e-mail já existente', async ({ request }) => {
        const errorResponse = await request.post(`${API_URL}/auth/signup`, {
        data: {
            email: emailUnico,
            password: 'Password@123' }
        });

        expect(errorResponse.status()).toBe(409);
        const responseBody = await errorResponse.json();
        expect(responseBody.message).toBe('E-mail já está em uso');
    });

    test('4. BUG: Deve rejeitar cadastro se a senha for fraca', async ({ request }) => {
        const response = await request.post(`${API_URL}/auth/signup`, {
        data: {
            email: `senhafraca_${Date.now()}@email.com`,
            password: '123'
        }
        });
        expect(response.status()).toBeGreaterThanOrEqual(400);
    });

});