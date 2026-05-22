// TMDB API Configuration
// Replace this with your actual TMDB API key from themoviedb.org
const API_KEY = 'YOUR_API_KEY_HERE'; 
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_URL = 'https://image.tmdb.org/t/p/original';

// API Endpoints
const API_URL = `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`;
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=`;

// DOM Elements
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-btn');
const moviesGrid = document.getElementById('movies-grid');
const sectionTitle = document.getElementById('section-title');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const noResults = document.getElementById('no-results');

// Modal Elements
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');
const modalContent = document.getElementById('modal-content');


const mockMovies = [
{
    id: 1,
    title: "Inception",
    release_date: "2010-07-15",
    vote_average: 8.8,
    poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    overview: "A thief enters dreams to steal secrets."
},

{
    id: 2,
    title: "Interstellar",
    release_date: "2014-11-05",
    vote_average: 8.6,
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    overview: "Explorers travel through a wormhole in space."
},

{
    id: 3,
    title: "The Dark Knight",
    release_date: "2008-07-16",
    vote_average: 8.5,
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    overview: "Batman battles the Joker in Gotham."
},

{
    id: 4,
    title: "Avatar: The Way of Water",
    release_date: "2022-12-14",
    vote_average: 7.7,
    poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    overview: "Jake Sully protects his family on Pandora."
},

{
    id: 5,
    title: "Spider-Man: No Way Home",
    release_date: "2021-12-15",
    vote_average: 8.0,
    poster_path: "/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    overview: "Spider-Man faces villains from other universes."
},

{
    id: 6,
    title: "Avengers: Endgame",
    release_date: "2019-04-24",
    vote_average: 8.3,
    poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    overview: "The Avengers try to reverse Thanos' snap."
},

{
    id: 7,
    title: "deadpool",
    release_date: "12 February 2016",
    vote_average: 7.6,
    poster_path: "/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
    overview: "A laborer rises in a smuggling syndicate."
},

{
    id: 8,
    title: "Joker",
    release_date: "2019-10-02",
    vote_average: 8.2,
    poster_path: "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    overview: "A failed comedian descends into madness."
},

{
    id: 9,
    title: "Titanic",
    release_date: "1997-11-18",
    vote_average: 7.9,
    poster_path: "/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    overview: "A romance blossoms aboard the Titanic."
},

{
    id: 10,
    title: "Oppenheimer",
    release_date: "2023-07-19",
    vote_average: 8.4,
    poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    overview: "The story of J. Robert Oppenheimer."
},

{
    id: 11,
    title: "Doctor Strange",
    release_date: "2016-10-25",
    vote_average: 7.5,
    poster_path: "/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    overview: "A surgeon discovers magical dimensions."
},

{
    id: 12,
    title: "Black Panther",
    release_date: "2018-02-13",
    vote_average: 7.4,
    poster_path: "/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    overview: "T'Challa becomes king of Wakanda."
},

{
    id: 13,
    title: "Frozen",
    release_date: "2013-11-20",
    vote_average: 7.3,
    poster_path: "/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
    overview: "Two sisters save their kingdom from eternal winter."
},

{
    id: 14,
    title: "The Matrix",
    release_date: "1999-03-30",
    vote_average: 8.1,
    poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    overview: "A hacker discovers reality is a simulation."
},

{
    id: 15,
    title: "Iron Man",
    release_date: "2008-04-30",
    vote_average: 7.6,
    poster_path: "/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    overview: "Tony Stark builds the Iron Man suit."
},

{
    id: 16,
    title: "John Wick",
    release_date: "2014-10-22",
    vote_average: 7.4,
    poster_path: "/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    overview: "A retired hitman seeks revenge."
},

{
    id: 17,
    title: "Bahubali: The Beginning",
    release_date: "2015-07-10",
    vote_average: 7.5,
    poster_path: "/9BAjt8nSSms62uOVYn1t3C3dVto.jpg",
    overview: "A young man learns about his royal heritage."
},

{
    id: 18,
    title: "RRR",
    release_date: "2022-03-24",
    vote_average: 7.8,
    poster_path: "/ljHwtofNbn640S5aH7Tm9Bsdy6J.jpg",
    overview: "Two revolutionaries fight against British rule."
},

{
    id: 19,
    title: "KGF Chapter 1",
    release_date: "2018-12-20",
    vote_average: 7.4,
    poster_path: "/ltHlJwvxKv7d0ooCiKSAvfwV9tX.jpg",
    overview: "Rocky rises through the underworld."
},

{
    id: 20,
    title: "Dune",
    release_date: "2021-09-15",
    vote_average: 8.0,
    poster_path: "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    overview: "Paul Atreides journeys to Arrakis."
}
];
// Initialize App
function init() {
    getMovies(API_URL);
}

// Fetch Movies
async function getMovies(url) {
    showLoader();
    try {
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            console.warn("Using mock data. Please provide a TMDB API key to see live data.");
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));
            showMovies(mockMovies);
            return;
        }

        const res = await fetch(url);
        const data = await res.json();

        if (data.success === false) {
            throw new Error(data.status_message || "Failed to fetch movies.");
        }

        if (data.results.length === 0) {
            showNoResults();
        } else {
            showMovies(data.results);
        }
    } catch (error) {
        console.error('Error fetching movies:', error);
        showError(error.message);
    }
}

// Render Movies
function showMovies(movies) {
    hideLoader();
    moviesGrid.innerHTML = '';

    movies.forEach(movie => {
        const { id, title, poster_path, vote_average, release_date } = movie;
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        
        // Handle missing posters
        const posterSrc = poster_path 
            ? `https://image.tmdb.org/t/p/w500${poster_path}` 
            : 'https://via.placeholder.com/500x750/2a3b52/ffffff?text=No+Poster';

        const year = release_date ? release_date.split('-')[0] : 'N/A';
        const rating = vote_average ? vote_average.toFixed(1) : 'NR';

        movieEl.innerHTML = `
            <div class="poster-wrapper">
                <img src="${posterSrc}" alt="${title}" class="movie-poster" loading="lazy">
                <div class="movie-rating-badge">
                    <i class="fa-solid fa-star"></i> ${rating}
                </div>
                <div class="movie-overlay">
                    <button class="view-details-btn">View Details</button>
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title" title="${title}">${title}</h3>
                <span class="movie-year">${year}</span>
            </div>
        `;

        movieEl.addEventListener('click', () => openModal(movie));
        moviesGrid.appendChild(movieEl);
    });
}

