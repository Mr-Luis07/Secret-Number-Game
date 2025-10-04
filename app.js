let listnum=[];
let nummax=10;
let paragrafo=document.querySelector('p');
paragrafo.innerHTML='Choose a number between 1 and 10!';
let secretnum =numdefault();
let attempts=1; //variable for count number of attempts 


function ExhibTextInTheScree(tag, text){
    let camp=document.querySelector(tag);
    camp.innerHTML=text;
    responsiveVoice.speak(text, 'US English Female', {rate:1.1});
}

function firstmessage(){
    ExhibTextInTheScree('h1','The secret Number');
    ExhibTextInTheScree('p','Choose a number between 1 and 10');
}
firstmessage();


function verificarChute(){
    let chute=document.querySelector('input').value;

    if(chute==secretnum){
        ExhibTextInTheScree('h1','You Win!');
        let wordtry= attempts > 1 ? 'attempts' : 'attempt'; //condition for word with two characteristics
        let messagetry=`You found the secret Number with ${attempts} ${wordtry}!`; // to buil the final message
        ExhibTextInTheScree('p', messagetry); //printing the final message

        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute>secretnum){
            ExhibTextInTheScree('p',`The secret number is lower than ${chute}`);
        }else{
            ExhibTextInTheScree('p',`The secret number is higher than ${chute}`);
        }
    }
    attempts++;
    cleancamp();
}
//used to return a default number
function numdefault(){
   let numchoosed= parseInt(Math.random()*nummax+1);
   quanelemet=listnum.length;
   if(quanelemet==nummax){
    listnum=[];
   }
   if (listnum.includes(numchoosed)){
    return numdefault();
   }else{
    listnum.push(numchoosed);
    console.log(listnum);
    return numchoosed;
   }

}

function cleancamp(){
    chute=document.querySelector('input');
    chute.value='';
}

function resetgame(){
    secretnum=numdefault();
    cleancamp();
    attempts=1;
    firstmessage();
    document.getElementById('reiniciar').setAttribute('disabled',true);

}