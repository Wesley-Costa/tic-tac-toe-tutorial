import Square from './Square';
import calculateWinner, { isDraw } from '../utils/gameLogic';

export default function Board({
  xIsNext,
  squares,
  onPlay,
  player1Symbol,
  player2Symbol,
  player1Color,
  player2Color
}) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = {
        symbol: player1Symbol,
        color: player1Color,
        player: 1
      };
    } else {
      nextSquares[i] = {
        symbol: player2Symbol,
        color: player2Color,
        player: 2
      };
    }

    onPlay(nextSquares);
  }

  const winnerData = calculateWinner(squares);
  let status;

  if (winnerData) {
    status = `🎉 Vitória do jogador ${winnerData.winner.player}: ${winnerData.winner.symbol}`;
  } else if (isDraw(squares)) {
    status = '🤝 Empate! Ninguém venceu desta vez.';
  } else {
    status = `Vez do jogador ${xIsNext ? 1 : 2}: ${xIsNext ? player1Symbol : player2Symbol}`;
  }

  return (
    <>
      <div className="status">{status}</div>

      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} isWinningSquare={winnerData?.line.includes(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} isWinningSquare={winnerData?.line.includes(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} isWinningSquare={winnerData?.line.includes(2)} />
      </div>

      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} isWinningSquare={winnerData?.line.includes(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} isWinningSquare={winnerData?.line.includes(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} isWinningSquare={winnerData?.line.includes(5)} />
      </div>

      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} isWinningSquare={winnerData?.line.includes(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} isWinningSquare={winnerData?.line.includes(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} isWinningSquare={winnerData?.line.includes(8)} />
      </div>
    </>
  );
}