
function GameModal({ gameStatus, solutionWord, onRestart }) {
  // Do not display the modal while the game is running.
  if (gameStatus === "IN_PROGRESS") {
    return null;
  }

  const hasWon = gameStatus === "WON";

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>
          {hasWon ? "Congratulations! 🎉" : "Game Over!"}
        </h2>

        <p>
          {hasWon
            ? "You guessed the correct word!"
            : "You have used all six attempts."}
        </p>

        <h3>
          The correct word was: {solutionWord}
        </h3>

        {/* Restart the game */}
        <button onClick={onRestart} className="restart-button">
          Play Again
        </button>

      </div>
    </div>
  );
}

export default GameModal;
