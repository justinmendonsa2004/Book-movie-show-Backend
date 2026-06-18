class CreateMovieDTO {
  constructor({ title, movieDescription, imageUrl, trailerUrl }) {
    if (!title) {
      throw new Error("Title Parameter is required");
    }
    if (!movieDescription) {
      throw new Error("description Parameter is required");
    }

    if (!imageUrl) {
      throw new Error("imageUrl is mandatory field");
    }
    if (!trailerUrl) {
      throw new Error("trailerUrl is mandatory field");
    }

    this.title = title;
    this.movieDescription = movieDescription;
    this.imageUrl = imageUrl;
    this.trailerUrl = trailerUrl;
  }
}
module.exports = CreateMovieDTO;
