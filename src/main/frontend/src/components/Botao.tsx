import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "perigo" | "neutro" | "sucesso";

const estilos: Record<Variante, string> = {
  primario: "bg-violeta text-white hover:bg-violeta-escuro",
  perigo: "bg-red-500 text-white hover:bg-red-600",
  neutro: "bg-lilas/20 text-lavanda hover:bg-lilas/30",
  sucesso: "bg-menta text-noite hover:bg-teal-300",
};

interface BotaoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

function Botao({
  variante = "primario",
  className = "",
  ...props
}: BotaoProps) {
  return (
    <button
      className={`rounded-md px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-menta disabled:cursor-not-allowed disabled:opacity-50 ${estilos[variante]} ${className}`}
      {...props}
    />
  );
}

export default Botao;
