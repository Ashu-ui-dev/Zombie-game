import { useState } from 'react';
import './App.css';

function App() {
  const n = 6;
  const center = { row: Math.floor(n/2), col: Math.floor(n/2) };
  const [player] = useState(center);
  const [zombies] = useState(() => generateZombies(n, center));

  function generateZombies(n, player) {
    let generatedZombies = [];
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        // skip player cell
        if (i === player.row && j === player.col) continue;

        if (Math.random() < 0.2) {
          generatedZombies.push({ row: i, col: j, id: `${i}-${j}` });
        }
      }
    }
    return generatedZombies;
  }

  function createGame(n) {
    const cells = [];
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const hasZombie = zombies.some(z => z.row === i && z.col === j);
        const hasPlayer = player.row === i && player.col === j;

        cells.push(
          <div
            key={`${i}-${j}`}
            className={hasZombie ? 'zombie-cell' : hasPlayer ? 'player-cell' : 'cell'}
            data-row={i}
            data-col={j}
          >
            {hasZombie ? 'Zombie' : hasPlayer ? 'Player' : `${i},${j}`}
          </div>
        );
      }
    }
    return cells;
  }

  function handleCellClick(e) {
    let row = e.target.dataset.row;
    let col = e.target.dataset.col;
    console.log('Clicked:', row, col);
  }

  return (
    <div className="App" onClick={handleCellClick}>
      {createGame(n)}
    </div>
  );
}

export default App;
