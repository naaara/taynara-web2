import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Usuario } from "../types/Usuario";
import Botao from "../components/Botao";
import Aviso from "../components/Aviso";

function UsuarioDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    api
      .get<Usuario>(`/usuarios/${id}`)
      .then((resposta) => setUsuario(resposta.data))
      .catch((e) => setErro(mensagemErro(e)));
  }, [id]);

  if (erro) {
    return (
      <div className="max-w-md">
        <Aviso tipo="erro">{erro}</Aviso>
        <Botao variante="neutro" onClick={() => navigate("/usuarios")}>
          Voltar
        </Botao>
      </div>
    );
  }

  if (!usuario) {
    return <p className="text-lilas/70">Carregando...</p>;
  }

  return (
    <div className="max-w-md rounded-lg border border-lilas/15 bg-indigo-fundo p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-lavanda">{usuario.nome}</h1>
      <p className="text-lavanda">
        <strong>Username:</strong> {usuario.username}
      </p>
      <p className="mb-4 text-lavanda">
        <strong>E-mail:</strong> {usuario.email}
      </p>

      <p className="mb-1 text-sm font-medium text-lavanda">Permissões</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {usuario.permissoes && usuario.permissoes.length > 0 ? (
          usuario.permissoes.map((p) => (
            <span
              key={p.id}
              className="rounded-full bg-menta/15 px-2 py-0.5 text-xs font-medium text-menta"
            >
              {p.nome}
            </span>
          ))
        ) : (
          <span className="text-sm text-lilas/70">
            Nenhuma permissão atribuída.
          </span>
        )}
      </div>

      <Botao variante="neutro" onClick={() => navigate("/usuarios")}>
        Voltar
      </Botao>
    </div>
  );
}

export default UsuarioDetailPage;
