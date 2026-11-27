package br.ueg.trindade.taynara_web2.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.taynara_web2.model.Musica;

public interface MusicaRepository extends JpaRepository<Musica, Long> {

    Optional<Musica> findByTituloIgnoreCaseAndArtistaIgnoreCase(String titulo, String artista);

    List<Musica> findByAlbumId(Long albumId);
}
