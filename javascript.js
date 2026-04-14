// Music database (simple object)
const musicData = {
    happy: {
        bollywood: ["pehli dafa", "tera hone laga hun"],
        pop: ["Shake It Off", "Happy - Pharrell Williams"],
        rock: ["Don't Stop Me Now", "Highway to Hell"]
    },
    sad: {
        bollywood: ["Tum Hi Ho", "Channa Mereya"],
        pop: ["Someone Like You", "Let Her Go"],
        rock: ["Fix You", "Creep"]
    },
    energetic: {
        bollywood: ["Malhari", "shambo"],
        pop: ["Uptown Funk", "Can't Stop the Feeling"],
        rock: ["Eye of the Tiger", "Thunderstruck"]
    },
    relaxed: {
        bollywood: ["Raabta", "Agar Tum Saath Ho"],
        pop: ["Perfect", "Stay With Me"],
        rock: ["Wish You Were Here", "Hotel California"]
    }
    
};


//console.log(musicData.sad.pop[1]); // Output: "Let Her Go"


// DOM elements
const moodSelect = document.getElementById("mood");
const genreSelect = document.getElementById("genre");
const recommendBtn = document.getElementById("recommendBtn");
const resultDiv = document.getElementById("result");

// Event Listener
recommendBtn.addEventListener("click", function() {
    const mood = moodSelect.value;
    const genre = genreSelect.value;

    const recommendations = musicData[mood][genre];

    // Random song selection
    const randomIndex = Math.floor(Math.random() * recommendations.length);
    const song = recommendations[randomIndex];

    resultDiv.innerHTML = `Recommended Song: ${song}`;
});