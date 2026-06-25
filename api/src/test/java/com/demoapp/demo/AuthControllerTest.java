package com.demoapp.demo;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@SpringBootTest
@AutoConfigureMockMvc
public class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("Deve autenticar usuário com credenciais válidas")
    void autenticaUsuarioComSucesso() throws Exception {
        String signupJson = "{\"email\":\"emailvalido@gmail.com\",\"password\":\"Abcd@123\"}";
        mockMvc.perform(post("/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(signupJson))
                .andExpect(status().isOk());

        String loginJson = "{\"email\":\"emailvalido@gmail.com\",\"password\":\"Abcd@123\"}";
        mockMvc.perform(post("/auth/signin")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("Deve retornar erro ao tentar cadastrar e-mail já existente")
    void deveRetornarErroEmailDuplicado() throws Exception {
        String primeiroCadastro = "{\"email\":\"ja_existe@email.com\",\"password\":\"Senha@123\"}";

        mockMvc.perform(post("/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(primeiroCadastro))
                .andExpect(status().isOk());

        mockMvc.perform(post("/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(primeiroCadastro))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("E-mail já está em uso"));
    }

    @Test
    @DisplayName("BUG: Deve rejeitar cadastro se a senha for fraca")
    void deveRejeitarSenhaFraca() throws Exception {
        String signupInvalidoJson = "{\"email\":\"novo_teste@email.com\",\"password\":\"123\"}";

        mockMvc.perform(post("/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(signupInvalidoJson))
                .andExpect(status().isUnprocessableEntity())
                .andExpect(status().isBadRequest());
    }
}