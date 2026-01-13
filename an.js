const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

async function getMovies() {
    const res = await fetch(`${BASE_URL}/trending/movie/day?api_key=${API_KEY}`);
    const data = await res.json();
    displayMovies(data.results);
}

function displayMovies(movies) {
    const grid = document.getElementById('movie-grid');
    grid.innerHTML = '';

    movies.forEach(movie => {
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `
            <div class="card-image">
                <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}">
                <div class="rating-circle">${Math.round(movie.vote_average * 10)}%</div>
            </div>
            <div class="card-content">
                <h4>${movie.title}</h4>
                <p>${movie.release_date}</p>
            </div>
        `;
        grid.appendChild(movieEl);
    });
}

getMovies();