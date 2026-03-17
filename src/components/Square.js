export default function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button className={`square ${isWinningSquare ? 'winning-square' : ''}`} onClick={onSquareClick}>
      <span style={{ color: value?.color }}>
        {value?.symbol}
      </span>
    </button>
  );
}