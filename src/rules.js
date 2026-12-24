export function isLegalMove (from, to, piece, color) {
    //obtener las coordenadas de la casilla de origen

    const fromColumn = from.charAt(0);
    const fromRow = Number(from.charAt(1));
    //obtener las coordenadas de la casilla de destino
    
    const toColumn = to.charAt(0);
    const toRow = Number(to.charAt(1));
    const pieceType = piece.dataset.piece;
    if (pieceType === "Pawn" && color === "white") {
        if (fromColumn === toColumn && toRow - fromRow === 1) {
            return true;
        }

    }
    if (pieceType === "Pawn" && color === "black") {
        if (fromColumn === toColumn && fromRow - toRow === 1) {
            return true;
        }

    }
    return false;
}