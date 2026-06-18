const movieService = require("../services/movieService");
const GetMoviesDTO = require("../dto/getMovieListDTO");
const CreateMovieDTO = require("../dto/APIRequests/createMovie");

const getMovies = (req, res) => {
  movieService.getMovies((err, result) => {
    if (err) {
      return res.status(500).json({
        error: err.message,
      });
    }

    const movies = result.map((movie) => new GetMoviesDTO(movie));

    res.status(200).json(movies);
  });
};

const addMovie = (req, res) => {
  try {
    const createMovieRequest = new CreateMovieDTO(req.body);

    // if (!title || !movieDescription) {
    //   return res.status(400).json({
    //     message: "Title and Description are required",
    //   });
    // }

    movieService.addMovie(createMovieRequest, (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Movie added successfully",
        movieId: result.insertId,
      });
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  getMovies,
  addMovie,
};
