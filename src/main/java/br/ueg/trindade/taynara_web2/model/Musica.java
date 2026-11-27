package br.ueg.trindade.taynara_web2.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Musica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titulo;

    @Column(nullable = false)
    private String artista;

    private String genero;

    @ManyToOne
    @JoinColumn(name = "album_id")
    private Album album;

    @JsonIgnore
    private String audioArquivo;

    @JsonIgnore
    private String partituraArquivo;

    public Musica() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public String getArtista() { return artista; }
    public void setArtista(String artista) { this.artista = artista; }

    public String getGenero() { return genero; }
    public void setGenero(String genero) { this.genero = genero; }

    public Album getAlbum() { return album; }
    public void setAlbum(Album album) { this.album = album; }

    public String getAudioArquivo() { return audioArquivo; }
    public void setAudioArquivo(String audioArquivo) { this.audioArquivo = audioArquivo; }

    public String getPartituraArquivo() { return partituraArquivo; }
    public void setPartituraArquivo(String partituraArquivo) { this.partituraArquivo = partituraArquivo; }

    public boolean isTemAudio() { return audioArquivo != null; }
    public boolean isTemPartitura() { return partituraArquivo != null; }
}
