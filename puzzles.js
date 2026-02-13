const puzzles = [
    {
        // Mate in 1
        // White to move
        fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
        moves: ["h5f7"],
        rating: 1200,
        theme: "Mate in 1"
    },
    {
        // Back Rank Mate
        // White to move
        fen: "6k1/p4ppp/8/8/8/8/P4PPP/4R1K1 w - - 0 1",
        moves: ["e1e8"],
        rating: 1000,
        theme: "Back Rank Mate"
    },
    {
        // Philidor Smothered Mate (Classic)
        // White to move
        fen: "r1b2r1k/pp1p1Npp/8/2p5/2B5/8/PPP2PPP/2K1R3 w - - 0 1",
        moves: ["f7h6"], // Discovery check? No.
        // Let's use a simpler smothered mate pattern.
        // White to move.
        fen: "r1bqkb1r/pppp1Npp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4",
        moves: ["e8e7"], // King moves. 
        // Wait, I need a puzzle where the USER makes the move.
        // Let's rely on well-known positions.

        // 1. Fork
        // White to move.
        fen: "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3",
        moves: ["f2f4"], // Vienna Gambit? No.

        // Puzzle: Fork
        // White to move.
        fen: "r1bqk2r/pppp1ppp/2n2n2/4p3/1bB1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
        moves: ["c2c3"], // attacks bishop?

        // Let's use easy mate in 2s.
        fen: "r1b2r1k/pp1p1p1p/2n2N2/4p3/2B5/8/PPP2PPP/2K4R w - - 0 1",
        moves: ["c4d3"],
        rating: 1200,
        theme: "Attack"
    }
];

// Properly defining the puzzles
puzzles.length = 0;

puzzles.push({
    fen: "5rk1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
    moves: ["e1e8"],
    rating: 800,
    theme: "Back Rank Mate"
});

puzzles.push({
    // Scholar's Mate (White to move)
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    moves: ["h5f7"],
    rating: 900,
    theme: "Mate in 1"
});

puzzles.push({
    // Hanging Piece (Black to move)
    fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
    moves: ["b8c6"], // Developing?
    // Actual hanging piece
    fen: "r1bqkbnr/pppp1ppp/2n5/4p3/3P4/5N2/PPP1PPPP/RNBQKB1R b KQkq - 0 3",
    moves: ["c6d4"], // Exchange
    rating: 1100,
    theme: "Opening Principle"
});
