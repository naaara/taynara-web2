import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { obterNome, sair, temPapel } from "../services/auth";
import type { Musica } from "../types/Musica";
import { selo } from "../components/estilos";
import { Disco, Estrela, OndaSonora, SeloCircular } from "../components/graficos";

interface Atalho {
  para: string;
  titulo: string;
  descricao: string;
}

const biblioteca: Atalho[] = [
  { para: "/musicas", titulo: "Músicas", descricao: "O catálogo completo" },
  { para: "/albuns", titulo: "Álbuns", descricao: "A discografia" },
  { para: "/playlists", titulo: "Playlists", descricao: "Seleções da comunidade" },
];

const administracao: Atalho[] = [
  { para: "/usuarios", titulo: "Usuários", descricao: "Contas da plataforma" },
  { para: "/permissoes", titulo: "Permissões", descricao: "Papéis de acesso" },
  {
    para: "/atribuir-permissoes",
    titulo: "Atribuir permissões",
    descricao: "Vincule papéis aos usuários",
  },
];

const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-menta";

function RotuloSecao({ id, numero, titulo }: { id: string; numero: string; titulo: string }) {
  return (
    <h2 id={id} className="rotulo mb-4 flex items-center gap-3 text-menta">
      <span>Nº {numero}</span>
      <span aria-hidden="true" className="h-px w-8 bg-lilas/40" />
      <span className="text-lilas">{titulo}</span>
    </h2>
  );
}

function Home() {
  const navigate = useNavigate();
  const [recentes, setRecentes] = useState<Musica[]>([]);

  useEffect(() => {
    api
      .get<Musica[]>("/musicas")
      .then((resposta) =>
        setRecentes([...resposta.data].sort((a, b) => b.id - a.id).slice(0, 3)),
      )
      .catch(() => setRecentes([]));
  }, []);

  function deslogar() {
    sair();
    navigate("/login");
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lilas/20 pb-4">
        <p className="rotulo flex items-center gap-3 text-lilas">
          <Estrela className="h-3 w-3 text-menta" />
          Sonora FM
          <span className="rounded-full bg-menta px-2 py-0.5 text-noite">No ar</span>
        </p>
        <p className="flex items-center gap-4 text-sm text-lilas">
          <span>
            Olá, <span className="font-semibold text-lavanda">{obterNome()}</span>
          </span>
          <button
            type="button"
            onClick={deslogar}
            className={`rotulo rounded text-lilas/80 underline-offset-4 transition-colors hover:text-lavanda hover:underline ${foco}`}
          >
            Sair
          </button>
        </p>
      </div>

      <header className="relative mt-10 sm:mt-14">
        <h1 className="display text-[clamp(4.5rem,19vw,12.5rem)] font-extrabold text-lavanda">
          Sonora
        </h1>
        <p className="mt-5 max-w-md text-lg text-lilas sm:text-xl">
          A rádio de quem coleciona música.{" "}
          <span className="text-lavanda">Catálogo, discos e seleções num só lugar.</span>
        </p>

        <div aria-hidden="true" className="pointer-events-none absolute -top-4 right-0 hidden md:block">
          <Disco className="absolute top-10 right-16 h-40 w-40 text-lilas lg:h-48 lg:w-48" />
          <SeloCircular className="relative h-32 w-32 -rotate-12 lg:h-36 lg:w-36" />
        </div>
      </header>

      <OndaSonora className="mt-12 h-10 w-full text-violeta" />

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="secao-biblioteca">
          <RotuloSecao id="secao-biblioteca" numero="01" titulo="Biblioteca" />
          <ul className="border-t-2 border-lavanda/80">
            {biblioteca.map((item) => (
              <li key={item.para} className="border-b border-lilas/15">
                <Link
                  to={item.para}
                  className={`group flex items-baseline justify-between gap-4 py-5 ${foco}`}
                >
                  <span>
                    <span className="display block text-4xl font-bold text-lavanda transition-colors duration-200 group-hover:text-menta sm:text-5xl">
                      {item.titulo}
                    </span>
                    <span className="mt-2 block text-sm text-lilas/80">{item.descricao}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="display text-2xl text-lilas transition-transform duration-200 group-hover:translate-x-1 group-hover:text-menta"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {recentes.length > 0 && (
          <section aria-labelledby="secao-destaque" className="lg:pt-1">
            <h2 id="secao-destaque" className="mb-4">
              <span className={`${selo} inline-flex items-center gap-1.5`}>
                <Estrela className="h-2.5 w-2.5 text-violeta" />
                Som em destaque
              </span>
            </h2>
            <p className="mb-5 text-sm text-lilas/80">As faixas que acabaram de chegar ao catálogo.</p>
            <ol className="space-y-5">
              {recentes.map((musica, i) => (
                <li key={musica.id} className="flex gap-4">
                  <span className="display text-3xl font-extrabold text-violeta tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold break-words text-lavanda">
                      {musica.titulo}
                    </span>
                    <span className="block text-sm text-lilas/80">{musica.artista}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link
              to="/musicas"
              className={`rotulo mt-6 inline-block rounded text-menta underline-offset-4 hover:underline ${foco}`}
            >
              Ver catálogo completo
            </Link>
          </section>
        )}
      </div>

      {temPapel("ADMIN") && (
        <section aria-labelledby="secao-admin" className="mt-20 border-t border-lilas/20 pt-6">
          <RotuloSecao id="secao-admin" numero="02" titulo="Administração" />
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-3">
            {administracao.map((item) => (
              <li key={item.para}>
                <Link to={item.para} className={`group block rounded ${foco}`}>
                  <span className="font-semibold text-lavanda underline-offset-4 group-hover:underline">
                    {item.titulo}
                  </span>
                  <span className="block text-sm text-lilas/80">{item.descricao}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default Home;
