import { Outlet, useLocation } from "react-router-dom";
import Voltar from "./Voltar";

const COM_VOLTAR_PROPRIO = [/^\/usuarios\/[^/]+$/, /^\/permissoes\/[^/]+$/];

function Layout() {
  const { pathname } = useLocation();
  const ehHome = pathname === "/";
  const mostrarVoltar =
    !ehHome && !COM_VOLTAR_PROPRIO.some((rota) => rota.test(pathname));

  return (
    <div className="min-h-screen text-lavanda">
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {mostrarVoltar && <Voltar />}
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
