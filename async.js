const BASE_URL = 'https://www.omdbapi.com/?apikey=a069875a';

const buttonSearch = document.getElementById('button-search');

// Event Handler saat button Search diklik
buttonSearch.addEventListener('click', async function () {
    const inputSearch = document.getElementById('input-search');
    const valueInputSearch = inputSearch.value;

    const movies = await getMovies(valueInputSearch);
    displayUIMovies(movies);
});

function getMovies(input) {
    return fetch(`${BASE_URL}&s=${input}`)
                .then(response => response.json())
                .then(response => response.Search);
}

function displayUIMovies(movies) {
    let displayMovies = movies.reduce((acc,{Poster, Title, Year, Type, imdbID}) => 
        `${acc}
        <div class="col-3 py-2">
            <div class="card">
                <img src="${Poster}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${Title}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">
                        (${Year}) 
                        <span class="badge text-bg-${Type === 'movie' ? 'success' : 'warning'}">${Type}</span>
                    </h6>
                    <button class="btn btn-primary btn-detail" data-id=${imdbID} data-bs-toggle="modal" data-bs-target="#detail-modal" >Detail</button>
                </div>
            </div>
        </div>
    `, ''
    )
    const lists = document.getElementById('lists');
    lists.innerHTML = displayMovies;
}

// Event handler saat tombol Detail diklik
// Lewat event binding (pendelegasian event)
// Agar saat film-film muncul langsung dapat event handler di bagian buttonnya
document.body.addEventListener('click', async function(e) {
    if(e.target.classList.contains('btn-detail')) {
        const imdbId = e.target.getAttribute('data-id');
        const detail = await getDetail(imdbId);
        displayUIDetail(detail);
    }
})

function getDetail(id) {
    return fetch(`${BASE_URL}&i=${id}`)
                .then(response => response.json())
                .then(response => response);
}

function displayUIDetail(detail) {
    const modalDetail = document.getElementById('container-value-detail');
    const imageDetail = document.getElementById('container-image-detail');
    modalDetail.innerHTML = `
        <div>
            <ul class="list-group">
                <li class="list-group-item"><span class="fw-bold">Judul</span>: ${detail.Title}</li>
                <li class="list-group-item"><span class="fw-bold">Year</span>: ${detail.Year}</li>
                <li class="list-group-item"><span class="fw-bold">Rating</span>: ${detail.imdbRating}</li>
                <li class="list-group-item"><span class="fw-bold">Durasi</span>: ${detail.Runtime}</li>
                <li class="list-group-item"><span class="fw-bold">Sinopsis</span>: ${detail.Plot}</li>
            </ul>
        </div>
    `;
    imageDetail.innerHTML = `<img src="${detail.Poster}" alt="image">`;
}