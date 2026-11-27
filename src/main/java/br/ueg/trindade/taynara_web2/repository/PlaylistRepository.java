package br.ueg.trindade.taynara_web2.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.taynara_web2.model.Playlist;

public interface PlaylistRepository extends JpaRepository<Playlist, Long> {

    List<Playlist> findByMusicasId(Long musicaId);
}
