import { useState } from "react";
import "./App.css";

function Pelicula({ titulo }) {
  const [esFavorita, setEsFavorita] = useState(false);

  return (
    <div
      className={`tarjeta-pelicula ${esFavorita ? "favorita" : ""}`}
      onClick={() => setEsFavorita(!esFavorita)}
    >
      <span>{titulo}</span>
      <span>{esFavorita ? "⭐" : ""}</span>
    </div>
  );
}

export default function App() {
  const [peliculas, setPeliculas] = useState([
    "Kraven el Cazador",
    "The Dark Knight",
    "Alfa",
    "Spiderman",
  ]);
  const [nuevaPelicula, setNuevaPelicula] = useState("");

  const manejarAgregarPelicula = (e) => {
    e.preventDefault();
    if (nuevaPelicula.trim() === "") return;
    setPeliculas([...peliculas, nuevaPelicula]);
    setNuevaPelicula("");
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Mis Películas Favoritas</h1>

      <form onSubmit={manejarAgregarPelicula} className="formulario">
        <input
          type="text"
          placeholder="Escribe una película..."
          value={nuevaPelicula}
          onChange={(e) => setNuevaPelicula(e.target.value)}
          className="input-pelicula"
        />
        <button type="submit" className="boton-anadir">
          Añadir
        </button>
      </form>

      <div className="lista-peliculas">
        {peliculas.map((pelicula, index) => (
          <Pelicula key={index} titulo={pelicula} />
        ))}
      </div>
    </div>
  );
}