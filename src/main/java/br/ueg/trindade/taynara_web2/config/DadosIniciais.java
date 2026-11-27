package br.ueg.trindade.taynara_web2.config;

import java.util.HashSet;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import br.ueg.trindade.taynara_web2.model.Permissao;
import br.ueg.trindade.taynara_web2.model.Usuario;
import br.ueg.trindade.taynara_web2.repository.PermissaoRepository;
import br.ueg.trindade.taynara_web2.repository.UsuarioRepository;

@Component
public class DadosIniciais implements CommandLineRunner {

    @Autowired
    private PermissaoRepository permissaoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        Permissao admin = obterOuCriar("ADMIN", "Gerencia usuários, permissões e todo o conteúdo");
        Permissao criador = obterOuCriar("CRIADOR", "Posta músicas próprias e organiza playlists");
        Permissao ouvinte = obterOuCriar("OUVINTE", "Ouve, favorita e compartilha músicas");

        if (usuarioRepository.count() > 0) return;
        criarUsuario("Admin", "admin", "admin123", "admin@ueg.br", admin);
        criarUsuario("João", "joao", "joao123", "joao@ueg.br", criador);
        criarUsuario("Maria", "maria", "maria123", "maria@ueg.br", ouvinte);
    }

    private Permissao obterOuCriar(String nome, String descricao) {
        return permissaoRepository.findByNomeIgnoreCase(nome).orElseGet(() -> {
            Permissao p = new Permissao();
            p.setNome(nome);
            p.setDescricao(descricao);
            return permissaoRepository.save(p);
        });
    }

    private void criarUsuario(String nome, String username, String senha, String email, Permissao permissao) {
        Usuario u = new Usuario();
        u.setNome(nome);
        u.setUsername(username);
        u.setSenha(passwordEncoder.encode(senha));
        u.setEmail(email);
        u.setPermissoes(new HashSet<>(Set.of(permissao)));
        usuarioRepository.save(u);
    }
}