// Modal Logic
async function openModal(movie) {
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    modalOverlay.classList.add('active');
    
    // Show loading state in modal
    modalContent.innerHTML = `<div class="loader" style="display:flex"><div class="spinner"></div></div>`;
    
    try {
        let movieDetails = movie;
        
        // If API key is provided, fetch full details for runtime, genres, etc.
        if (API_KEY !== 'YOUR_API_KEY_HERE') {
            const res = await fetch(`${BASE_URL}/movie/${movie.id}?api_key=${API_KEY}`);
            if(res.ok) {
                movieDetails = await res.json();
            }
        }
        
        renderModalContent(movieDetails);
    } catch (error) {
        console.error("Error fetching movie details", error);
        renderModalContent(movie); // Fallback to basic info
    }
}

function renderModalContent(movie) {
    const { title, poster_path, vote_average, release_date, overview, genres, runtime, tagline } = movie;
    
    const posterSrc = poster_path 
        ? `https://image.tmdb.org/t/p/w500${poster_path}` 
        : 'https://via.placeholder.com/500x750/2a3b52/ffffff?text=No+Poster';
        
    const rating = vote_average ? vote_average.toFixed(1) : 'NR';
    const year = release_date ? release_date.split('-')[0] : 'Unknown';
    const time = runtime ? `${Math.floor(runtime/60)}h ${runtime%60}m` : 'N/A';
    
    let genresHtml = '';
    if (genres && genres.length > 0) {
        genresHtml = `<div class="modal-genres">
            ${genres.map(g => `<span class="genre-tag">${g.name}</span>`).join('')}
        </div>`;
    }

    modalContent.innerHTML = `
        <div class="modal-content-layout">
            <img src="${posterSrc}" alt="${title}" class="modal-poster">
            <div class="modal-info">
                <h2 class="modal-title">${title}</h2>
                ${tagline ? `<p class="modal-tagline">"${tagline}"</p>` : ''}
                
                <div class="modal-meta">
                    <span class="meta-item rating"><i class="fa-solid fa-star"></i> ${rating} / 10</span>
                    <span class="meta-item"><i class="fa-regular fa-calendar"></i> ${year}</span>
                    <span class="meta-item"><i class="fa-regular fa-clock"></i> ${time}</span>
                </div>
                
                ${genresHtml}
                
                <div class="modal-overview">
                    <h3>Overview</h3>
                    <p>${overview || 'No overview available for this movie.'}</p>
                </div>
            </div>
        </div>
    `;
}

function closeModalHandler() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
        modalContent.innerHTML = '';
    }, 300); // Clear content after animation
}

closeModal.addEventListener('click', closeModalHandler);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModalHandler();
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModalHandler();
    }
});

// Search functionality with Debounce
let searchTimeout;

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.trim();
    
    if (searchTerm.length > 0) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }

    clearTimeout(searchTimeout);
    
    searchTimeout = setTimeout(() => {
        if (searchTerm && searchTerm !== '') {
            sectionTitle.innerText = `Search Results for "${searchTerm}"`;
            
            if (API_KEY === 'YOUR_API_KEY_HERE') {
                // Mock search
                showLoader();
                setTimeout(() => {
                    const filtered = mockMovies.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()));
                    if (filtered.length > 0) {
                        showMovies(filtered);
                    } else {
                        showNoResults();
                    }
                }, 500);
            } else {
                getMovies(SEARCH_URL + searchTerm);
            }
        } else {
            sectionTitle.innerText = 'Trending Now';
            init();
        }
    }, 500); // 500ms debounce
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    sectionTitle.innerText = 'Trending Now';
    init();
});

// UI States
function showLoader() {
    loader.style.display = 'flex';
    moviesGrid.innerHTML = '';
    errorMessage.style.display = 'none';
    noResults.style.display = 'none';
}

function hideLoader() {
    loader.style.display = 'none';
}

function showError(msg) {
    hideLoader();
    errorMessage.style.display = 'block';
    if(msg.includes('Invalid API key')) {
        errorText.innerHTML = "Invalid API Key. Please enter a valid TMDB API key in <code>script.js</code>.";
    } else {
        errorText.innerText = msg;
    }
}

function showNoResults() {
    hideLoader();
    noResults.style.display = 'block';
}

// Start App
init();
