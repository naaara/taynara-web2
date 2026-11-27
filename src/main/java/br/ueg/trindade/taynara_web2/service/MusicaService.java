package br.ueg.trindade.taynara_web2.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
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

    @Value("${app.uploads.dir:uploads}")
    private String pastaUploads;

    private static final Map<String, String> FORMATOS_AUDIO = Map.of(
            "mp3", "audio/mpeg",
            "wav", "audio/wav",
            "ogg", "audio/ogg",
            "m4a", "audio/mp4");

    private static final Map<String, String> FORMATOS_PARTITURA = Map.of(
            "pdf", "application/pdf");

    private static final long TAMANHO_MAXIMO = 20L * 1024 * 1024;

    public record Arquivo(Resource conteudo, String tipo, String nome) {}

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
        apagarArquivo(musica.getAudioArquivo());
        apagarArquivo(musica.getPartituraArquivo());
    }

    public Musica enviarAudio(Long id, MultipartFile arquivo) {
        Musica musica = buscarPorId(id);
        String antigo = musica.getAudioArquivo();
        musica.setAudioArquivo(salvarArquivo(id, "audio", arquivo, FORMATOS_AUDIO,
                "O áudio deve ser MP3, WAV, OGG ou M4A"));
        Musica salva = musicaRepository.save(musica);
        apagarArquivo(antigo);
        return salva;
    }

    public Musica enviarPartitura(Long id, MultipartFile arquivo) {
        Musica musica = buscarPorId(id);
        String antigo = musica.getPartituraArquivo();
        musica.setPartituraArquivo(salvarArquivo(id, "partitura", arquivo, FORMATOS_PARTITURA,
                "A partitura deve ser um arquivo PDF"));
        Musica salva = musicaRepository.save(musica);
        apagarArquivo(antigo);
        return salva;
    }

    public Arquivo buscarAudio(Long id) {
        Musica musica = buscarPorId(id);
        return abrirArquivo(musica, musica.getAudioArquivo(), FORMATOS_AUDIO, "Esta música não tem áudio");
    }

    public Arquivo buscarPartitura(Long id) {
        Musica musica = buscarPorId(id);
        return abrirArquivo(musica, musica.getPartituraArquivo(), FORMATOS_PARTITURA, "Esta música não tem partitura");
    }

    private String salvarArquivo(Long id, String tipo, MultipartFile arquivo,
            Map<String, String> formatos, String mensagemFormato) {
        if (arquivo == null || arquivo.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selecione um arquivo");
        }
        if (arquivo.getSize() > TAMANHO_MAXIMO) {
            throw new ResponseStatusException(HttpStatus.CONTENT_TOO_LARGE, "O arquivo deve ter no máximo 20 MB");
        }
        String extensao = extensao(arquivo.getOriginalFilename());
        if (!formatos.containsKey(extensao)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, mensagemFormato);
        }
        if (extensao.equals("pdf") && !comecaComPdf(arquivo)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "O arquivo enviado não é um PDF válido");
        }

        String nome = id + "-" + tipo + "-" + UUID.randomUUID() + "." + extensao;
        try {
            Path pasta = pasta();
            Files.createDirectories(pasta);
            try (InputStream entrada = arquivo.getInputStream()) {
                Files.copy(entrada, pasta.resolve(nome), StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Não foi possível salvar o arquivo");
        }
        return nome;
    }

    private Arquivo abrirArquivo(Musica musica, String nome, Map<String, String> formatos, String mensagemSemArquivo) {
        if (nome == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, mensagemSemArquivo);
        }
        Path caminho = pasta().resolve(nome);
        if (!Files.exists(caminho)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Arquivo não encontrado no servidor");
        }
        String extensao = extensao(nome);
        return new Arquivo(new FileSystemResource(caminho), formatos.get(extensao), musica.getTitulo() + "." + extensao);
    }

    private void apagarArquivo(String nome) {
        if (nome == null) return;
        try {
            Files.deleteIfExists(pasta().resolve(nome));
        } catch (IOException e) {
        }
    }

    private Path pasta() {
        return Path.of(pastaUploads).toAbsolutePath().normalize();
    }

    private static String extensao(String nomeArquivo) {
        if (nomeArquivo == null || !nomeArquivo.contains(".")) return "";
        return nomeArquivo.substring(nomeArquivo.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    }

    private static boolean comecaComPdf(MultipartFile arquivo) {
        try (InputStream entrada = arquivo.getInputStream()) {
            byte[] inicio = entrada.readNBytes(5);
            return new String(inicio).equals("%PDF-");
        } catch (IOException e) {
            return false;
        }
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
