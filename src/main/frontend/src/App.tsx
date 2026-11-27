import type { ReactNode } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegistroPage from "./pages/RegistroPage";
import UsuariosPage from "./pages/UsuariosPage";
import UsuarioDetailPage from "./pages/UsuarioDetailPage";
import PermissoesPage from "./pages/PermissoesPage";
import PermissaoDetailPage from "./pages/PermissaoDetailPage";
import UsuarioPermissoesPage from "./pages/UsuarioPermissoesPage";
import MusicasPage from "./pages/MusicasPage";
import PlaylistsPage from "./pages/PlaylistsPage";
import AlbunsPage from "./pages/AlbunsPage";
import { obterToken, temPapel } from "./services/auth";

function RequireAuth({ children }: { children: ReactNode }) {
  return obterToken() ? children : <Navigate to="/login" replace />;
}

function RequirePapel({
  papel,
  children,
}: {
  papel: string;
  children: ReactNode;
}) {
  return temPapel(papel) ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registrar" element={<RegistroPage />} />

      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/musicas" element={<MusicasPage />} />
        <Route path="/playlists" element={<PlaylistsPage />} />
        <Route path="/albuns" element={<AlbunsPage />} />

        <Route
          path="/usuarios"
          element={
            <RequirePapel papel="ADMIN">
              <UsuariosPage />
            </RequirePapel>
          }
        />
        <Route
          path="/usuarios/:id"
          element={
            <RequirePapel papel="ADMIN">
              <UsuarioDetailPage />
            </RequirePapel>
          }
        />
        <Route
          path="/permissoes"
          element={
            <RequirePapel papel="ADMIN">
              <PermissoesPage />
            </RequirePapel>
          }
        />
        <Route
          path="/permissoes/:id"
          element={
            <RequirePapel papel="ADMIN">
              <PermissaoDetailPage />
            </RequirePapel>
          }
        />
        <Route
          path="/atribuir-permissoes"
          element={
            <RequirePapel papel="ADMIN">
              <UsuarioPermissoesPage />
            </RequirePapel>
          }
        />
        <Route
          path="*"
          element={
            <h1 className="text-2xl font-bold text-lavanda">
              Página não encontrada
            </h1>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
