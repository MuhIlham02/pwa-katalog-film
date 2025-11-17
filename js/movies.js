// Data film statis
const movies = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        rating: "9.3/10",
        icon: "⭐"
    },
    {
        id: 2,
        title: "The Godfather",
        year: 1972,
        genre: "Crime, Drama",
        rating: "9.2/10",
        icon: "👑"
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genre: "Action, Crime",
        rating: "9.0/10",
        icon: "🦇"
    },
    {
        id: 4,
        title: "Pulp Fiction",
        year: 1994,
        genre: "Crime, Drama",
        rating: "8.9/10",
        icon: "🎭"
    },
    {
        id: 5,
        title: "Forrest Gump",
        year: 1994,
        genre: "Drama, Romance",
        rating: "8.8/10",
        icon: "🏃"
    },
    {
        id: 6,
        title: "Inception",
        year: 2010,
        genre: "Action, Sci-Fi",
        rating: "8.8/10",
        icon: "💭"
    },
    {
        id: 7,
        title: "The Matrix",
        year: 1999,
        genre: "Action, Sci-Fi",
        rating: "8.7/10",
        icon: "🕶️"
    },
    {
        id: 8,
        title: "Interstellar",
        year: 2014,
        genre: "Adventure, Sci-Fi",
        rating: "8.7/10",
        icon: "🚀"
    },
    {
        id: 9,
        title: "The Lord of the Rings",
        year: 2001,
        genre: "Adventure, Fantasy",
        rating: "8.9/10",
        icon: "💍"
    },
    {
        id: 10,
        title: "Avengers: Endgame",
        year: 2019,
        genre: "Action, Sci-Fi",
        rating: "8.4/10",
        icon: "🦸"
    },
    {
        id: 11,
        title: "Parasite",
        year: 2019,
        genre: "Drama, Thriller",
        rating: "8.5/10",
        icon: "🏠"
    },
    {
        id: 12,
        title: "Joker",
        year: 2019,
        genre: "Crime, Drama",
        rating: "8.4/10",
        icon: "🃏"
    }
];

// Fungsi untuk menampilkan film
function displayMovies() {
    const moviesGrid = document.getElementById('moviesGrid');
    
    if (!moviesGrid) return;
    
    moviesGrid.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        movieCard.innerHTML = `
            <div class="movie-poster">
                <span style="font-size: 5rem;">${movie.icon}</span>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-year">${movie.year}</p>
                <p class="movie-genre">${movie.genre}</p>
                <p class="movie-rating">⭐ ${movie.rating}</p>
            </div>
        `;
        
        moviesGrid.appendChild(movieCard);
    });
}

// Jalankan fungsi saat halaman dimuat
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', displayMovies);
} else {
    displayMovies();
}