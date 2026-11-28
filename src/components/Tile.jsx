
// Tile component displays one letter of a guess.
function Tile({ letter, status }) {
  return (
    <div className={`tile ${status || ""}`}>
      {letter}
    </div>
  );
}

export default Tile;
