const audioPlayer = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeControl = document.getElementById("volumeControl");
const songList = document.getElementById("songList");

// Playlist
let songs = [
  { name: "Mezmure 1", file: "songs/song1.mp3" },
  { name: "Mezmure 2", file: "songs/song2.mp3" },
  { name: "Mezmure 3", file: "songs/song3.mp3" },
    { name: "Mezmure 4", file: "songs/song4.mp3" },
    { name: "Mezmure 5", file: "songs/song5.mp3" },
    { name: "Mezmure 6", file: "songs/song6.mp3" },
    { name: "Mezmure 7", file: "songs/song7.mp3" },
    { name: "Mezmure 8", file: "songs/song8.mp3" },
    { name: "befkr lezemilih", file: "songs/song9.mp3" },
    { name: "anchy bicha", file: "songs/song10.mp3" }
    
];

let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;

// Load playlist
songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.name;
  li.addEventListener("click", () => loadSong(index));
  songList.appendChild(li);
});

function loadSong(index) {
  currentSongIndex = index;
  audioPlayer.src = songs[index].file;
  playSong();
}

function playSong() {
  audioPlayer.play();
  isPlaying = true;
  playPauseBtn.textContent = "⏸ Pause";
}

function pauseSong() {
  audioPlayer.pause();
  isPlaying = false;
  playPauseBtn.textContent = "▶ Play";
}

playPauseBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
});

nextBtn.addEventListener("click", () => {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
  }
  loadSong(currentSongIndex);
});

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.background = isShuffle ? "green" : "#333";
});

// Progress bar
audioPlayer.addEventListener("timeupdate", () => {
  const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  progressBar.value = progress || 0;

  let currentMinutes = Math.floor(audioPlayer.currentTime / 60);
  let currentSeconds = Math.floor(audioPlayer.currentTime % 60);
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, "0")}`;

  let durationMinutes = Math.floor(audioPlayer.duration / 60);
  let durationSeconds = Math.floor(audioPlayer.duration % 60);
  durationEl.textContent = `${durationMinutes}:${durationSeconds.toString().padStart(2, "0")}`;
});

progressBar.addEventListener("input", () => {
  audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
});

// Volume control
volumeControl.addEventListener("input", () => {
  audioPlayer.volume = volumeControl.value;
});

// Autoplay next song
audioPlayer.addEventListener("ended", () => {
  nextBtn.click();
});

// Load first song initially
loadSong(currentSongIndex);
