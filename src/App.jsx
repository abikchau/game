
import { useState, useEffect, useCallback } from "react";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";

import {
  getRandomWord,
  getKeyboardStatus,
} from "./utils/wordLogic";

import "./App.css";

function App() {

  // Hidden five-letter solution word.
  const [solutionWord, setSolutionWord] = useState(
    () => getRandomWord()
  );

  // Letters currently being typed.
  const [currentGuess, setCurrentGuess] = useState("");

  // All successfully submitted guesses.
  const [pastGuesses, setPastGuesses] = useState([]);

  // Current game condition.
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  // Handle physical and virtual keyboard input.
  const handleKeyPress = useCallback((key) => {

    // Stop accepting input after the game ends.
    if (gameStatus !== "IN_PROGRESS") {
      return;
    }

    // Handle Backspace.
    if (key === "BACKSPACE") {
      setCurrentGuess((previousGuess) =>
        previousGuess.slice(0, -1)
      );

      return;
    }

    // Handle Enter.
    if (key === "ENTER") {

      // A guess must contain exactly five letters.
      if (currentGuess.length !== 5) {
        return;
      }

      // Save the completed guess.
      const updatedGuesses = [
        ...pastGuesses,
        currentGuess,
      ];

      setPastGuesses(updatedGuesses);

      // Clear the input for the next attempt.
      setCurrentGuess("");

      // Check whether the player guessed correctly.
      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      }

      // Check whether all six attempts have been used.
      else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    // Accept only alphabetical characters.
    if (/^[a-zA-Z]$/.test(key)) {

      // Maximum five letters per row.
      if (currentGuess.length < 5) {
        setCurrentGuess((previousGuess) =>
          previousGuess + key.toUpperCase()
        );
      }
    }

  }, [currentGuess, pastGuesses, gameStatus, solutionWord]);

  // Listen for physical keyboard events.
  useEffect(() => {

    function handlePhysicalKeyboard(event) {

      // Ignore keyboard input while modifier keys are pressed.
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
      ) {
        return;
      }

      // Prevent browser Backspace navigation.
      if (
        event.key === "Backspace" ||
        event.key === "Enter"
      ) {
        event.preventDefault();
      }

      // Send physical keyboard input to the game.
      if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      }

      else if (event.key === "Enter") {
        handleKeyPress("ENTER");
      }

      else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener(
      "keydown",
      handlePhysicalKeyboard
    );

    // Remove event listener when the effect is cleaned up.
    return () => {
      window.removeEventListener(
        "keydown",
        handlePhysicalKeyboard
      );
    };

  }, [handleKeyPress]);

  // Synchronize keyboard colors with submitted guesses.
  const keyboardStatus = getKeyboardStatus(
    pastGuesses,
    solutionWord
  );

  // Start a completely new game.
  function restartGame() {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
  }

  return (
    <div className="app">

      {/* Game heading */}
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word!</p>
      </header>

      {/* Main game board */}
      <main>
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />

        {/* On-screen keyboard */}
        <Keyboard
          onKeyPress={handleKeyPress}
          keyboardStatus={keyboardStatus}
        />
      </main>

      {/* Win or loss modal */}
      <GameModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        onRestart={restartGame}
      />

      {/* Footer */}
      <footer>
        <p>React Wordle Game | Built with React</p>
      </footer>

    </div>
  );
}

export default App;
