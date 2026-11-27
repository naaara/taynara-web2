import type { Album } from "./Album";

export interface Musica {
  id: number;
  titulo: string;
  artista: string;
  genero: string | null;
  album: Album | null;
}

export interface MusicaDados {
  titulo: string;
  artista: string;
  genero: string;
  albumId: number | null;
}