// Written with the assistance of Google Gemini

let songs;
let genreColors = {
    rock: "crimson",
    indie_pop: "royalblue",
    j_pop: "mediumvioletred",
    alt_rock: "seagreen",
    punk_rock: "darkorange"
};

// ------------------
// LOAD JSON HELPER
async function loadJSON(url) {
    let response = await fetch(url);
    return await response.json();
}

// ------------------
// SETUP
async function setup() {
    songs = await loadJSON("songs.json");

    for (let i = 0; i < songs.length; i++) {
        makeSongCard(songs[i]);
    }
}

setup();

// ------------------
// GENERATE A SONG CARD + SQUIGGLE
function makeSongCard(song) {
    let songsSection = document.querySelector("#songs");
    let card = document.createElement("div");
    card.classList.add("card");

    let cleanTitle = song.title.replaceAll("_", " ");
    let cleanArtist = song.artist.replaceAll("_", " ");

    card.innerHTML = `
        <h2>${cleanTitle}</h2>
        <p>${cleanArtist}, ${song.length}s, ${song.genre}</p>
    `;

    let canvas = document.createElement("canvas");
    card.appendChild(canvas);
    songsSection.appendChild(card);

    canvas.width = card.clientWidth - 28;
    canvas.height = 120;

    drawSquiggle(canvas, song.length, song.genre);
}

// ------------------
// WALKER SQUIGGLE DRAWER (KEPT INSIDE CANVAS)
function drawSquiggle(canvas, length, genre) {
    let ctx = canvas.getContext("2d");
    let pad = 16;

    let x = canvas.width / 2;
    let y = canvas.height / 2;
    let angle = Math.random() * Math.PI * 2;
    let steps = Math.floor(length / 2);

    ctx.strokeStyle = genreColors[genre] || "black";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(x, y);

    for (let i = 0; i < steps; i++) {
        let turnAmount = length > 260 ? 0.35 : 0.2;
        angle += (Math.random() - 0.5) * turnAmount;

        let pullX = (canvas.width / 2 - x) * 0.015;
        let pullY = (canvas.height / 2 - y) * 0.015;

        x += Math.cos(angle) * 2.5 + pullX;
        y += Math.sin(angle) * 2.5 + pullY;

        if (x < pad) {
            x = pad;
            angle = 0;
        } else if (x > canvas.width - pad) {
            x = canvas.width - pad;
            angle = Math.PI;
        }

        if (y < pad) {
            y = pad;
            angle = Math.PI / 2;
        } else if (y > canvas.height - pad) {
            y = canvas.height - pad;
            angle = -Math.PI / 2;
        }

        ctx.lineTo(x, y);
    }

    ctx.stroke();
}

// ------------------
// CREATE GENRE FILTER
function createGenreFilter(genreFilter) {
    document.querySelector(`[data-genre="${genreFilter}"]`).addEventListener("click", function(event) {
        let selectedGenre = event.target.getAttribute("data-genre");
        let songsSection = document.querySelector("#songs");
        songsSection.innerHTML = "";

        for (let i = 0; i < songs.length; i++) {
            let song = songs[i];
            if (song.genre === selectedGenre || selectedGenre === "All") {
                makeSongCard(song);
            }
        }

        let filters = document.querySelectorAll(".filter");
        styleFilters(filters, selectedGenre);
    });
}

// ------------------
// FILTERS
createGenreFilter("All");
createGenreFilter("rock");
createGenreFilter("indie_pop");
createGenreFilter("j_pop");
createGenreFilter("alt_rock");
createGenreFilter("punk_rock");

// ------------------
// STYLE FILTERS
function styleFilters(filters, selected) {
    for (let i = 0; i < filters.length; i++) {
        let filter = filters[i];
        if (filter.getAttribute("data-genre") === selected) {
            filter.classList.add("selected");
        } else {
            filter.classList.remove("selected");
        }
    }
}