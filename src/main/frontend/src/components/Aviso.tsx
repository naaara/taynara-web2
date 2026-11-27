import type { ReactNode } from "react";

interface AvisoProps {
  tipo: "erro" | "sucesso";
  children: ReactNode;
}

const estilos = {
  erro: "bg-red-500/15 text-red-300",
  sucesso: "bg-menta/15 text-menta",
};

function Aviso({ tipo, children }: AvisoProps) {
  return (
    <p
      role={tipo === "erro" ? "alert" : "status"}
      className={`mb-4 rounded-md px-4 py-2 text-sm ${estilos[tipo]}`}
    >
      {children}
    </p>
  );
}

export default Aviso;
