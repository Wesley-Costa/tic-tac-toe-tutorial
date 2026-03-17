export default function ScoreBoard({
    player1Score,
    player2Score,
    draws,
    player1Symbol,
    player2Symbol,
    player1Color,
    player2Color,
}) {
    return (
        <div className="scoreboard">
            <div className="score-card">
                <div className="score-label">
                    <span className="score-symbol" style={{ color: player1Color }}>
                        {player1Symbol}
                    </span>
                    <span className="score-value">{player1Score}</span>
                </div>
            </div>

            <div className="score-card draws-card">
                <div className="score-label">Empates</div>
                <div className="score-values">{draws}</div>
            </div>

            <div className="score-card">
                <div className="score-label">
                    <span className="score-symbol" style={{ color: player2Color }}>
                        {player2Symbol}
                    </span>
                    <span className="score-value">{player2Score}</span>
                </div>
            </div>
        </div>
    )
}