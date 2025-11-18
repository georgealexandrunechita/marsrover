const directions = ['N', 'E', 'S', 'W']; // Lista de direcciones posibles
const plateau = [5, 5];                  // Tamaño de la meseta

function moveRover(plateau, pos, moves) {
    let [x, y, dir] = pos.split(' ');
        x = parseInt(x);
        y = parseInt(y);
    let dirIndex = directions.indexOf(dir);

    for (let move of moves) {
        if (move === 'L') dirIndex = (dirIndex + 3) % 4; // Gira a la izquierda
            else if (move === 'R') dirIndex = (dirIndex + 1) % 4; // Gira a la derecha
            else if (move === 'M') {
        if (directions[dirIndex] === 'N' && y < plateau[1]) y++;
            else if (directions[dirIndex] === 'E' && x < plateau[0]) x++;
            else if (directions[dirIndex] === 'S' && y > 0) y--;
            else if (directions[dirIndex] === 'W' && x > 0) x--;
    }
};

    return `${x} ${y} ${directions[dirIndex]}`;
}

const inputs = [
    { pos: '1 2 N', moves: 'LMLMLMLMM' },
    { pos: '3 3 E', moves: 'MMRMMRMRRM' }
];

for (const rover of inputs) {
  console.log(moveRover(plateau, rover.pos, rover.moves)); // Muestra posición final del rover
}
