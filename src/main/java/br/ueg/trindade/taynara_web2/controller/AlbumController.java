package br.ueg.trindade.taynara_web2.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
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

import br.ueg.trindade.taynara_web2.model.Album;
import br.ueg.trindade.taynara_web2.service.AlbumService;

@RestController
@RequestMapping("/api/albuns")
@CrossOrigin(origins = "http://localhost:5173")
public class AlbumController {

    @Autowired
    private AlbumService albumService;

    @GetMapping
    public List<Album> listar() {
        return albumService.listarTodos();
    }

    @GetMapping("/{id}")
    public Album buscarPorId(@PathVariable Long id) {
        return albumService.buscarPorId(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.CREATED)
    public Album criar(@RequestBody Album album) {
        return albumService.criar(album);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    public Album atualizar(@PathVariable Long id, @RequestBody Album album) {
        return albumService.atualizar(id, album);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        albumService.excluir(id);
    }
}
