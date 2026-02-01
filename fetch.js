const BASE_URL = 'https://www.omdbapi.com/?apikey=a069875a';

const buttonSearch = document.getElementById('button-search');

buttonSearch.addEventListener('click', function () {
    const inputSearch = document.getElementById('input-search');
    const valueInputSearch = inputSearch.value;
    
    fetch(`${BASE_URL}&s=${valueInputSearch}`)
        .then(response => response.json())
        .then(response => {
            const dataMovies = response.Search;
            let displayMovies = dataMovies.reduce((acc,{Poster, Title, Year, Type, imdbID}) => 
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

            //menambahkan event saat tombol detail diklik
            const buttonsDetail = document.querySelectorAll('.btn-detail');
            buttonsDetail.forEach(b => {
                b.addEventListener('click', function(){
                    const dataIMDB = b.getAttribute('data-id');
                    fetch(`${BASE_URL}&i=${dataIMDB}`)
                        .then(response => response.json())
                        .then(response => {
                            const modalDetail = document.getElementById('container-value-detail');
                            const imageDetail = document.getElementById('container-image-detail');
                            modalDetail.innerHTML = `
                                <div>
                                    <ul class="list-group">
                                        <li class="list-group-item"><span class="fw-bold">Judul</span>: ${response.Title}</li>
                                        <li class="list-group-item"><span class="fw-bold">Year</span>: ${response.Year}</li>
                                        <li class="list-group-item"><span class="fw-bold">Rating</span>: ${response.imdbRating}</li>
                                        <li class="list-group-item"><span class="fw-bold">Durasi</span>: ${response.Runtime}</li>
                                        <li class="list-group-item"><span class="fw-bold">Sinopsis</span>: ${response.Plot}</li>
                                    </ul>
                                </div>
                            `;
                            imageDetail.innerHTML = `<img src="${response.Poster}" alt="image">`;
                        })
                });
            });
        });
});

