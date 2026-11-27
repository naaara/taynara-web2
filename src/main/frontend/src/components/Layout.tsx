import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { obterNome, sair, temPapel } from "../services/auth";
import Botao from "./Botao";

const link = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? "bg-violeta text-white" : "text-lilas hover:bg-violeta/30"
  }`;

function Layout() {
  const navigate = useNavigate();

  function deslogar() {
    sair();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-noite text-lavanda">
      <nav className="border-b border-lilas/15 bg-indigo-fundo shadow">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <span className="mr-4 text-lg font-bold text-menta">
            Plataforma Musical
          </span>
          <NavLink to="/" end className={link}>
            Home
          </NavLink>
          {temPapel("ADMIN") && (
            <>
              <NavLink to="/usuarios" className={link}>
                Usuários
              </NavLink>
              <NavLink to="/permissoes" className={link}>
                Permissões
              </NavLink>
              <NavLink to="/atribuir-permissoes" className={link}>
                Atribuir permissões
              </NavLink>
            </>
          )}
          <NavLink to="/musicas" className={link}>
            Músicas
          </NavLink>
          <NavLink to="/playlists" className={link}>
            Playlists
          </NavLink>
          <NavLink to="/albuns" className={link}>
            Álbuns
          </NavLink>
          <span className="ml-auto text-sm text-lilas/70">{obterNome()}</span>
          <Botao variante="neutro" onClick={deslogar}>
            Sair
          </Botao>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
