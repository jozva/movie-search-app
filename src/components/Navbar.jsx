import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="bg-gray-900 text-white p-4 shadow flex justify-between items-center">
      <h1 className="text-2xl font-bold">Movies Search App</h1>

      {/* Home page-ல் இருந்தால் → Favourites button மட்டும் */}
      {location.pathname === "/" && (
        <button
          onClick={() => navigate("/favourites")}
          className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
        >
          Favourites
        </button>
      )}

      {/* Favourites page-ல் இருந்தால் → Home button மட்டும் */}
      {location.pathname === "/favourites" && (
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
        >
          Home
        </button>
      )}
    </nav>
  );
}
