import { test, expect } from '@playwright/test';

const CLIENT_URL = 'http://localhost:3000';

const emailUnicoE2E = `e2e_${Date.now()}@gmail.com`;

test.describe.serial('Testes E2E - Fluxos do Usuário', () => {

    test('1. Fluxo de tentar curtir sem autenticação', async ({ page }) => {

        page.on('dialog', async dialog => {
            expect(dialog.message()).toBe('Você precisa estar autenticado para curtir posts!');
            await dialog.accept();
        });

        await page.goto(CLIENT_URL);

        await expect(page.getByText('Carregando posts...')).toBeHidden();

        const primeiroPost = page.getByRole('listitem').first();
        await expect(primeiroPost).toBeVisible();

        const botaoCurtir = primeiroPost.locator('button');
        await botaoCurtir.click();
    });

    test('2. Fluxo de Cadastro', async ({ page }) => {
        await page.goto(CLIENT_URL);
        await page.getByRole('button', { name: 'Criar Conta' }).click();

        await page.getByPlaceholder('Email').fill(emailUnicoE2E);
        await page.getByPlaceholder('••••••••').first().fill('SenhaForte@123');
        await page.getByPlaceholder('••••••••').nth(1).fill('SenhaForte@123');
        await page.locator('button[type="submit"]').click();

        await expect(page).toHaveURL(/.*signin|.*$/);
    });

    test('3. Fluxo de Login e Curtida com sucesso', async ({ page }) => {
        await page.goto(CLIENT_URL);
        await page.getByRole('button', { name: 'Entrar' }).click();

        await page.getByPlaceholder('seu@email.com').fill(emailUnicoE2E);
        await page.locator('input[type="password"]').first().fill('SenhaForte@123');
        await page.locator('button[type="submit"]').click();

        await expect(page.getByRole('button', { name: 'Sair' })).toBeVisible();

        await expect(page.getByText('Carregando posts...')).toBeHidden();

        const primeiroPost = page.getByRole('listitem').first();
        await expect(primeiroPost).toBeVisible();

        const botaoCurtir = primeiroPost.locator('button');
        await botaoCurtir.click();

        await expect(botaoCurtir).toHaveText(/Curtido/);
    });

});