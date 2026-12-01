const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

let songs = [];
let songIndex = 0;
let isPlaying = false;
let isShuffle = false;

// Pedimos la lista de canciones al servidor Node.js
fetch('/api/songs')
    .then(response => response.json())
    .then(data => {
        songs = data;

        if (songs.length > 0) {
            loadSong(songIndex);
        } else {
            title.textContent = "No hay canciones";
            artist.textContent = "Añade archivos en public/music";
        }
    })
    .catch(error => {
        console.error("Error al cargar canciones:", error);
        title.textContent = "Error al conectar";
        artist.textContent = "Revisa que el servidor esté encendido";
    });

function loadSong(index) {
    title.textContent = songs[index].name;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
    progress.value = 0;
}

function playSong() {
    if (songs.length === 0) return;
    audio.play();
    playBtn.innerHTML = "⏸";
    isPlaying = true;
}

function pauseSong() {
    audio.pause();
    playBtn.innerHTML = "▶";
    isPlaying = false;
}

function nextSong() {
    if (songs.length === 0) return;

    if (isShuffle) {
        let randomIndex = Math.floor(Math.random() * songs.length);
        while (randomIndex === songIndex && songs.length > 1) {
            randomIndex = Math.floor(Math.random() * songs.length);
        }
        songIndex = randomIndex;
    } else {
        songIndex = (songIndex + 1) % songs.length;
    }

    loadSong(songIndex);
    playSong();
}

function prevSong() {
    if (songs.length === 0) return;
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
}

playBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

audio.addEventListener("ended", nextSong);

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});
