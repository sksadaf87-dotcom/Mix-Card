// Full sequence of cards
const sequence = [
  "ah","4c","7s","4d","ac","10s","7d","jh","ks","10d",
  "8h","jc","kd","5h","8c","3s","2h","5c","6s","3d",
  "2c","9s","6d","qh","qs","9d","9h","qc","qd","6h",
  "9c","2s","3h","6c","5s","2d","3c","8s","5d","kh",
  "js","8d","10h","kc","jd","7h","10c","as","4h","7c",
  "4s","ad"
];  

let currentIndex = 0;
let isShuffling = false;
let shuffleInterval;

const cardImg = document.getElementById("card");

// Function to show card from sequence
function showCard(name) {
  cardImg.src = `Card/${name}.png`;
}

// Function to start shuffling
function startShuffle() {
  shuffleInterval = setInterval(() => {
    // Generate random card name
    const suits = ["h","d","c","s"];
    const ranks = ["a","2","3","4","5","6","7","8","9","10","j","q","k"];
    const randomRank = ranks[Math.floor(Math.random() * ranks.length)];
    const randomSuit = suits[Math.floor(Math.random() * suits.length)];
    cardImg.src = `Card/${randomRank}${randomSuit}.png`;
  }, 100); // fast shuffle speed
}

// Touch/Click event
document.body.addEventListener("click", () => {
  if (!isShuffling) {
    // Start shuffle
    isShuffling = true;
    startShuffle();
  } else {
    // Stop shuffle and show sequence card
    clearInterval(shuffleInterval);
    isShuffling = false;
    showCard(sequence[currentIndex]);
    currentIndex = (currentIndex + 1) % sequence.length;
  }
});
