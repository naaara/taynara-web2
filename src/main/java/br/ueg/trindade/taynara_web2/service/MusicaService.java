package br.ueg.trindade.taynara_web2.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.taynara_web2.model.Musica;
import br.ueg.trindade.taynara_web2.repository.AlbumRepository;
import br.ueg.trindade.taynara_web2.repository.MusicaRepository;
import br.ueg.trindade.taynara_web2.repository.PlaylistRepository;

@Service
public class MusicaService {

    @Autowired
    private MusicaRepository musicaRepository;

    @Autowired
    private PlaylistRepository playlistRepository;

    @Autowired
    private AlbumRepository albumRepository;

    public List<Musica> listarTodas() {
        return musicaRepository.findAll();
    }

    public Musica buscarPorId(Long id) {
        return musicaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Música não encontrada"));
    }

    public Musica criar(Musica dados) {
        validar(dados, null);
        Musica musica = new Musica();
        copiar(musica, dados);
        return musicaRepository.save(musica);
    }

    public Musica atualizar(Long id, Musica dados) {
        Musica musica = buscarPorId(id);
        validar(dados, id);
        copiar(musica, dados);
        return musicaRepository.save(musica);
    }

    @Transactional
    public void excluir(Long id) {
        Musica musica = buscarPorId(id);

        playlistRepository.findByMusicasId(id).forEach(p -> {
            p.getMusicas().remove(musica);
            playlistRepository.save(p);
        });
        musicaRepository.delete(musica);
    }

    private void copiar(Musica destino, Musica origem) {
        destino.setTitulo(origem.getTitulo().trim());
        destino.setArtista(origem.getArtista().trim());
        destino.setGenero(origem.getGenero() == null || origem.getGenero().isBlank()
                ? null : origem.getGenero().trim());
        if (origem.getAlbum() == null || origem.getAlbum().getId() == null) {
            destino.setAlbum(null);
        } else {
            destino.setAlbum(albumRepository.findById(origem.getAlbum().getId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Álbum não encontrado")));
        }
    }

    private void validar(Musica dados, Long idAtual) {
        if (dados.getTitulo() == null || dados.getTitulo().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O título da música é obrigatório");
        }
        if (dados.getArtista() == null || dados.getArtista().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O artista é obrigatório");
        }
        musicaRepository.findByTituloIgnoreCaseAndArtistaIgnoreCase(dados.getTitulo().trim(), dados.getArtista().trim())
                .filter(m -> !m.getId().equals(idAtual))
                .ifPresent(m -> { throw new ResponseStatusException(HttpStatus.CONFLICT, "Essa música desse artista já está cadastrada"); });
    }
}
