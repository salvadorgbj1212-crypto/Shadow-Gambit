const board = document.getElementById("chessboard");
let selectedPiece = null;
console.log(board);

const columnas = ["A", "B", "C", "D", "E", "F", "G", "H"];
const filas = [8, 7, 6, 5, 4, 3, 2, 1];

for (let fila = 0; fila < 8; fila++) {
    for (let columna = 0; columna < 8; columna++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.dataset.coordinate = columnas[columna] + filas[fila];
        if ( (fila + columna) % 2 === 0) {
            square.classList.add("white");
        } else {
            square.classList.add("black");
        }


        board.appendChild(square);

        square.addEventListener("click", function() {

    if (square.children.length === 0) {
        console.log("No piece on square:", square.dataset.coordinate);
    } else {
        selectedPiece = square.children[0];

        console.log("Selected:", selectedPiece);
        console.log("Piece type:", selectedPiece.dataset.piece);
        console.log("Piece color:", selectedPiece.dataset.color);
        }

    });
        
    }

    
}
const squares = document.querySelectorAll(".square");


const filaNegra = [
    "Rook",
    "Knight",
    "Bishop",
    "Queen",
    "King",
    "Bishop",
    "Knight",
    "Rook"
];
const peonesNegros = [
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn"
];
const filaBlanca = [
    "Rook",
    "Knight",
    "Bishop",
    "Queen",
    "King",
    "Bishop",
    "Knight",
    "Rook"
];

const peonesBlancos = [
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn",
    "Pawn"
];



for (let i = 0; i < filaNegra.length; i++) {
    const pieza = document.createElement("img");

    pieza.src = `../public/pieces/black/${filaNegra[i]} Black Outline.svg`;
    
    pieza.dataset.piece = filaNegra[i];
    pieza.dataset.color = "black";

    squares[i].appendChild(pieza);
}
for (let i = 0; i < peonesNegros.length; i++) {
    const pieza = document.createElement("img");

    pieza.src = `../public/pieces/black/${peonesNegros[i]} Black Outline.svg`;
    
    pieza.dataset.piece = peonesNegros[i];
    pieza.dataset.color = "black";


    squares[i + 8].appendChild(pieza);
}
for (let i = 0; i < filaBlanca.length; i++) {
    const pieza = document.createElement("img");

    pieza.src = `../public/pieces/white/${filaBlanca[i]} White Outline.svg`;
    pieza.dataset.piece = filaBlanca[i];
    pieza.dataset.color = "white";

    squares[i + 56].appendChild(pieza);
}
for (let i = 0; i < peonesBlancos.length; i++) {
    const pieza = document.createElement("img");

    pieza.src = `../public/pieces/white/${peonesBlancos[i]} White Outline.svg`;
    pieza.dataset.piece = peonesBlancos[i];
    pieza.dataset.color = "white";

    squares[i + 48].appendChild(pieza);
}

