'use strict';
/*
console.log(document.querySelector(`.message`).textContent);
document.querySelector(`.message`).textContent = ` not correct number !`
console.log(document.querySelector(`.message`).textContent);
document.querySelector(`.number`).textContent = 19;
document.querySelector(`.score`).textContent = 99;
document.querySelector(`.guess`).value = 100;
console.log(document.querySelector(`.guess`).value);
*/
const secretNumber = Math.trunc(Math.random()*20 ) +1 ;
let score = 20;


document.querySelector(`.check`).addEventListener(`click`, function(){
    const guess =Number(document.querySelector(`.guess`).value);
    console.log(guess,typeof guess); 
    //when the input is empty
    if (!guess){
        document.querySelector(`.message`).textContent = `No number!`;
 }
 //when player wins
     else if  (guess === secretNumber){
           document.querySelector('.message').textContent = 'correct Number';
           document.querySelector('.number').textContent = secretNumber;

           document.querySelector('body').style.background = 'green';
           //document.body.style.background = 'green';
           document.querySelector('.number').style.width = '30rem';
          
        }
        //when  guess is too high 
    else if(guess > secretNumber){
        if(score > 1){
              document.querySelector('.message').textContent = 'Number is too high';
        score--;
        document.querySelector('.score').textContent = score;
        }
        else{
            document.querySelector('.message').textContent = 'You lost the game';
             document.querySelector('.score').textContent = 0;
        }
      
    }
    //when guess is too
    else if(guess < secretNumber){
        if(score > 1){
       document.querySelector('.message').textContent = 'Number is too low';
        score--;
        document.querySelector('.score').textContent = score;
        }
        else{
            document.querySelector('.message').textContent = 'You lost the game';
             document.querySelector('.score').textContent = 0;
        }
    }
        
});
/*
const myCode = document.querySelector(`.check`);

myCode.addEventListener(`click`, function() {
    console.log(`the checkbutton was clicked`)
});*/
