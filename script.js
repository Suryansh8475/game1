let boxes = document.querySelectorAll(".box");
let win = document.querySelector(".msg-win");
let reset = document.querySelector(".Reset-btn");
let oWIn = document.querySelector(".O-win");
let xWin = document.querySelector(".X-win");

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
    [6, 4, 2]
];

let turn0 = true;

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if (turn0) {
            box.innerText = 'O';
            turn0 = false;
        } else {
            box.innerText = 'X';
            turn0 = true;
        }
        box.disabled = true;
        checkwinner();
    });
});

let msg = (winner) => {
    win.innerHTML = `Winner is ${winner}`;
};

let disableBtn = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const checkwinner = () => {
    let winnerFound = false;

    for (const pattern of winPattern) {
        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3 = boxes[pattern[2]].innerText;

        if (posVal1 !== '' && posVal2 !== '' && posVal3 !== '') {
            if (posVal1 === posVal2 && posVal2 === posVal3) {
                disableBtn();
                msg(posVal1);

                // ✅ update scoreboard only when a winner is found
                if (posVal1 === 'O') {
                    oWIn.innerText = Number(oWIn.innerText || 0) + 1;
                } else {
                    xWin.innerText = Number(xWin.innerText || 0) + 1;
                }

                winnerFound = true;
                break;
            }
        }
    }

    // If all boxes filled and no winner → Draw
    if (!winnerFound) {
        let filled = [...boxes].every(box => box.innerText !== '');
        if (filled) {
            win.innerHTML = "It's a Draw!";
        }
    }
};



reset.addEventListener('click', () => {
    boxes.forEach((box) => {
        box.innerText = '';
        box.disabled = false;
    });
    win.innerHTML = '';
    turn0 = true;
});
