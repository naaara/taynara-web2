package br.ueg.trindade.taynara_web2.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.taynara_web2.model.Album;

public interface AlbumRepository extends JpaRepository<Album, Long> {

    Optional<Album> findByTituloIgnoreCaseAndArtistaIgnoreCase(String titulo, String artista);
}
