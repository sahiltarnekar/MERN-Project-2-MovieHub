import { useEffect, useState } from "react";
import { addMovie, updateMovie } from "../services/api";
import { toast } from "react-toastify";

export default function MovieForm({ selected, refresh, clear }) {
  const [movie, setMovie] = useState({
    title: "",
    director: "",
    genre: "",
    rating: ""
  });

  const [files, setFiles] = useState([]);

  // when clicking Edit
  useEffect(() => {
    if (selected) {
      setMovie({
        title: selected.title || "",
        director: selected.director || "",
        genre: selected.genre || "",
        rating: selected.rating || ""
      });
      setFiles([]); // IMPORTANT
    }
  }, [selected]);

  const submit = async (e) => {
    e.preventDefault();

    // ✅ simple frontend validation
    if (!movie.title || !movie.director || !movie.genre || !movie.rating) {
      return toast.error("All fields are required ❌");
    }

    const fd = new FormData();
    fd.append("title", movie.title);
    fd.append("director", movie.director);
    fd.append("genre", movie.genre);
    fd.append("rating", movie.rating);

    // append files ONLY if selected
    if (files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        fd.append("posters", files[i]);
      }
    }

    let res;
    if (selected) {
      res = await updateMovie(selected._id, fd);
    } else {
      res = await addMovie(fd);
    }

    // ✅ TOASTER FIX
    if (res?.success) {
  toast.success(res.message);
} else {
  toast.error(res.message);
}


    // reset
    setMovie({ title: "", director: "", genre: "", rating: "" });
    setFiles([]);
    clear();
    refresh();
  };

  return (
    <div className="card p-4 mb-4">
      <h4>{selected ? "Update Movie" : "Add Movie"}</h4>

      <form onSubmit={submit}>
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={movie.title}
          onChange={e => setMovie({ ...movie, title: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Director"
          value={movie.director}
          onChange={e => setMovie({ ...movie, director: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Genre"
          value={movie.genre}
          onChange={e => setMovie({ ...movie, genre: e.target.value })}
        />

        <input
          className="form-control mb-2"
          type="number"
          placeholder="Rating"
          value={movie.rating}
          onChange={e => setMovie({ ...movie, rating: e.target.value })}
        />

        {/* 🔥 File input never prefilled (browser rule) */}
        <input
          className="form-control mb-3"
          type="file"
          multiple
          onChange={e => setFiles(Array.from(e.target.files))}
        />

        {/* optional UX hint */}
        {selected && (
          <small className="text-muted">
            Leave image empty to keep old poster
          </small>
        )}

        <button className="btn btn-primary w-100 mt-2">
          {selected ? "Update Movie" : "Add Movie"}
        </button>
      </form>
    </div>
  );
}
