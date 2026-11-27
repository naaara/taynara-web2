package br.ueg.trindade.taynara_web2.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import br.ueg.trindade.taynara_web2.model.Musica;
import br.ueg.trindade.taynara_web2.service.MusicaService;
import br.ueg.trindade.taynara_web2.service.MusicaService.Arquivo;

@RestController
@RequestMapping("/api/musicas")
@CrossOrigin(origins = "http://localhost:5173")
public class MusicaController {

    @Autowired
    private MusicaService musicaService;

    @GetMapping
    public List<Musica> listar() {
        return musicaService.listarTodas();
    }

    @GetMapping("/{id}")
    public Musica buscarPorId(@PathVariable Long id) {
        return musicaService.buscarPorId(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.CREATED)
    public Musica criar(@RequestBody Musica musica) {
        return musicaService.criar(musica);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    public Musica atualizar(@PathVariable Long id, @RequestBody Musica musica) {
        return musicaService.atualizar(id, musica);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        musicaService.excluir(id);
    }

    @PostMapping(value = "/{id}/audio", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    public Musica enviarAudio(@PathVariable Long id, @RequestParam("arquivo") MultipartFile arquivo) {
        return musicaService.enviarAudio(id, arquivo);
    }

    @PostMapping(value = "/{id}/partitura", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN', 'CRIADOR')")
    public Musica enviarPartitura(@PathVariable Long id, @RequestParam("arquivo") MultipartFile arquivo) {
        return musicaService.enviarPartitura(id, arquivo);
    }

    @GetMapping("/{id}/audio")
    public ResponseEntity<Resource> baixarAudio(@PathVariable Long id) {
        return responder(musicaService.buscarAudio(id));
    }

    @GetMapping("/{id}/partitura")
    public ResponseEntity<Resource> baixarPartitura(@PathVariable Long id) {
        return responder(musicaService.buscarPartitura(id));
    }

    private ResponseEntity<Resource> responder(Arquivo arquivo) {
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(arquivo.tipo()))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.inline().filename(arquivo.nome(), java.nio.charset.StandardCharsets.UTF_8).build().toString())
                .body(arquivo.conteudo());
    }
}
