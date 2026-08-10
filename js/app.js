
// ===========================
// DOM Elements
// ===========================

const moviesContainer = document.getElementById("moviesContainer");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const emptyState = document.getElementById("emptyState");

const favoritesContainer =
    document.getElementById("favoritesContainer");

const closeBtn =
    document.querySelector(".close-btn");


// ===========================
// Variables
// ===========================

let debounceTimer;
let currentPage = 1;
let currentSearch = "batman";

let favorites =
    JSON.parse(localStorage.getItem("movieFavorites")) || [];


// ===========================
// Loading
// ===========================

function showLoading() {

    loading.style.display = "block";

    error.style.display = "none";

    emptyState.style.display = "none";

}


function hideLoading() {

    loading.style.display = "none";

}


// ===========================
// Error
// ===========================
function showError() {

    moviesContainer.innerHTML = "";

    error.style.display = "block";

    emptyState.style.display = "none";

    error.innerHTML =
        "<h2>⚠ Something went wrong</h2>" +
        "<p>Please check your internet connection and try again.</p>";

}


// ===========================
// Empty State
// ===========================

function showEmpty() {

    moviesContainer.innerHTML = "";

    emptyState.style.display = "block";

    error.style.display = "none";

    emptyState.innerHTML =
        "<h2>🎬 Movie Not Found</h2>" +
        "<p>Try another movie name.</p>";

}

// ===========================
// Load Movies
// ===========================

async function loadMovies(searchText = "batman") {

    showLoading();

    try {

        const data =
            await searchMovies(
                searchText,
                currentPage
            );

        // Keep loader visible for a short time
        await new Promise(resolve =>
            setTimeout(resolve, 700)
        );

        hideLoading();

        if (data.Response === "False") {

            showEmpty();

            return;

        }

        displayMovies(
            data.Search,
            currentPage > 1
        );

    }

    catch (err) {

        console.error(
            "Load Movies Error:",
            err
        );

        hideLoading();

        showError();

    }

}


// ===========================
// Initial Load
// ===========================

window.addEventListener(
    "DOMContentLoaded",
    () => {

        loadMovies();

        loadFavorites();

    }
);


// ===========================
// Movie Details - Main Movies
// ===========================

moviesContainer.addEventListener(
    "click",
    async (e) => {

        const movieBtn =
            e.target.closest(".movie-btn");

        if (!movieBtn) return;

        const card =
            movieBtn.closest(".movie-card");

        if (!card) return;

        const movieId =
            card.dataset.id;

        try {

            const movie =
                await getMovieDetails(movieId);

            displayMovieDetails(movie);

        }

        catch (error) {

            console.error(
                "Movie Details Error:",
                error
            );

        }

    }
);


// ===========================
// Search Button
// ===========================

searchBtn.addEventListener(
    "click",
    () => {

        clearTimeout(debounceTimer);

        debounceTimer =
            setTimeout(() => {

                const query =
                    searchInput.value.trim();

                if (query === "") return;

                if (
                    query.toLowerCase() ===
                    currentSearch.toLowerCase()
                ) {
                    return;
                }

                currentSearch = query;

                currentPage = 1;

                loadMovies(query);

            }, 500);

    }
);


// ===========================
// Search with Enter
// ===========================

searchInput.addEventListener(
    "keypress",
    (e) => {

        if (e.key === "Enter") {

            searchBtn.click();

        }

    }
);


// ===========================
// Navbar Scroll
// ===========================

const navbar =
    document.querySelector(".navbar");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        }

        else {

            navbar.classList.remove("scrolled");

        }

    }
);


// ===========================
// Load More
// ===========================

loadMoreBtn.addEventListener(
    "click",
    async () => {

        currentPage++;

        loadMoreBtn.disabled = true;

        loadMoreBtn.textContent =
            "Loading...";

        try {

            await loadMovies(
                currentSearch
            );

        }

        catch (error) {

            currentPage--;

            console.error(
                "Load More Error:",
                error
            );

        }

        loadMoreBtn.disabled = false;

        loadMoreBtn.textContent =
            "Load More";

    }
);


// ===========================
// Favorites - Add / Remove
// ===========================

