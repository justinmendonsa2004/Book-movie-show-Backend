// const db = require("../config/db");

// const getAllMovies = (callback) => {
//   const query = "SELECT * FROM movies";

//   db.query(query, callback);
// };

// const createMovie = (movieData, callback) => {
//   const query =
//     "INSERT INTO movies (title,image_url,trailer_url, movie_description) VALUES (?,?,?,?)";

//   db.query(
//     query,
//     [
//       movieData.title,
//       movieData.imageUrl,
//       movieData.trailerUrl,
//       movieData.movieDescription,
//     ],
//     callback,
//   );
// };

// module.exports = {
//   getAllMovies,
//   createMovie,
// };
