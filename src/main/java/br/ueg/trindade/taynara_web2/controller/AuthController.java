package br.ueg.trindade.taynara_web2.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.taynara_web2.service.AuthService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            return ResponseEntity.ok(authService.login(request.username(), request.senha()));
        } catch (RuntimeException e) {
            return ResponseEntity.status(401).body(Map.of("erro", "Usuário ou senha inválidos"));
        }
    }

    @PostMapping("/registrar")
    public LoginResposta registrar(@RequestBody RegistroRequest request) {
        return authService.registrar(request.nome(), request.username(), request.email(), request.senha());
    }

    public record RegistroRequest(String nome, String username, String email, String senha) {}

    public record LoginRequest(String username, String senha) {}

    public record LoginResposta(String token, String nome, List<String> permissoes) {}
}
