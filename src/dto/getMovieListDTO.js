// class GetMoviesDTO {
//   constructor(movie) {
//     this.id = movie.id;
//     this.title = movie.title;
//     this.movieDescription = movie.movie_description;
//     this.createdAt = movie.created_at;
//   }
// }
// module.exports = GetMoviesDTO;

class GetMovieListDTO {
  constructor(language) {
    this.language = language;
  }
}

module.exports = GetMovieListDTO;
