import type { ButtonHTMLAttributes } from "react";

type Variante = "primario" | "perigo" | "neutro" | "sucesso";

const estilos: Record<Variante, string> = {
  primario: "bg-violeta text-white hover:bg-violeta-escuro",
  perigo: "border border-red-400/50 text-red-200 hover:bg-red-500/15",
  neutro:
    "border border-lilas/30 text-lavanda hover:border-lilas/60 hover:bg-lavanda/5",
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
      className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-menta disabled:cursor-not-allowed disabled:opacity-50 ${estilos[variante]} ${className}`}
      {...props}
    />
  );
}

export default Botao;
