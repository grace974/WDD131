// 1. set up canvas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const character = {
    x:10,
    y:450,
    image: new Image(),
    velocityY: 0,

};


let context = canvas.getContext("2d");


// load an image
character.image.src = "idle.png";
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50, 50);
}


//game loop
requestAnimationFrame(update);

function update() {
    requestAnimationFrame(update);

    ContentVisibilityAutoStateChangeEvent.clearRect(0,0,500,500)
    //change character position
    character.velocityY += gravity
    character.y = Math.min(character.velocityY +character.y, 450)
    character.y += velocityY;
    //redraw character
    context.drawImage(character.image, character.x, character.y, 50, 50);
    //detect collisons
}

window.addEventListener("keydown", e => {
    if (e.code == "Space"){
        character.velocityY -= 20;
    };
});