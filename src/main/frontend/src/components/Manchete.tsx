import { tituloPagina } from "./estilos";
import { OndaSonora } from "./graficos";

interface MancheteProps {
  numero: string;
  secao: string;
  titulo: string;
}

function Manchete({ numero, secao, titulo }: MancheteProps) {
  return (
    <header className="mb-10">
      <p className="rotulo mb-4 flex items-center gap-3 text-menta">
        <span>Nº {numero}</span>
        <span aria-hidden="true" className="h-px w-8 bg-lilas/40" />
        <span className="text-lilas">{secao}</span>
      </p>
      <h1 className={tituloPagina}>{titulo}</h1>
      <OndaSonora className="mt-6 h-6 w-40 text-violeta" />
    </header>
  );
}

export default Manchete;
