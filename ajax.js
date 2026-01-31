const BASE_URL = 'https://www.omdbapi.com/?apikey=a069875a'

function searchMovies(){
    const valueInputSearch = $("#input-search").val();
    const url = `${BASE_URL}&s=${valueInputSearch}`;
    
    $('#lists').html(`<p class='text-center'>Sedang mencari...</p></p>`);

    $.ajax({
        url: url,
        type: 'GET',
        dataType: 'JSON'
    }).done(response => {
            console.log(response);
            const results = response.Search || '';
            let display;
            if(results){
                display = results.reduce((acc, {Title, Year, Poster, Type, imdbID}) => (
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
                    `
                ),'');
            } else {
                display = '<p class="text-center">Tidak ditemukan film yang cocok</p>'
            }
    
            $('#lists').html(display);

            $('.btn-detail').on('click', function() {
                const id = $(this).attr('data-id');
                showDetailsById(id);
            });
    }) 
}

$("#button-search").on("click", () => {
    searchMovies();
});

$("#input-search").on("keyup", (e) => {
    if(e.key === 'Enter'){
        searchMovies();
    }
})

function showDetailsById(id) {
    $.ajax({
        url: `${BASE_URL}&i=${id}`,
    }).done(response => {
        $('#container-value-detail').html(`
            <div>
                <ul class="list-group">
                    <li class="list-group-item"><span class="fw-bold">Judul</span>: ${response.Title}</li>
                    <li class="list-group-item"><span class="fw-bold">Year</span>: ${response.Year}</li>
                    <li class="list-group-item"><span class="fw-bold">Rating</span>: ${response.imdbRating}</li>
                    <li class="list-group-item"><span class="fw-bold">Durasi</span>: ${response.Runtime}</li>
                    <li class="list-group-item"><span class="fw-bold">Sinopsis</span>: ${response.Plot}</li>
                </ul>
            </div>`);
        $('#container-image-detail').html(`<img src="${response.Poster}" alt="image">`);
    });
}