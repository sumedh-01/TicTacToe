let boxes = document.querySelectorAll(".box");
let restartbtn = document.querySelector("#restartbtn");
let newGameBtn = document.querySelector(".newGameBtn");
let msgContainer = document.querySelector(".msg-container");
let winningmsg = document.querySelector("#winningmsg");

let turnO = true; //PlayerX, PlayerO
let count = 0; //To Track Draw

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const restartGame = () => {
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO) {
            box.innerText = "O";
            box.style.color = "#2E294E";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "#D7263D";
            turnO = true;
        };
        box.disabled = true;
        count++;

        let isWinner = checkWinner();
        if(count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

const gameDraw = () => {
    winningmsg.innerText = `Game Draw! 😥`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    };
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.style.color = "";
    };
};

const showWinner = (winner) =>{
    winningmsg.innerText = (`Congratulations 🤩, The Winner is ${winner} 😎`);
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val !="" && pos2Val !="" && pos3Val !="") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true;
            };
        };

    };

};

newGameBtn.addEventListener("click", restartGame);
restartbtn.addEventListener("click", restartGame);