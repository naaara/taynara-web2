import { Link } from "react-router-dom";
import { obterNome, temPapel } from "../services/auth";

function Home() {
  return (
    <div className="rounded-lg border border-lilas/15 bg-indigo-fundo p-8 text-center shadow">
      <h1 className="mb-2 text-3xl font-bold text-lavanda">
        Bem-vindo à plataforma musical, {obterNome()}!
      </h1>
      <p className="mb-6 text-lilas">
        Compartilhe e organize seu conteúdo musical.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/musicas"
          className="rounded-md bg-violeta px-4 py-2 text-white hover:bg-violeta-escuro"
        >
          Músicas
        </Link>
        <Link
          to="/playlists"
          className="rounded-md bg-violeta px-4 py-2 text-white hover:bg-violeta-escuro"
        >
          Playlists
        </Link>
        <Link
          to="/albuns"
          className="rounded-md bg-violeta px-4 py-2 text-white hover:bg-violeta-escuro"
        >
          Álbuns
        </Link>
        {temPapel("ADMIN") && (
          <>
            <Link
              to="/usuarios"
              className="rounded-md bg-lilas/20 px-4 py-2 text-lavanda hover:bg-lilas/30"
            >
              Usuários
            </Link>
            <Link
              to="/atribuir-permissoes"
              className="rounded-md bg-lilas/20 px-4 py-2 text-lavanda hover:bg-lilas/30"
            >
              Atribuir permissões
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
