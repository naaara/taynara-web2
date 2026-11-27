package br.ueg.trindade.taynara_web2.service;

import java.time.Year;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.taynara_web2.model.Album;
import br.ueg.trindade.taynara_web2.model.Musica;
import br.ueg.trindade.taynara_web2.repository.AlbumRepository;
import br.ueg.trindade.taynara_web2.repository.MusicaRepository;

@Service
public class AlbumService {

    @Autowired
    private AlbumRepository albumRepository;

    @Autowired
    private MusicaRepository musicaRepository;

    public List<Album> listarTodos() {
        return albumRepository.findAll();
    }

    public Album buscarPorId(Long id) {
        return albumRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Álbum não encontrado"));
    }

    public Album criar(Album dados) {
        validar(dados, null);
        Album album = new Album();
        copiar(album, dados);
        return albumRepository.save(album);
    }

    public Album atualizar(Long id, Album dados) {
        Album album = buscarPorId(id);
        validar(dados, id);
        copiar(album, dados);
        return albumRepository.save(album);
    }

    @Transactional
    public void excluir(Long id) {
        Album album = buscarPorId(id);
        for (Musica musica : musicaRepository.findByAlbumId(id)) {
            musica.setAlbum(null);
            musicaRepository.save(musica);
        }
        albumRepository.delete(album);
    }

    private void copiar(Album destino, Album origem) {
        destino.setTitulo(origem.getTitulo().trim());
        destino.setArtista(origem.getArtista().trim());
        destino.setAnoLancamento(origem.getAnoLancamento());
    }

    private void validar(Album dados, Long idAtual) {
        if (dados.getTitulo() == null || dados.getTitulo().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O título do álbum é obrigatório");
        }
        if (dados.getArtista() == null || dados.getArtista().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O artista do álbum é obrigatório");
        }
        Integer ano = dados.getAnoLancamento();
        if (ano != null && (ano < 1900 || ano > Year.now().getValue() + 1)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ano de lançamento inválido");
        }
        albumRepository.findByTituloIgnoreCaseAndArtistaIgnoreCase(dados.getTitulo().trim(), dados.getArtista().trim())
                .filter(a -> !a.getId().equals(idAtual))
                .ifPresent(a -> { throw new ResponseStatusException(HttpStatus.CONFLICT, "Esse álbum desse artista já está cadastrado"); });
    }
}
