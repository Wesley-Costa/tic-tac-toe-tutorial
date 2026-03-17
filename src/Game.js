import { useState } from 'react';
import TopMenu from './components/TopMenu';
import Board from './components/Board';
import History from './components/History';
import calculateWinner, { isDraw } from './utils/gameLogic';
import ScoreBoard from './components/ScoreBoard';

export default function Game() {
  const iconOptions = ['X', 'O', '△', '▢'];

  // const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const [player1Symbol, setPlayer1Symbol] = useState('X');
  const [player2Symbol, setPlayer2Symbol] = useState('O');

  const [player1Color, setPlayer1Color] = useState('#ff0000');
  const [player2Color, setPlayer2Color] = useState('#0000ff');

  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [draws, setDraws] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const winnerData = calculateWinner(nextSquares);
    const draw = isDraw(nextSquares);

    if (winnerData) {
      if (winnerData.winner.player === 1) {
        setPlayer1Score((score) => score + 1);
      } else {
        setPlayer2Score((score) => score + 1);
      }
    } else if (draw) {
      setDraws((count) => count + 1);
    }

    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    // setXIsNext(!xIsNext);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    // setXIsNext(nextMove % 2 === 0);
  }

  function restartGame() {
    // setXIsNext(true);
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  return (
    <div className="game">
      <TopMenu
        iconOptions={iconOptions}
        player1Symbol={player1Symbol}
        player2Symbol={player2Symbol}
        player1Color={player1Color}
        player2Color={player2Color}
        setPlayer1Symbol={setPlayer1Symbol}
        setPlayer2Symbol={setPlayer2Symbol}
        setPlayer1Color={setPlayer1Color}
        setPlayer2Color={setPlayer2Color}
        onRestart={restartGame}
        isPlayer1Turn={xIsNext}
      />

      <ScoreBoard
        player1Score={player1Score}
        player2Score={player2Score}
        draws={draws}
        player1Symbol={player1Symbol}
        player2Symbol={player2Symbol}
        player1Color={player1Color}
        player2Color={player2Color}
      />

      <div className="game-board">
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          onPlay={handlePlay}
          player1Symbol={player1Symbol}
          player2Symbol={player2Symbol}
          player1Color={player1Color}
          player2Color={player2Color}
        />
      </div>

      <History history={history} currentMove={currentMove} onJumpTo={jumpTo} />
    </div>
  );
}