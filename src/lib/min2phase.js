// Basic scramble generator for 3x3
const MOVES = ['U', 'D', 'L', 'R', 'F', 'B'];
const MODIFIERS = ['', "'", '2'];

export function generateScramble(length = 20) {
    let scramble = [];
    let lastMove = -1;

    for (let i = 0; i < length; i++) {
        let nextMove;
        do {
            nextMove = Math.floor(Math.random() * MOVES.length);
        } while (nextMove === lastMove);

        lastMove = nextMove;
        let modifier = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
        scramble.push(`${MOVES[nextMove]}${modifier}`);
    }

    return scramble.join(' ');
}
