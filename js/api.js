// ===========================
// Search Movies
// ===========================

async function searchMovies(query, page = 1) {

    try {

        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`
        );

        if (!response.ok) {

            throw new Error("Unable to connect to movie server.");

        }

        const data = await response.json();

        return data;

    }

    catch (error) {

        console.error("Search API Error:", error);

        throw error;

    }

}


// ===========================
// Movie Details
// ===========================

async function getMovieDetails(id) {

    try {

        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(id)}&plot=full`
        );

        if (!response.ok) {

            throw new Error("Unable to load movie details.");

        }

        const data = await response.json();

        return data;

    }

    catch (error) {

        console.error("Movie Details API Error:", error);

        throw error;

    }

}