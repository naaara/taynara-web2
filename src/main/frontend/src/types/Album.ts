export interface Album {
  id: number;
  titulo: string;
  artista: string;
  anoLancamento: number | null;
}

export interface AlbumDados {
  titulo: string;
  artista: string;
  anoLancamento: string;
}
