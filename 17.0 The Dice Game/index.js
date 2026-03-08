
let imgElement1 = document.querySelector('.img1');
let randomNumber1 = Math.floor(Math.random() * 6) + 1;
imgElement1.src = `images/dice${randomNumber1}.png`;

let imgElement2 = document.querySelector('.img2');
let randomNumber2 = Math.floor(Math.random() * 6) + 1;
imgElement2.src = `images/dice${randomNumber2}.png`;

let text = document.querySelector('h1');


// draw, player 1 wins, player 2 wins

if (randomNumber1 > randomNumber2) {
    text.innerHTML = 'Player 1 Wins!';
} else if (randomNumber1 < randomNumber2) {
    text.innerHTML = 'Player 2 Wins!';
} else {
    text.innerHTML = 'Draw!';
}



