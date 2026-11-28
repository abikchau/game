
import Row from "./Row";
import { evaluateGuess } from "../utils/wordLogic";

// GameBoard displays six rows with five tiles each.
function GameBoard({
  pastGuesses,
  currentGuess,
  solutionWord,
}) {
  return (
    <div className="game-board">

      {/* Loop through exactly six allowed attempts */}
      {Array.from({ length: 6 }, (_, index) => {
        // Check whether this row contains a completed guess.
        const completedGuess = pastGuesses[index];

        // Display the current guess in the next available row.
        const isCurrentRow = index === pastGuesses.length;

        // Decide which guess should appear in this row.
        const displayedGuess = completedGuess
          ? completedGuess
          : isCurrentRow
            ? currentGuess
            : "";

        // Evaluate only completed guesses.
        const result = completedGuess
          ? evaluateGuess(completedGuess, solutionWord)
          : [];

        return (
          <Row
            key={index}
            guess={displayedGuess}
            result={result}
          />
        );
      })}

    </div>
  );
}

export default GameBoard;
