
const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

// Virtual keyboard component.
function Keyboard({ onKeyPress, keyboardStatus }) {
  return (
    <div className="keyboard">

      {/* Generate three keyboard rows */}
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>

          {/* Generate individual keyboard buttons */}
          {row.map((key) => {
            const isSpecial =
              key === "ENTER" || key === "BACKSPACE";

            // Apply the same color status as the game board.
            const status = keyboardStatus[key] || "";

            return (
              <button
                key={key}
                type="button"
                className={`key ${status} ${
                  isSpecial ? "special-key" : ""
                }`}
                onClick={() => onKeyPress(key)}
                aria-label={key}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            );
          })}

        </div>
      ))}

    </div>
  );
}

export default Keyboard;
