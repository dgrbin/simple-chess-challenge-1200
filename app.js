// Game state
let board = null;
let game = new Chess();
let currentPuzzle = null;
let puzzleIndex = 0;

// Configuration for chessboard.js
const config = {
    draggable: true,
    position: 'start',
    onDragStart: onDragStart,
    onDrop: onDrop,
    onSnapEnd: onSnapEnd
};

// Initialize
$(document).ready(function() {
    board = Chessboard('board', config);
    loadPuzzle();

    $('#nextBtn').on('click', function() {
        puzzleIndex = (puzzleIndex + 1) % puzzles.length;
        loadPuzzle();
    });

    $('#hintBtn').on('click', function() {
        showHint();
    });
});

function loadPuzzle() {
    currentPuzzle = puzzles[puzzleIndex];
    game.load(currentPuzzle.fen);
    board.position(currentPuzzle.fen);
    
    // Set orientation based on who's turn it is to move in the puzzle
    // (In puzzles, the player usually makes the move for the side that is 'to move' in the FEN,
    // BUT typically puzzle FENs start at a position where the OPPONENT just moved,
    // and now it's the player's turn. )
    // Let's check the turn.
    const turn = game.turn();
    const orientation = turn === 'w' ? 'white' : 'black';
    board.orientation(orientation);

    updateStatus(`Puzzle #${puzzleIndex + 1}: ${turn === 'w' ? "White" : "Black"} to move`);
    $('#message').text('').removeClass('success error');
}

function onDragStart(source, piece, position, orientation) {
    // do not pick up pieces if the game is over
    if (game.game_over()) return false;

    // only pick up pieces for the side to move
    if ((game.turn() === 'w' && piece.search(/^b/) !== -1) ||
        (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
        return false;
    }
}

function onDrop(source, target) {
    // see if the move is legal
    const move = game.move({
        from: source,
        to: target,
        promotion: 'q' // NOTE: always promote to a queen for simplicity
    });

    // illegal move
    if (move === null) return 'snapback';

    // Check if the move matches the solution
    const expectedMove = currentPuzzle.moves[0];
    
    // We need to compare specific algebraic notation or from/to
    // The move object has .from, .to, .san (Standard Algebraic Notation)
    // The puzzles usually have moves in LAN (Long Algebraic Notation) like "e2e4"
    
    const madeMoveLAN = move.from + move.to + (move.promotion ? move.promotion : '');
    
    if (madeMoveLAN === expectedMove) {
        // Correct move
        $('#message').text('Correct!').addClass('success').removeClass('error');
        
        // If there are more moves in the puzzle, make the opponent's move automatically
        if (currentPuzzle.moves.length > 1) {
            // Remove the move we just made from the sequence to track progress?
            // Actually, usually puzzles have a sequence: Player, Opponent, Player...
            
            // For this simple version, let's just say "Correct" if the First move is right.
            // But usually we want to play out the line.
            // Let's handle the counter-move if it exists.
            
            // In typical puzzle databases, the move list is the SOLUTION sequence.
            // e.g. "e4e5 nf3nc6"
            // Wait, usually the puzzle starts, and the player has to find the FIRST move.
            // Let's assume our puzzle structure has a list of moves that are the "best line".
            
            // NOTE: For this MVP, we will just validate the first move.
             setTimeout(() => {
                 // For now just celebrate
             }, 500);
        }
        
    } else {
        // Wrong move - undo it
        $('#message').text('Incorrect, try again.').addClass('error').removeClass('success');
        setTimeout(() => {
            game.undo();
            board.position(game.fen());
        }, 500);
    }

    updateStatus();
}

// update the board position after the piece snap
// for castling, en passant, pawn promotion
function onSnapEnd() {
    board.position(game.fen());
}

function updateStatus(text) {
    if (text) {
        $('#status').text(text);
    }
}

function showHint() {
     const move = currentPuzzle.moves[0];
     // Simple hint: show the start and end square
     $('#message').text(`Hint: Try moving from ${move.substring(0,2)} to ${move.substring(2,4)}`).removeClass('error success');
}
