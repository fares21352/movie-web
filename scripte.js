const movies = [
    { title: "Inception", year: 2010, poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg" },
    { title: "Interstellar", year: 2014, poster: "image.png" },
    { title: "The Dark Knight", year: 2008, poster: "image copy.png" },
];

const container = document.getElementById('movie-container');
movies.forEach(movie => {
    container.innerHTML += `
        <div class="movie-card">
            <img src="${movie.poster}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.year}</p>
        </div>
    `;
});
