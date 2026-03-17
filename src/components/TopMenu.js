export default function TopMenu({
  iconOptions,
  player1Symbol,
  player2Symbol,
  player1Color,
  player2Color,
  setPlayer1Symbol,
  setPlayer2Symbol,
  setPlayer1Color,
  setPlayer2Color,
  onRestart,
  isPlayer1Turn
}) {
  return (
    <div className="top-menu">
      <div className={`menu-group ${isPlayer1Turn ? 'active-player' : '' }`}>
        <label>Player 1</label>
        <select
          value={player1Symbol}
          onChange={(e) => setPlayer1Symbol(e.target.value)}
        >
          {iconOptions
            .filter((icon) => icon !== player2Symbol)
            .map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
        </select>

        <input
          type="color"
          value={player1Color}
          onChange={(e) => setPlayer1Color(e.target.value)}
        />
      </div>

      <div className={`menu-group ${!isPlayer1Turn ? 'active-player' : ''}`}>
        <label>Player 2</label>
        <select
          value={player2Symbol}
          onChange={(e) => setPlayer2Symbol(e.target.value)}
        >
          {iconOptions
            .filter((icon) => icon !== player1Symbol)
            .map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
        </select>

        <input
          type="color"
          value={player2Color}
          onChange={(e) => setPlayer2Color(e.target.value)}
        />
      </div>

      <button className="restart-button" onClick={onRestart}>
        Reset Game
      </button>
    </div>
  );
}