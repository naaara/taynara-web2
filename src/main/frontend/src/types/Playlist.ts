import type { Musica } from "./Musica";

export interface Playlist {
  id: number;
  nome: string;
  descricao: string | null;
  dono: { id: number; nome: string; username: string };
  musicas: Musica[];
}

export interface PlaylistDados {
  nome: string;
  descricao: string;
  musicaIds: number[];
}
