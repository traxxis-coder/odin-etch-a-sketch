function generateGrid(squaresOneLine) {
    const grid = document.querySelector("#container");
    const gridWidth = grid.offsetWidth;
    while (grid.firstChild) {
        grid.removeChild(grid.lastChild);
    };
    for (let i = 0; i < squaresOneLine * squaresOneLine; i++) {
        const square = document.createElement("div");
        square.classList.add("default");
        square.style.width = `${gridWidth / squaresOneLine}px`;
        square.style.height = square.style.width;
        grid.appendChild(square);
    };
    const squares = document.querySelectorAll(".default");
    squares.forEach((square) => {
        square.addEventListener("mouseenter", () => {
            square.classList.add("modified");
        });
});
};



const scaleBtn = document.querySelector("#scale");
scaleBtn.addEventListener("click", () => {
    scale = prompt("Choose a number between 1 and 100 to change the number of squares per line:", "16");
    if (1 <= scale && scale <= 100) {
        generateGrid(scale);
    } else {
        alert("Invalid input. Try again.");
    };
});

generateGrid(16);