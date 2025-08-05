import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-white shadow-md flex justify-center">
      <div className="container flex justify-between items-center py-4">
        {/* Logo com Link para Home */}
        <Link to="/home" aria-label="Hertz Farmacêutica">
          <img
            src="https://www.hertzfarma.com.br/wp-content/uploads/2022/12/logo-header-1.png"
            alt="Hertz Farmacêutica"
            className="w-48"
          />
        </Link>

        {/* Menu principal */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li>
            <Link
              to="/categorias"
              className="hover:text-blue-700 hover:underline"
            >
              Categorias
            </Link>
          </li>
          <li>
            <Link
              to="/cadastrarcategoria"
              className="hover:text-blue-700 hover:underline"
            >
              Cadastrar Categoria
            </Link>
          </li>
        </ul>

        {/* Idioma + busca */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex gap-2">
            <button className="font-bold">PT</button>
            <button className="hover:text-blue-700">EN</button>
            <button className="hover:text-blue-700">ES</button>
          </div>
          <form className="flex border rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Pesquisar"
              className="px-2 py-1 outline-none"
            />
            <button className="bg-blue-900 text-white px-3">🔍</button>
          </form>
        </div>

        {/* Botão menu mobile */}
        <button className="md:hidden text-2xl">☰</button>
      </div>
    </div>
  );
}

export default Navbar;
