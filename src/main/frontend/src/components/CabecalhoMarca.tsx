import { Estrela, SeloCircular } from "./graficos";

function CabecalhoMarca() {
  return (
    <div className="mb-8">
      <p className="rotulo flex items-center gap-2 text-lilas">
        <Estrela className="h-3 w-3 text-menta" />
        Sonora FM · No ar
      </p>
      <div className="mt-3 flex items-center gap-3 sm:gap-4">
        <p className="display min-w-0 text-6xl font-extrabold text-lavanda sm:text-7xl">
          Sonora
        </p>
        <SeloCircular className="h-16 w-16 shrink-0 rotate-12 sm:h-20 sm:w-20" />
      </div>
    </div>
  );
}

export default CabecalhoMarca;
