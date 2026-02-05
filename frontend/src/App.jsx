import { useEffect, useState } from "react";
import { getMovies } from "./services/api";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import { ToastContainer } from "react-toastify";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = () => {
    getMovies().then(res => {
     if (res.success && Array.isArray(res.records)) {
  setMovies(res.records);
} else {
  setMovies([]); // 👈 important
}

    });
  };

  useEffect(load, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🎬 MovieHub</h2>

      <MovieForm
        selected={selected}
        refresh={load}
        clear={() => setSelected(null)}
      />

      <MovieList
        movies={movies}
        select={setSelected}
        refresh={load}
      />

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
