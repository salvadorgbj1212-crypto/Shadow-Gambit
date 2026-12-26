//variables del tablero y piezas
const board = document.getElementById("chessboard");
//importamos chess.js
import { Chess } from "chess.js";

const chess = new Chess();
// Convierte el estado de chess.js en elementos visuales
function renderBoard() {

    const squares = document.querySelectorAll(".square");

    squares.forEach(square => {

        const coordinate = square.dataset.coordinate.toLowerCase();
        const piece = chess.get(coordinate);

        // Limpiamos la casilla
        square.innerHTML = "";

        // Si no hay pieza, seguimos con la siguiente casilla
        if (!piece) return;

        const pieza = document.createElement("img");

        const colorName = piece.color === "w" ? "White" : "Black";

        const pieceNames = {
            p: "Pawn",
            r: "Rook",
            n: "Knight",
            b: "Bishop",
            q: "Queen",
            k: "King"
        };

        const pieceName = pieceNames[piece.type];

        pieza.src = `/Pieces/${colorName}/${pieceName} ${colorName} Outline.svg`;

        pieza.dataset.piece = pieceName;
        pieza.dataset.color = piece.color === "w" ? "white" : "black";

        square.appendChild(pieza);
    });
}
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
function getVisibleSquares(square) {

    const coordinate = square.dataset.coordinate.toLowerCase();
    const piece = chess.get(coordinate);

    if (!piece) return [];
    const visibleSquares = [];
    const directions = [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1]
    ];
    const rookDirections = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
    ];
    const knightDirections = [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1]
    ];
    const kingDirections = [
    [1, 1],
    [1, 0],
    [1, -1],
    [0, 1],
    [0, -1],
    [-1, 1],
    [-1, 0],
    [-1, -1]
    ];
    
    if (piece.type === "p") {
    // Aquí irá toda la lógica actual del peón
    const direction = piece.color === "w" ? 1 : -1;

    const file = coordinate.charCodeAt(0) - 97;
    const rank = Number(coordinate[1]);

    const forwardRank = rank + direction;

    if (forwardRank >= 1 && forwardRank <= 8) {

        const forwardSquare =
            String.fromCharCode(97 + file) + forwardRank;

        const forwardPiece = chess.get(forwardSquare);

        if (!forwardPiece) {

            visibleSquares.push(forwardSquare);

            const initialRank = piece.color === "w" ? 2 : 7;

            if (rank === initialRank) {

                const doubleForwardRank = rank + (direction * 2);

                const doubleForwardSquare =
                    String.fromCharCode(97 + file) + doubleForwardRank;

                const doubleForwardPiece = chess.get(doubleForwardSquare);

                if (!doubleForwardPiece) {
                    visibleSquares.push(doubleForwardSquare);
                }
            }
        }

        // Diagonal izquierda
        if (file > 0) {
            const leftSquare =
                String.fromCharCode(96 + file) + forwardRank;

            visibleSquares.push(leftSquare);
        }

        // Diagonal derecha
        if (file < 7) {
            const rightSquare =
                String.fromCharCode(98 + file) + forwardRank;

            visibleSquares.push(rightSquare);
        }
    }

    }

    if (piece.type === "b" || piece.type === "q") {
        
        const file = coordinate.charCodeAt(0) - 97;
        const rank = Number(coordinate[1]);

        for (const [fileDirection, rankDirection] of directions) {
            
            let currentFile = file + fileDirection;
            let currentRank = rank + rankDirection;
            while (
                currentFile >= 0 && currentFile <= 7 &&
                currentRank >= 1 && currentRank <= 8
            ) {
                const targetCoordinate =
                String.fromCharCode(97 + currentFile) + currentRank;
                visibleSquares.push(targetCoordinate);
                const targetPiece = chess.get(targetCoordinate);
                if (targetPiece) {
                    break;
                }
                currentFile += fileDirection;
                currentRank += rankDirection;
            }
        
        }
        

    }
    if (piece.type === "r" || piece.type === "q") {
        const file = coordinate.charCodeAt(0) - 97;
        const rank = Number(coordinate[1]);
        for (const [fileDirection, rankDirection] of rookDirections) {
            
            let currentFile = file + fileDirection;
            let currentRank = rank + rankDirection;
            while (
                currentFile >= 0 && currentFile <= 7 &&
                currentRank >= 1 && currentRank <= 8
            ) {
                const targetCoordinate =
                String.fromCharCode(97 + currentFile) + currentRank;
                visibleSquares.push(targetCoordinate);
                const targetPiece = chess.get(targetCoordinate);
                if (targetPiece) {
                    break;
                }
                currentFile += fileDirection;
                currentRank += rankDirection;
            }
        
        }
    }
    if (piece.type === "n") {

    const file = coordinate.charCodeAt(0) - 97;
    const rank = Number(coordinate[1]);

    for (const [fileDirection, rankDirection] of knightDirections) {

        const currentFile = file + fileDirection;
        const currentRank = rank + rankDirection;

        if (
            currentFile >= 0 && currentFile <= 7 &&
            currentRank >= 1 && currentRank <= 8
        ) {

            const targetCoordinate =
                String.fromCharCode(97 + currentFile) + currentRank;

            visibleSquares.push(targetCoordinate);
            }
        }
    }
    if (piece.type === "k") {

    const file = coordinate.charCodeAt(0) - 97;
    const rank = Number(coordinate[1]);

    for (const [fileDirection, rankDirection] of kingDirections) {

        const currentFile = file + fileDirection;
        const currentRank = rank + rankDirection;

        if (
            currentFile >= 0 && currentFile <= 7 &&
            currentRank >= 1 && currentRank <= 8
        ) {

            const targetCoordinate =
                String.fromCharCode(97 + currentFile) + currentRank;

            visibleSquares.push(targetCoordinate);
            }
        }
    }

    return visibleSquares;

    
}
function showVisibility(square) {

    const visibleSquares = getVisibleSquares(square);

    for (const coordinate of visibleSquares) {

        const targetSquare = document.querySelector(
            `[data-coordinate="${coordinate.toUpperCase()}"]`
        );

        targetSquare.classList.add("visible");
    }
}
function clearVisibility() {

    const visibleSquares = document.querySelectorAll(".visible");

    visibleSquares.forEach(square => {
        square.classList.remove("visible");
    });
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

    // Si no hay ninguna pieza seleccionada
    if (selectedSquare === null) {

        const piece = chess.get(square.dataset.coordinate.toLowerCase());

        // Si la casilla está vacía, no hacemos nada
        if (!piece) return;

        // Comprobamos que la pieza pertenezca al turno actual
        if (piece.color !== chess.turn()) {
            console.log("No es tu turno");
            return;
        }

        selectedSquare = square;

        square.classList.add("selected");

        clearLegalMoves();
        showLegalMoves(square);
        showVisibility(square);

        return;
    }


    // Si hacemos clic en la misma pieza, la deseleccionamos
    if (square === selectedSquare) {

        selectedSquare.classList.remove("selected");

        clearLegalMoves();
        clearVisibility();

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


        // Registramos el movimiento en chess.js
        const movingPiece = chess.get(from);

        const isPromotion =
        movingPiece.type === "p" &&
        (to.endsWith("8") || to.endsWith("1"));

        chess.move({
            from: from,
            to: to,
            ...(isPromotion ? { promotion: "q" } : {})
        });

        clearVisibility();

        selectedSquare.classList.remove("selected");

        clearLegalMoves();

        selectedSquare = null;

        renderBoard();
        updateFog();


        console.log("Movimiento realizado:", from, "->", to);
        console.log("Siguiente turno:", chess.turn());

    } else if (
    chess.get(to) &&
    chess.get(to).color === chess.turn()
    ) {


        // Cambiamos la pieza seleccionada
        selectedSquare.classList.remove("selected");

        clearLegalMoves();
        clearVisibility();

        selectedSquare = square;

        square.classList.add("selected");

        showLegalMoves(square);
        showVisibility(square);

    } else {
        console.log("Movimiento ilegal");
    }

});    }
}

// Dibujamos las piezas iniciales
renderBoard();
function updateFog() {

    const squares = document.querySelectorAll(".square");

    const currentTurn = chess.turn();

    squares.forEach(square => {

        const coordinate = square.dataset.coordinate.toLowerCase();

        const piece = chess.get(coordinate);

        if (!piece || piece.color !== currentTurn) {
            square.classList.add("fogged");
        } else {
            square.classList.remove("fogged");
        }

    });
}
updateFog();
console.log(
    "Visión del peón E7:",
    getVisibleSquares(
        document.querySelector('[data-coordinate="E7"]')
    )
);