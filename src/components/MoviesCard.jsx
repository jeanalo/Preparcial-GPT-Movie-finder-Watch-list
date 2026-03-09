import { useState } from "react";

export const MoviesCard = () => {
  const [searchValue, setSearchValue] = useState("");
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getMovies = async () => {
    try {
      setLoading(true);
      await fetch(`https://www.omdbapi.com/?apikey=564727fa&s=${searchValue}`)
        .then((res) => res.json())
        .then((data) => setMovies(data.Search));
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const addWatchList = (movie) => {
    setWatchlist([...watchlist, { ...movie, status: "pendiente" }]);
  };

  const deleteButton = (indexTask) => {
    const tasksFiltered = watchlist.filter((_, index) => indexTask !== index);
    setWatchlist(tasksFiltered);
  };

  const changeStatus = () => {};

  if (loading) return <p>Está cargando</p>;
  if (error) return <p>Hay un error: {error}</p>;
  return (
    <>
      <h1>Movie Finder</h1>
      <input
        type="text"
        placeholder="Busca tu película"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <button onClick={getMovies}>Buscar</button>

      <ul>
        {movies.map((movie, index) => {
          return (
            <li key={index}>
              {movie.Poster} {movie.Title} {movie.Year}
              <button onClick={() => addWatchList(movie)}>Agregar</button>
            </li>
          );
        })}
      </ul>

      <ul>
        {watchlist.map((watch, index) => {
          return (
            <li key={index}>
              {watch.title} {watch.year} {watch.status}
              <select
                name=""
                id=""
                onChange={(e) => changeStatus(watch, e.target.value)}
              >
                <option value="Pendiente">Pendiente</option>
                <option value="Viendo">Viendo</option>
                <option value="Vista">Vista</option>
              </select>
              <button onClick={() => deleteButton(index)}>detele</button>
            </li>
          );
        })}
      </ul>
    </>
  );
};
