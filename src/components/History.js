export default function History({ history, currentMove, onJumpTo }) {
  const moves = history.map((squares, move) => {
    const description =
      move > 0 ? `Go to move #${move}` : 'Go to game start';

    return (
      <li key={move}>
        <button
          className={`move-button ${move === currentMove ? 'active-move' : ''}`}
          onClick={() => onJumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game-info">
      <ol>{moves}</ol>
    </div>
  );
}