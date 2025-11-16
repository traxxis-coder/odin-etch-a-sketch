function generateGrid(squaresOneLine) {
    const grid = document.querySelector("#container");
    const gridWidth = grid.offsetWidth;
    while (grid.firstChild) {
        grid.removeChild(grid.lastChild);
    };
    for (let i = 0; i < squaresOneLine * squaresOneLine; i++) {
        const square = document.createElement("div");
        square.classList.add("square")
        square.style.backgroundColor = "rgba(0, 0, 0, 0)";
        square.style.width = `${gridWidth / squaresOneLine}px`;
        square.style.height = square.style.width;
        grid.appendChild(square);
    };
    const squares = document.querySelectorAll(".square");
    squares.forEach((square) => {
        square.addEventListener("mouseenter", () => {
            if (square.style.backgroundColor == "rgba(0, 0, 0, 0)") {
                const red = Math.floor(Math.random() * 255);
                const green = Math.floor(Math.random() * 255);
                const blue = Math.floor(Math.random() * 255);
                square.style.backgroundColor = `rgba(${red}, ${green}, ${blue}, 0.1)`
            } else {
                let opacity = Number(square.style.backgroundColor.slice(-4, -1));
                opacity += 0.1;
                square.style.backgroundColor = square.style.backgroundColor.slice(0, -4) + opacity +")";
            }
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