
import Tile from "./Tile";

// A row contains five individual letter tiles.
function Row({ guess = "", result = [] }) {
  // Always create exactly five tiles.
  const tiles = Array.from({ length: 5 }, (_, index) => {
    return {
      letter: guess[index] || "",
      status: result[index] || "",
    };
  });

  return (
    <div className="row">
      {tiles.map((tile, index) => (
        <Tile
          key={index}
          letter={tile.letter}
          status={tile.status}
        />
      ))}
    </div>
  );
}

export default Row;
