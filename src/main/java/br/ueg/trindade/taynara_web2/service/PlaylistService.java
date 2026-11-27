package br.ueg.trindade.taynara_web2.service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.taynara_web2.dto.PlaylistDados;
import br.ueg.trindade.taynara_web2.model.Musica;
import br.ueg.trindade.taynara_web2.model.Playlist;
import br.ueg.trindade.taynara_web2.model.Usuario;
import br.ueg.trindade.taynara_web2.repository.MusicaRepository;
import br.ueg.trindade.taynara_web2.repository.PlaylistRepository;
import br.ueg.trindade.taynara_web2.repository.UsuarioRepository;

@Service
public class PlaylistService {

    @Autowired
    private PlaylistRepository playlistRepository;

    @Autowired
    private MusicaRepository musicaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<Playlist> listarTodas() {
        return playlistRepository.findAll();
    }

    public Playlist buscarPorId(Long id) {
        return playlistRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Playlist não encontrada"));
    }

    public Playlist criar(PlaylistDados dados, String username) {
        validar(dados);
        Usuario dono = usuarioRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuário não encontrado"));
        Playlist playlist = new Playlist();
        playlist.setDono(dono);
        copiar(playlist, dados);
        return playlistRepository.save(playlist);
    }

    public Playlist atualizar(Long id, PlaylistDados dados, String username, boolean admin) {
        Playlist playlist = buscarPorId(id);
        verificarDono(playlist, username, admin);
        validar(dados);
        copiar(playlist, dados);
        return playlistRepository.save(playlist);
    }

    public void excluir(Long id, String username, boolean admin) {
        Playlist playlist = buscarPorId(id);
        verificarDono(playlist, username, admin);
        playlistRepository.delete(playlist);
    }

    // Regra de negócio: só o dono (ou um ADMIN) altera ou exclui a playlist
    private void verificarDono(Playlist playlist, String username, boolean admin) {
        if (!admin && !playlist.getDono().getUsername().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Só o dono da playlist pode alterá-la");
        }
    }

    private void copiar(Playlist destino, PlaylistDados dados) {
        destino.setNome(dados.nome().trim());
        destino.setDescricao(dados.descricao() == null || dados.descricao().isBlank()
                ? null : dados.descricao().trim());

        List<Long> ids = dados.musicaIds() == null ? List.of() : dados.musicaIds().stream().distinct().toList();
        List<Musica> encontradas = musicaRepository.findAllById(ids);
        if (encontradas.size() != ids.size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Alguma música selecionada não existe");
        }
        Set<Musica> musicas = new HashSet<>(encontradas);
        destino.setMusicas(musicas);
    }

    private void validar(PlaylistDados dados) {
        if (dados.nome() == null || dados.nome().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O nome da playlist é obrigatório");
        }
    }
}
