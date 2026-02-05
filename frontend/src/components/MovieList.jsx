import { deleteMovie } from "../services/api";
import { toast } from "react-toastify";

const DUMMY_IMG = "http://localhost:5000/uploads/dummy-movie.jpg";

export default function MovieList({ movies, select, refresh }) {

  const remove = async (id) => {
    await deleteMovie(id);
    toast.error("Movie deleted ❌");
    refresh();
  };

  return (
    <div className="row">
      {movies.map(m => (
        <div className="col-md-4 mb-4" key={m._id}>
          <div className="card h-100">

            {/* IMAGE */}
            <img
              src={
                m.posters && m.posters.length > 0
                  ? m.posters[0]
                  : DUMMY_IMG
              }
              className="card-img-top"
              style={{ height: "200px", objectFit: "cover" }}
              alt={m.title}
              onError={(e) => {
                e.target.src = DUMMY_IMG;
              }}
            />

            <div className="card-body">
              <h5>{m.title}</h5>
              <p className="mb-1">
                {m.director} | {m.genre}
              </p>
              <p>⭐ {m.rating}</p>
            </div>

            <div className="card-footer d-flex justify-content-between">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => select(m)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => remove(m._id)}
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}