moviesContainer.addEventListener(
    "click",
    (e) => {

        const favoriteBtn =
            e.target.closest(".favorite-btn");

        if (!favoriteBtn) return;

        e.stopPropagation();

        const movieId =
            favoriteBtn.dataset.id;

        if (favorites.includes(movieId)) {

            favorites =
                favorites.filter(
                    id => id !== movieId
                );

            favoriteBtn.classList.remove(
                "active"
            );

            favoriteBtn.innerHTML =
                '<i class="fa-regular fa-heart"></i>';

        }

        else {

            favorites.push(movieId);

            favoriteBtn.classList.add(
                "active"
            );

            favoriteBtn.innerHTML =
                '<i class="fa-solid fa-heart"></i>';

        }

        localStorage.setItem(
            "movieFavorites",
            JSON.stringify(favorites)
        );

    }
);


// ===========================
// Load Favorites
// ===========================

async function loadFavorites() {

    const savedFavorites =
        JSON.parse(
            localStorage.getItem(
                "movieFavorites"
            )
        ) || [];

    if (savedFavorites.length === 0) {

        favoritesContainer.innerHTML = `

            <div class="empty-favorites">

                <i class="fa-regular fa-heart"></i>

                <h3>
                    No Favorite Movies Yet
                </h3>

                <p>
                    Click the ❤️ button on a movie
                    to save it here.
                </p>

            </div>

        `;

        return;

    }

    favoritesContainer.innerHTML = "";


    for (const id of savedFavorites) {

        try {

            const movie =
                await getMovieDetails(id);

            if (
                !movie ||
                movie.Response === "False"
            ) {

                continue;

            }

            const poster =
                movie.Poster &&
                movie.Poster !== "N/A"
                    ? movie.Poster
                    : "assets/images/no-img.png";


            favoritesContainer.innerHTML += `

                <div
                    class="movie-card"
                    data-id="${movie.imdbID}"
                >

                    <span class="year">
                        ${movie.Year || "Unknown"}
                    </span>


                    <button
                        class="favorite-btn active"
                        data-id="${movie.imdbID}"
                        title="Remove from Favorites"
                    >

                        <i class="fa-solid fa-heart"></i>

                    </button>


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
                            class="movie-btn"
                            data-id="${movie.imdbID}"
                        >

                            View Details

                        </button>

                    </div>

                </div>

            `;

        }

        catch (error) {

            console.error(
                "Favorite movie error:",
                error
            );

        }

    }

}


// ===========================
// Favorites - View Details
// ===========================

favoritesContainer.addEventListener(
    "click",
    async (e) => {

        const movieBtn =
            e.target.closest(".movie-btn");

        if (!movieBtn) return;

        const movieId =
            movieBtn.dataset.id;

        try {

            const movie =
                await getMovieDetails(movieId);

            displayMovieDetails(movie);

        }

        catch (error) {

            console.error(
                "Favorite Details Error:",
                error
            );

        }

    }
);


// ===========================
// Favorites - Remove
// ===========================

favoritesContainer.addEventListener(
    "click",
    (e) => {

        const favoriteBtn =
            e.target.closest(".favorite-btn");

        if (!favoriteBtn) return;

        const movieId =
            favoriteBtn.dataset.id;

        favorites =
            favorites.filter(
                id => id !== movieId
            );

        localStorage.setItem(
            "movieFavorites",
            JSON.stringify(favorites)
        );

        loadFavorites();

    }
);


// ===========================
// Display Movie Details
// ===========================

function displayMovieDetails(movie) {

    const movieDetails =
        document.getElementById(
            "movieDetails"
        );


    if (
        !movie ||
        movie.Response === "False"
    ) {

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
        movie.Poster &&
        movie.Poster !== "N/A"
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


// ===========================
// Close Movie Modal
// ===========================

closeBtn.addEventListener(
    "click",
    () => {

        movieModal.style.display = "none";

    }
);


// Close when clicking outside modal

movieModal.addEventListener(
    "click",
    (e) => {

        if (e.target === movieModal) {

            movieModal.style.display = "none";

        }

    }
);


// Close with Escape key

document.addEventListener(
    "keydown",
    (e) => {

        if (e.key === "Escape") {

            movieModal.style.display = "none";

        }

    }
);

