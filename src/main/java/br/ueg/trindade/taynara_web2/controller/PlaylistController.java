package br.ueg.trindade.taynara_web2.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.taynara_web2.dto.PlaylistDados;
import br.ueg.trindade.taynara_web2.model.Playlist;
import br.ueg.trindade.taynara_web2.service.PlaylistService;

@RestController
@RequestMapping("/api/playlists")
@CrossOrigin(origins = "http://localhost:5173")
public class PlaylistController {

    @Autowired
    private PlaylistService playlistService;

    @GetMapping
    public List<Playlist> listar() {
        return playlistService.listarTodas();
    }

    @GetMapping("/{id}")
    public Playlist buscarPorId(@PathVariable Long id) {
        return playlistService.buscarPorId(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.CREATED)
    public Playlist criar(@RequestBody PlaylistDados dados, Authentication auth) {
        return playlistService.criar(dados, auth.getName());
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    public Playlist atualizar(@PathVariable Long id, @RequestBody PlaylistDados dados, Authentication auth) {
        return playlistService.atualizar(id, dados, auth.getName(), ehAdmin(auth));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id, Authentication auth) {
        playlistService.excluir(id, auth.getName(), ehAdmin(auth));
    }

    private boolean ehAdmin(Authentication auth) {
        return auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
    }
}
