import { useLocation, useNavigate } from "react-router-dom";

function Voltar() {
  const location = useLocation();
  const navigate = useNavigate();

  function voltar() {
    if (location.key !== "default") {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  return (
    <button
      type="button"
      onClick={voltar}
      className="rotulo mb-10 rounded text-lilas/80 underline-offset-4 transition-colors duration-200 hover:text-lavanda hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-menta"
    >
      Voltar
    </button>
  );
}

export default Voltar;
