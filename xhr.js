const inputSearch = document.getElementById('input-search');
const buttonSearch = document.querySelector('button.btn');
const API_KEY = 'a069875a'
const URL = 'https://www.omdbapi.com/?apikey=a069875a&s=incredibles'
const BASE_URL = 'https://www.omdbapi.com/'
const listResults = document.getElementById('lists');
let resultSearch;

function requestData(url, success, error){
    const xml = new XMLHttpRequest();
    
    xml.open('GET', url);
    xml.onload = () => {
        if(xml.status === 200){
            resultSearch = success(xml.responseText);
            const uiResult = resultSearch?.Search?.reduce((acc,current) =>
                `${acc}
                <div class="card mx-2 w-25">
                    <img src="${current.Poster}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${current.Title}</h5>
                        <p class="card-text">(${current.Year})</p>
                    </div>
                </div>
                `, ''
            );
            listResults.innerHTML = uiResult;
        } else {
            error();
        }
    };

    xml.send();
}

const success = (response) => JSON.parse(response);
const error = () => {alert('Gagal memproses data')};


buttonSearch.addEventListener('click', (e) => {
    let valueInput = inputSearch.value;
    console.log(valueInput);
    requestData(`${BASE_URL}?apikey=${API_KEY}&s=${valueInput}`,
        success, error
    );
});