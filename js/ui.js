

function displayMovies(movies, append = false) {

    if (!append) {
        moviesContainer.innerHTML = "";
    }

    if (!movies || movies.length === 0) {
        return;
    }

    movies.forEach(movie => {

        const poster =
            movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "assets/images/no-img.png";

        moviesContainer.innerHTML += `
            <div class="movie-card" data-id="${movie.imdbID}">

                <span class="year">
                    ${movie.Year || "Unknown"}
                </span>

                <div class="movie-overlay"></div>

                <img
                    src="${poster}"
                    alt="${movie.Title || "Movie poster"}"
                    onerror="this.src='assets/images/no-img.png'"
                >

                <div class="movie-info">

                    <h3>
                        ${movie.Title || "Unknown Movie"}
                    </h3>

                    <p>
                        ${movie.Type || "Movie"}
                    </p>

                    <button
                        class="favorite-btn"
                        data-id="${movie.imdbID}"
                    >
                        <i class="fa-regular fa-heart"></i>
                    </button>

                    <button
                        class="movie-btn"
                        data-id="${movie.imdbID}"
                    >
                        View Details
                    </button>

                </div>

            </div>
        `;

    });

}



// ===========================
// Display Movie Details
// ===========================

function displayMovieDetails(movie) {

    const movieModal =
        document.getElementById("movieModal");

    const movieDetails =
        document.getElementById("movieDetails");


    if (!movie || movie.Response === "False") {

        movieDetails.innerHTML = `

            <div class="details-container">

                <div class="details-content">

                    <h2>
                        Movie Details Not Found
                    </h2>

                    <p>
                        Sorry, we couldn't load
                        the details for this movie.
                    </p>

                </div>

            </div>

        `;

        movieModal.style.display = "flex";

        return;

    }


    const poster =
        movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "assets/images/no-img.png";


    movieDetails.innerHTML = `

        <div class="details-container">

            <img
                src="${poster}"
                alt="${movie.Title || "Movie poster"}"
                onerror="this.src='assets/images/no-img.png'"
            >

            <div class="details-content">

                <h2>
                    ${movie.Title || "Unknown Movie"}
                </h2>

                <p>
                    <strong>⭐ IMDb Rating:</strong>
                    ${movie.imdbRating || "N/A"}
                </p>

                <p>
                    <strong>🎬 Genre:</strong>
                    ${movie.Genre || "N/A"}
                </p>

                <p>
                    <strong>📅 Year:</strong>
                    ${movie.Year || "N/A"}
                </p>

                <p>
                    <strong>⏱ Runtime:</strong>
                    ${movie.Runtime || "N/A"}
                </p>

                <p>
                    <strong>🎥 Director:</strong>
                    ${movie.Director || "N/A"}
                </p>

                <p>
                    <strong>👥 Actors:</strong>
                    ${movie.Actors || "N/A"}
                </p>

                <p>
                    <strong>🌍 Language:</strong>
                    ${movie.Language || "N/A"}
                </p>

                <p>
                    <strong>📝 Plot:</strong>
                    ${movie.Plot || "No plot available."}
                </p>

            </div>

        </div>

    `;

    movieModal.style.display = "flex";

}

