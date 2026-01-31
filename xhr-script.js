//coba natural (awam) dulu ya ini

// console.log('1. Proses dimulai');

// const xhr = new XMLHttpRequest();

// console.log('2. Mengirim request...');
// xhr.open('GET', 'https://dog.ceo/api/breeds/image/random');
// xhr.send();

// const data = xhr.status; 
// console.log(data); //akan bernilai nol karena permintaannya belum selesai dijalankan

// console.log('Ini di bawahnya get data');

// console.log('3. SELESAI');

//SOLUSI: coba pakai callback
// console.log('1. Proses dimulai');

// const xhr = new XMLHttpRequest();

// console.log('2. Mengirim request...');
// xhr.open('GET', 'https://dog.ceo/api/breeds/image/random');
// xhr.send();

// setTimeout(() => {
//     const data = xhr.status; 
//     console.log(data); //akan bernilai 200 dan muncul setelah poin 3
// },1000);

// console.log('Ini di bawahnya get data');

// console.log('3. SELESAI');
// console.log(xhr);

let results;
function requestAPI(url, success, error) {
    const xhr = new XMLHttpRequest();
    
    xhr.open('GET', url);

    xhr.onload = () => {
        if(xhr.status === 200) {
            results = success(xhr.responseText);
        } else {
            error()
        }
    }

    xhr.send();
}

console.log('1. Proses dimulai...');
console.log('2. Meminta data...');
requestAPI('https://dog.ceo/api/breeds/image/random',
    (result) => {
        const data = JSON.parse(result);
        console.log('Berhasil mendapatkan data');
        return data;
    },
    () => { console.log('Gagal memperoleh data') }
);
console.log('3. Memproses data...');