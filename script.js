//declaring variables for the game
let randomNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

const guess = document.getElementById('guess');
const submit= document.getElementById('submit');
const hint = document.getElementById('hint');
const attemptsText = document.getElementById('Attempts');

//event listener for the submit button
submit.addEventListener('click', checkGuess);

//function 
   function checkGuess() {
    const userValue = Number(guess.value);
    attempts++;
if (userValue === randomNumber){
    hint.textContent = "congratulations you guessed it yayyyy!";

}else if(userValue < randomNumber){
   hint.textContent =  "too low, try again";
}else {hint.textContent = "too high, try again";}

attemptsText.textContent = 'Attempts' + attempts;

}

function resetGame(){
    location.reload();
}