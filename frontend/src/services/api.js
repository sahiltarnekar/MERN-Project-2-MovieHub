const API = "http://localhost:5000/api/movies";

// GET ALL
export const getMovies = async () => {
  const res = await fetch(API);
  return res.json();
};

// ADD MOVIE
export const addMovie = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    body: data
  });
  return res.json();
};

// UPDATE MOVIE ✅ async + await BOTH REQUIRED
export const updateMovie = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    body: data
  });
  return res.json();
};

// DELETE MOVIE
export const deleteMovie = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });
  return res.json();
};
