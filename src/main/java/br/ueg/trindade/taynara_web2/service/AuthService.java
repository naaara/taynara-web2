package br.ueg.trindade.taynara_web2.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.taynara_web2.controller.AuthController.LoginResposta;
import br.ueg.trindade.taynara_web2.model.Permissao;
import br.ueg.trindade.taynara_web2.model.Usuario;
import br.ueg.trindade.taynara_web2.repository.PermissaoRepository;
import br.ueg.trindade.taynara_web2.repository.UsuarioRepository;
import br.ueg.trindade.taynara_web2.security.JwtUtil;

@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PermissaoRepository permissaoRepository;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public LoginResposta login(String username, String senha) {
        Usuario usuario = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Credenciais inválidas"));

        if (!passwordEncoder.matches(senha, usuario.getSenha())) {
            throw new RuntimeException("Credenciais inválidas");
        }

        List<String> permissoes = usuario.getPermissoes().stream()
                .map(Permissao::getNome).toList();

        return new LoginResposta(jwtUtil.gerarToken(usuario), usuario.getNome(), permissoes);
    }

    public LoginResposta registrar(String nome, String username, String email, String senha) {
        Permissao ouvinte = permissaoRepository.findByNomeIgnoreCase("OUVINTE")
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.INTERNAL_SERVER_ERROR, "Papel OUVINTE não encontrado"));

        Usuario dados = new Usuario();
        dados.setNome(nome);
        dados.setUsername(username);
        dados.setEmail(email);
        dados.setSenha(senha);

        Usuario criado = usuarioService.criar(dados);
        usuarioService.atribuirPermissoes(criado.getId(), new ArrayList<>(List.of(ouvinte.getId())));
        return login(criado.getUsername(), senha);
    }
}
