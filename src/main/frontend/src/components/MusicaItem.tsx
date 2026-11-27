import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Musica } from "../types/Musica";
import { acao, acaoPerigo, selo } from "./estilos";

interface MusicaItemProps {
  numero: number;
  musica: Musica;
  onEditar: (musica: Musica) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

async function baixarArquivo(id: number, tipo: "audio" | "partitura") {
  const resposta = await api.get<Blob>(`/musicas/${id}/${tipo}`, {
    responseType: "blob",
  });
  return URL.createObjectURL(resposta.data);
}

function MusicaItem({
  numero,
  musica,
  onEditar,
  onExcluir,
  podeEditar,
}: MusicaItemProps) {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  async function ouvir() {
    if (audioUrl) {
      setAudioUrl(null);
      return;
    }
    setErro("");
    setCarregando(true);
    try {
      setAudioUrl(await baixarArquivo(musica.id, "audio"));
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  async function abrirPartitura() {
    setErro("");
    const aba = window.open("", "_blank");
    try {
      const url = await baixarArquivo(musica.id, "partitura");
      if (aba) aba.location.href = url;
      else window.location.href = url;
    } catch (e) {
      aba?.close();
      setErro(mensagemErro(e));
    }
  }

  return (
    <li className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 py-4 sm:grid-cols-[3rem_1fr_auto] sm:px-2">
      <span className="display text-xl font-bold text-lilas/70 tabular-nums">
        {String(numero).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-lg font-semibold text-lavanda">
            {musica.titulo}
          </span>
          {musica.genero && <span className={selo}>{musica.genero}</span>}
        </div>
        <p className="mt-0.5 text-sm text-lilas/80">
          {musica.artista}
          {musica.album && (
            <>
              {" "}
              · <span className="italic">{musica.album.titulo}</span>
            </>
          )}
        </p>
        {(musica.temAudio || musica.temPartitura) && (
          <div className="mt-2 flex flex-wrap gap-4">
            {musica.temAudio && (
              <button
                type="button"
                className={acao}
                onClick={ouvir}
                disabled={carregando}
              >
                {carregando
                  ? "Carregando…"
                  : audioUrl
                    ? "■ Fechar áudio"
                    : "▶ Ouvir"}
              </button>
            )}
            {musica.temPartitura && (
              <button type="button" className={acao} onClick={abrirPartitura}>
                Partitura (PDF)
              </button>
            )}
          </div>
        )}
        {audioUrl && (
          <audio
            className="mt-2 w-full max-w-md"
            src={audioUrl}
            controls
            autoPlay
          />
        )}
        {erro && <p className="mt-1 text-sm text-red-300">{erro}</p>}
      </div>
      {podeEditar && (
        <div className="col-start-2 mt-2 flex gap-4 sm:col-start-auto sm:mt-0">
          <button
            type="button"
            className={acao}
            onClick={() => onEditar(musica)}
          >
            Editar
          </button>
          <button
            type="button"
            className={acaoPerigo}
            onClick={() => onExcluir(musica.id)}
          >
            Excluir
          </button>
        </div>
      )}
    </li>
  );
}

export default MusicaItem;
