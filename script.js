const accessibleButton = document.getElementById("accessibleButton");
const blockButton = document.getElementById("blockButton");

const playAgainButton = document.getElementById("playAgainButton");
const boostyButton = document.getElementById("boostyButton");

const cardMain = document.querySelector(".cardMain");
const mainBlockCard = document.getElementById("mainBlock");

const serviceImg = document.getElementById("servicesPlace");
const serviceName = document.getElementById("nameServices");

const cardMiddle = document.getElementById("cardMiddle");

const serviceImgMiddle = document.getElementById("servicesPlaceMiddle");
const serviceNameMiddle = document.getElementById("serviceNameMiddle");

const correctSound = new Audio("./audio/answer-correct.wav");
const wrongSound = new Audio("./audio/answer-wrong.wav");
const finishSound = new Audio("./audio/game-finished.wav");

const cardDeck = document.querySelector(".cardDeck");
let cardOffset = 1;

let canTouch = true;

let cards = []

const services = [
    {
        name: "telegram",
        image: "./images/telegram.svg",
        status: "block"
    },
    {
        name: "x",
        image: "./images/x.svg",
        status: "block"
    },
    {
        name: "linkedin",
        image: "./images/linkedin.svg",
        status: "block"
    },
    {
        name: "discord",
        image: "./images/discord.svg",
        status: "block"
    },
    {
        name: "signal",
        image: "./images/signal.svg",
        status: "block"
    },
    {
        name: "viber",
        image: "./images/viber.svg",
        status: "block"
    },
    {
        name: "snapchat",
        image: "./images/snapchat.svg",
        status: "block"
    },
    {
        name: "youtube",
        image: "./images/youtube.svg",
        status: "block"
    },
    {
        name: "tiktok",
        image: "./images/tiktok.svg",
        status: "block"
    },
    {
        name: "medium",
        image: "./images/medium.svg",
        status: "block"
    },
    {
        name: "soundcloud",
        image: "./images/soundcloud.svg",
        status: "block"
    },
    {
        name: "chess.com",
        image: "./images/chesscom.svg",
        status: "block"
    },
    {
        name: "roskomnadzor",
        image: "./images/rkn.svg",
        status: "available"
    },
    {
        name: "roblox",
        image: "./images/roblox.svg",
        status: "available"
    },
    {
        name: "max",
        image: "./images/max.svg",
        status: "available"
    },
    {
        name: "reddit",
        image: "./images/reddit.svg",
        status: "available"
    },
    {
        name: "twitch",
        image: "./images/twitch.svg",
        status: "available"
    },
    {
        name: "duolingo",
        image: "./images/duolingo.svg",
        status: "available"
    },
    {
        name: "figma",
        image: "./images/figma.svg",
        status: "available"
    },
    {
        name: "teamspeak",
        image: "./images/teamspeak.svg",
        status: "available"
    },
    {
        name: "pinterest",
        image: "./images/pinterest.svg",
        status: "available"
    },
    {
        name: "trello",
        image: "./images/trello.svg",
        status: "available"
    },
    {
        name: "faceit",
        image: "./images/faceit.svg",
        status: "available"
    },
    {
        name: "steam",
        image: "./images/steam.svg",
        status: "available"
    },
    {
        name: "github",
        image: "./images/github.svg",
        status: "available"
    },
] 

for(let i = 0; i < services.length; i++){
    const card = document.createElement("div");
    card.classList.add("card2");
    card.style.top = cardOffset + "px"

    cardDeck.appendChild(card);

    cardOffset += 1;

    cards.push(card);
}

let countService = 0;

const rightAnswer = document.getElementById("rightAnswer");

let points = 0;

rightAnswer.textContent = "правильных ответов " + points + "/25";

shuffle(services);

function shuffle(array){
    for(let i = array.length - 1 ; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

serviceName.textContent = services[countService].name;
serviceImg.src = services[countService].image;

accessibleButton.addEventListener("click",function(){
    if(canTouch){
        nextService("available");
    }
})

blockButton.addEventListener("click",function(){
    if(canTouch){
        nextService("block");
    }
})

function nextService(status){

    blockButton.disabled = true;
    accessibleButton.disabled = true;

    canTouch = false;

    if(status == services[countService].status){
        correctSound.currentTime = 0;
        correctSound.play();
        mainBlockCard.style.border = "2px solid #269B75";
        mainBlockCard.classList.add("rightAnim");

        points++;

        rightAnswer.textContent = "правильных ответов " + points + "/25";
    }
    else{
        wrongSound.currentTime = 0;
        wrongSound.play();
        mainBlockCard.style.border = "2px solid #C6535D";
        mainBlockCard.classList.add("wrongAnim");
    }

    setTimeout(function(){
        countService++;

        if(countService < services.length){
            serviceNameMiddle.textContent = services[countService].name;
            serviceImgMiddle.src = services[countService].image;
        }
        else{
            serviceImgMiddle.src = "./images/emoji.webp";
            serviceNameMiddle.textContent = "игра окончена!";
        }

        mainBlockCard.classList.remove("rightAnim");
        mainBlockCard.classList.remove("wrongAnim");

        cardMain.classList.add("slideCard");

    },700);

    setTimeout(function(){
        cards.pop().remove();

        cardMain.classList.remove("slideCard");
        cardMain.classList.add("showCard");

        if(countService < services.length){
            serviceName.textContent = services[countService].name;
            serviceImg.src = services[countService].image;
        }

        mainBlockCard.style.border = "2px solid #343D4D";
    }, 1000);

    setTimeout(function(){
        cardMain.classList.remove("showCard");

        canTouch = true;

        if(countService == services.length){
            serviceImg.src = "./images/emoji.webp";
            serviceName.textContent = "игра окончена!";
            
            finishSound.currentTime = 0;
            finishSound.play();

            setTimeout(function(){
            cardMiddle.remove();

            blockButton.style.display = "none";
            accessibleButton.style.display = "none";

            playAgainButton.style.display = "block";
            boostyButton.style.display = "block";
            }, 300)
        }
        blockButton.disabled = false;
        accessibleButton.disabled = false;
    }, 1300);
}

playAgainButton.addEventListener("click",function(){
    location.reload();
})

boostyButton.addEventListener("click",function(){
    window.open("https://boosty.to/amochannel/donate", "_blank");
})