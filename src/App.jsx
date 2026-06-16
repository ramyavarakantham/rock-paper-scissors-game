import { useState } from "react";

// The three possible moves. Keeping them in an array makes it easy
// for the computer to pick one at random.
const CHOICES = [
  { name: "rock", emoji: "🪨" },
  { name: "paper", emoji: "📄" },
  { name: "scissors", emoji: "✂️" },
];

// Given the player's move and the computer's move, decide the outcome.
function getResult(player, computer) {
  if (player === computer) return "It's a tie!";

  const playerWins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  return playerWins ? "You win! 🎉" : "Computer wins 🤖";
}

export default function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ you: 0, computer: 0 });

  function play(choice) {
    // Computer picks a random move at the same moment you click.
    const compChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)].name;
    const outcome = getResult(choice, compChoice);

    setPlayerChoice(choice);
    setComputerChoice(compChoice);
    setResult(outcome);

    if (outcome.startsWith("You win")) setScore((s) => ({ ...s, you: s.you + 1 }));
    else if (outcome.startsWith("Computer")) setScore((s) => ({ ...s, computer: s.computer + 1 }));
  }

  function reset() {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
    setScore({ you: 0, computer: 0 });
  }

  const emojiFor = (name) => CHOICES.find((c) => c.name === name)?.emoji;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Rock · Paper · Scissors</h1>
        <p style={styles.subtitle}>Pick your move</p>

        <div style={styles.buttonRow}>
          {CHOICES.map((c) => (
            <button
              key={c.name}
              onClick={() => play(c.name)}
              style={styles.choiceButton}
            >
              <span style={styles.choiceEmoji}>{c.emoji}</span>
              <span style={styles.choiceLabel}>{c.name}</span>
            </button>
          ))}
        </div>

        {result && (
          <div style={styles.resultArea}>
            <div style={styles.matchup}>
              <div style={styles.side}>
                <div style={styles.bigEmoji}>{emojiFor(playerChoice)}</div>
                <div style={styles.sideLabel}>You</div>
              </div>
              <div style={styles.vs}>vs</div>
              <div style={styles.side}>
                <div style={styles.bigEmoji}>{emojiFor(computerChoice)}</div>
                <div style={styles.sideLabel}>Computer</div>
              </div>
            </div>
            <div style={styles.result}>{result}</div>
          </div>
        )}

        <div style={styles.score}>
          You {score.you} — {score.computer} Computer
        </div>
        <button onClick={reset} style={styles.resetButton}>
          Reset
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, sans-serif",
    padding: 24,
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 32,
    maxWidth: 420,
    width: "100%",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
  },
  title: { margin: 0, fontSize: 24, color: "#111827" },
  subtitle: { marginTop: 4, marginBottom: 24, color: "#6b7280" },
  buttonRow: { display: "flex", gap: 12, justifyContent: "center" },
  choiceButton: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    padding: "16px 18px",
    fontSize: 14,
    background: "#f9fafb",
    border: "2px solid #e5e7eb",
    borderRadius: 12,
    cursor: "pointer",
    textTransform: "capitalize",
    color: "#374151",
  },
  choiceEmoji: { fontSize: 32 },
  choiceLabel: { fontWeight: 600 },
  resultArea: { marginTop: 28 },
  matchup: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  side: { display: "flex", flexDirection: "column", alignItems: "center" },
  bigEmoji: { fontSize: 48 },
  sideLabel: { color: "#6b7280", fontSize: 13, marginTop: 4 },
  vs: { color: "#9ca3af", fontWeight: 700 },
  result: { marginTop: 16, fontSize: 20, fontWeight: 700, color: "#111827" },
  score: {
    marginTop: 24,
    paddingTop: 16,
    borderTop: "1px solid #f3f4f6",
    color: "#6b7280",
    fontSize: 14,
  },
  resetButton: {
    marginTop: 16,
    padding: "8px 20px",
    fontSize: 14,
    fontWeight: 600,
    color: "#374151",
    background: "#ffffff",
    border: "2px solid #e5e7eb",
    borderRadius: 8,
    cursor: "pointer",
  },
};