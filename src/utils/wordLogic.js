
// List of possible five-letter answers.
// The game randomly selects one answer.
export const WORD_LIST = [
  "APPLE",
  "GRAPE",
  "PLANT",
  "BRAIN",
  "CHAIR",
  "MOUSE",
  "LIGHT",
  "WATER",
  "MONEY",
  "HOUSE",
  "TRAIN",
  "SMILE",
  "DREAM",
  "CLOUD",
  "BEACH",
];

// Select a random word from the list.
export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORD_LIST.length);

  return WORD_LIST[randomIndex];
}

// Check every letter in the submitted guess.
export function evaluateGuess(guess, solutionWord) {
  const result = Array(5).fill("absent");

  // Convert the solution into an array.
  const solutionLetters = solutionWord.split("");

  // Track letters that have already been matched.
  const used = Array(5).fill(false);

  // First pass: identify letters in the correct position.
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solutionLetters[i]) {
      result[i] = "correct";
      used[i] = true;
    }
  }

  // Second pass: identify letters in the wrong position.
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") {
      continue;
    }

    // Find an unused matching letter in the solution.
    const matchIndex = solutionLetters.findIndex(
      (letter, index) =>
        letter === guess[i] && !used[index]
    );

    if (matchIndex !== -1) {
      result[i] = "present";
      used[matchIndex] = true;
    }
  }

  return result;
}

// Update keyboard colors based on previous guesses.
export function getKeyboardStatus(pastGuesses, solutionWord) {
  const keyboardStatus = {};

  // Color priority: correct > present > absent.
  const priority = {
    absent: 1,
    present: 2,
    correct: 3,
  };

  pastGuesses.forEach((guess) => {
    const results = evaluateGuess(guess, solutionWord);

    guess.split("").forEach((letter, index) => {
      const newStatus = results[index];
      const oldStatus = keyboardStatus[letter];

      // Do not downgrade a letter's color.
      if (
        !oldStatus ||
        priority[newStatus] > priority[oldStatus]
      ) {
        keyboardStatus[letter] = newStatus;
      }
    });
  });

  return keyboardStatus;
}
