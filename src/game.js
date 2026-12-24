//variables del tablero y piezas
const board = document.getElementById("chessboard");
//importamos chess.js
import { Chess } from "chess.js";

const chess = new Chess();
let selectedPiece = null;
let selectedSquare = null;
//cambio de turno
function clearLegalMoves() {
    const highlightedSquares = document.querySelectorAll(".legal-move");

    highlightedSquares.forEach(square => {
        square.classList.remove("legal-move");
    });
}
function showLegalMoves(square) {
    // Obtener los movimientos legales de la pieza
    const moves = chess.moves({
        square: square.dataset.coordinate.toLowerCase(),
        verbose: true
    });

    // Iluminar las casillas de destino
    for (const move of moves) {
        const targetSquare = document.querySelector(
            `[data-coordinate="${move.to.toUpperCase()}"]`
        );

        targetSquare.classList.add("legal-move");
    }
}
//variables para las coordenadas del tablero
const columnas = ["A", "B", "C", "D", "E", "F", "G", "H"];
const filas = [8, 7, 6, 5, 4, 3, 2, 1];
//creación del tablero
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

//agregar el evento click a cada casilla
        board.appendChild(square);

square.addEventListener("click", function() {

    const turnColor = chess.turn() === "w" ? "white" : "black";

    // Si no hay ninguna pieza seleccionada
    if (selectedPiece === null) {

        if (square.children.length === 0) {
            return;
        }

        if (square.children[0].dataset.color !== turnColor) {
            console.log("No es tu turno");
            return;
        }

        selectedPiece = square.children[0];
        selectedSquare = square;

        square.classList.add("selected");

        clearLegalMoves();
        showLegalMoves(square);

        return;
    }

    // Si hacemos clic en la misma pieza, la deseleccionamos
    if (square === selectedSquare) {

        selectedSquare.classList.remove("selected");

        clearLegalMoves();

        selectedPiece = null;
        selectedSquare = null;

        return;
    }

    // Coordenadas que entiende chess.js
    const from = selectedSquare.dataset.coordinate.toLowerCase();
    const to = square.dataset.coordinate.toLowerCase();

    // Comprobamos si el movimiento es legal
    const legalMoves = chess.moves({
        square: from,
        verbose: true
    });

    const isLegal = legalMoves.some(move => move.to === to);

    if (isLegal) {

        const movingPiece = selectedPiece;

        // Registramos el movimiento en chess.js
        const isPromotion =
            movingPiece.dataset.piece === "Pawn" &&
            (to.endsWith("8") || to.endsWith("1"));

        chess.move({
            from: from,
            to: to,
            ...(isPromotion ? { promotion: "q" } : {})
        });

        // Si hay una pieza enemiga, la retiramos
        if (square.children.length > 0) {
            square.removeChild(square.children[0]);
        }

        // Movemos la pieza visualmente
        square.appendChild(movingPiece);

        // Actualizamos la imagen si hubo promoción
        if (isPromotion) {
            movingPiece.dataset.piece = "Queen";

            const colorName = movingPiece.dataset.color === "white"
                ? "White"
                : "Black";

            movingPiece.src =
                `../public/pieces/${movingPiece.dataset.color}/Queen ${colorName} Outline.svg`;
        }

        selectedSquare.classList.remove("selected");

        clearLegalMoves();

        selectedPiece = null;
        selectedSquare = null;

        console.log("Movimiento realizado:", from, "->", to);
        console.log("Siguiente turno:", chess.turn());
        if (chess.isCheckmate()) {
            console.log("¡JAQUE MATE!")
        }
        else if (chess.isCheck()) {
            console.log("¡JAQUE!");
        }

    } else if (
        square.children.length > 0 &&
        square.children[0].dataset.color === turnColor
    ) {

        // Cambiamos la pieza seleccionada
        selectedSquare.classList.remove("selected");

        clearLegalMoves();

        selectedPiece = square.children[0];
        selectedSquare = square;

        square.classList.add("selected");

        showLegalMoves(square);

    } else {
        console.log("Movimiento ilegal");
    }

});    }
}
//agregar las piezas al tablero
const squares = document.querySelectorAll(".square");

//arreglo de piezas para cada fila

//piezas negras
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

//peones negros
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

//piezas blancas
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


//peones blancos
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


//poner las piezas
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

