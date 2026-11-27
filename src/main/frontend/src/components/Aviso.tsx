import type { ReactNode } from "react";

interface AvisoProps {
  tipo: "erro" | "sucesso";
  children: ReactNode;
}

const estilos = {
  erro: "border-red-400 bg-red-500/10 text-red-200",
  sucesso: "border-menta bg-menta/10 text-menta",
};

function Aviso({ tipo, children }: AvisoProps) {
  return (
    <p
      role={tipo === "erro" ? "alert" : "status"}
      className={`mb-6 border-l-2 px-4 py-2.5 text-sm ${estilos[tipo]}`}
    >
      {children}
    </p>
  );
}

export default Aviso;
