import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Game constants
const MAX_LEVEL = 50;
const INITIAL_LIVES = 3;
const CARD_EMOJIS = [
  "🎮", "🎯", "🎨", "🎭", "🎪", "🎬", "🎤", "🎧", "🎼", "🎹",
  "🎺", "🎻", "🎸", "🥁", "🎲", "🎰", "🎳", "🎾", "🎿", "⛷️",
  "🏀", "⚽", "⚾", "🥎", "🏐", "🏈", "🏉", "🎱", "🏓", "🏸",
  "🏒", "🏑", "🥍", "🏏", "⛳", "🏹", "🎣", "🥊", "🥋", "🥅",
  "⛸️", "🥌", "🛷", "🛹", "🛼", "🏆", "🥇", "🥈", "🥉", "🏅"
];

type GameState = "menu" | "playing" | "levelComplete" | "gameOver" | "gameComplete";
type PowerUpType = "reveal" | "freeze" | "hint";

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface PowerUp {
  type: PowerUpType;
  active: boolean;
  cooldown: number;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [timer, setTimer] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [powerUps, setPowerUps] = useState<Record<PowerUpType, PowerUp>>({
    reveal: { type: "reveal", active: false, cooldown: 0 },
    freeze: { type: "freeze", active: false, cooldown: 0 },
    hint: { type: "hint", active: false, cooldown: 0 }
  });

  // Calculate pairs based on level
  const getPairsForLevel = (lvl: number) => {
    return Math.min(2 + Math.floor((lvl - 1) / 2), 25);
  };

  // Calculate time limit based on level
  const getTimeForLevel = (lvl: number) => {
    const pairs = getPairsForLevel(lvl);
    return Math.max(30, 60 - Math.floor(lvl / 5) * 5 + pairs * 2);
  };

  // Initialize cards for current level
  const initializeCards = useCallback(() => {
    const pairs = getPairsForLevel(level);
    const selectedEmojis = CARD_EMOJIS.slice(0, pairs);
    const cardPairs = [...selectedEmojis, ...selectedEmojis];
    
    const shuffled = cardPairs
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(shuffled);
    setFlippedCards([]);
    setTimeLeft(getTimeForLevel(level));
  }, [level]);

  // Start game
  const startGame = () => {
    setLevel(1);
    setLives(INITIAL_LIVES);
    setScore(0);
    setGameState("playing");
    initializeCards();
  };

  // Handle card click
  const handleCardClick = (cardId: number) => {
    if (gameState !== "playing") return;
    if (flippedCards.length >= 2) return;
    if (flippedCards.includes(cardId)) return;
    if (cards[cardId].isMatched) return;

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    setCards(prev => prev.map(card =>
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(card =>
            card.id === first || card.id === second
              ? { ...card, isMatched: true }
              : card
          ));
          setFlippedCards([]);
          setScore(prev => prev + 100);
          
          // Check if level complete
          const allMatched = cards.every(card =>
            card.isMatched || card.id === first || card.id === second
          );
          if (allMatched) {
            setTimeout(() => {
              setGameState("levelComplete");
            }, 500);
          }
        }, 600);
      } else {
        // No match - flip back
        setTimeout(() => {
          setCards(prev => prev.map(card =>
            card.id === first || card.id === second
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Next level
  const nextLevel = () => {
    if (level >= MAX_LEVEL) {
      setGameState("gameComplete");
    } else {
      setLevel(prev => prev + 1);
      setGameState("playing");
    }
  };

  // Use power-up
  const usePowerUp = (type: PowerUpType) => {
    if (powerUps[type].cooldown > 0) return;
    if (gameState !== "playing") return;

    setPowerUps(prev => ({
      ...prev,
      [type]: { ...prev[type], active: true, cooldown: 3 }
    }));

    if (type === "reveal") {
      // Reveal all cards for 2 seconds
      setCards(prev => prev.map(card =>
        card.isMatched ? card : { ...card, isFlipped: true }
      ));
      setTimeout(() => {
        setCards(prev => prev.map(card =>
          card.isMatched || flippedCards.includes(card.id)
            ? card
            : { ...card, isFlipped: false }
        ));
        setPowerUps(p => ({ ...p, reveal: { ...p.reveal, active: false } }));
      }, 2000);
    } else if (type === "freeze") {
      // Freeze timer for 10 seconds
      setTimeout(() => {
        setPowerUps(p => ({ ...p, freeze: { ...p.freeze, active: false } }));
      }, 10000);
    } else if (type === "hint") {
      // Highlight a matching pair
      const unmatched = cards.filter(c => !c.isMatched);
      const emojis = Array.from(new Set(unmatched.map(c => c.emoji)));
      if (emojis.length > 0) {
        const targetEmoji = emojis[0];
        const hintCards = cards
          .filter(c => c.emoji === targetEmoji && !c.isMatched)
          .slice(0, 2);
        
        hintCards.forEach(card => {
          const element = document.getElementById(`card-${card.id}`);
          if (element) {
            element.classList.add("hint-pulse");
            setTimeout(() => {
              element.classList.remove("hint-pulse");
            }, 2000);
          }
        });
      }
      setTimeout(() => {
        setPowerUps(p => ({ ...p, hint: { ...p.hint, active: false } }));
      }, 2000);
    }
  };

  // Timer effect
  useEffect(() => {
    if (gameState !== "playing") return;
    if (powerUps.freeze.active) return;

    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time's up - lose a life
          setLives(current => {
            const newLives = current - 1;
            if (newLives <= 0) {
              setGameState("gameOver");
            } else {
              // Reset level with one less life
              initializeCards();
            }
            return newLives;
          });
          return getTimeForLevel(level);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState, powerUps.freeze.active, level, initializeCards]);

  // Power-up cooldown effect
  useEffect(() => {
    const interval = setInterval(() => {
      setPowerUps(prev => {
        const updated = { ...prev };
        (Object.keys(updated) as PowerUpType[]).forEach(key => {
          if (updated[key].cooldown > 0) {
            updated[key] = { ...updated[key], cooldown: updated[key].cooldown - 1 };
          }
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Initialize cards when level changes
  useEffect(() => {
    if (gameState === "playing") {
      initializeCards();
    }
  }, [level, gameState, initializeCards]);

  // Menu screen
  if (gameState === "menu") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500">
        <div className="text-center space-y-8 p-8">
          <h1 className="text-6xl font-bold text-white animate-bounce">
            🎮 Memory Card Adventure
          </h1>
          <p className="text-2xl text-white">Match cards, beat 50 levels!</p>
          <Button
            onClick={startGame}
            size="lg"
            className="text-2xl px-12 py-8 bg-white text-purple-600 hover:bg-purple-100 animate-pulse"
          >
            Start Game
          </Button>
        </div>
      </div>
    );
  }

  // Level complete screen
  if (gameState === "levelComplete") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 via-blue-500 to-purple-600">
        <div className="text-center space-y-8 p-8">
          <h1 className="text-5xl font-bold text-white animate-bounce">
            🎉 Level {level} Complete!
          </h1>
          <p className="text-3xl text-white">Get ready for Level {level + 1}</p>
          <div className="text-2xl text-white space-y-2">
            <p>Score: {score}</p>
            <p>Lives: {"❤️".repeat(lives)}</p>
          </div>
          <Button
            onClick={nextLevel}
            size="lg"
            className="text-2xl px-12 py-8 bg-white text-blue-600 hover:bg-blue-100"
          >
            Next Level
          </Button>
        </div>
      </div>
    );
  }

  // Game over screen
  if (gameState === "gameOver") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500">
        <div className="text-center space-y-8 p-8">
          <h1 className="text-5xl font-bold text-white">Game Over</h1>
          <p className="text-3xl text-white">Level Reached: {level}</p>
          <p className="text-2xl text-white">Final Score: {score}</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={startGame}
              size="lg"
              className="text-xl px-8 py-6 bg-white text-red-600 hover:bg-red-100"
            >
              Restart Game
            </Button>
            <Button
              onClick={() => {
                setLives(INITIAL_LIVES);
                setGameState("playing");
                initializeCards();
              }}
              size="lg"
              className="text-xl px-8 py-6 bg-yellow-400 text-gray-800 hover:bg-yellow-300"
            >
              Watch Ad & Continue
            </Button>
            <Button
              onClick={() => setGameState("menu")}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-red-600"
            >
              Exit
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Game complete screen
  if (gameState === "gameComplete") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600">
        <div className="text-center space-y-8 p-8">
          <h1 className="text-6xl font-bold text-white animate-bounce">
            🏆 Congratulations!
          </h1>
          <p className="text-3xl text-white">You completed all 50 levels!</p>
          <p className="text-2xl text-white">Final Score: {score}</p>
          <Button
            onClick={() => setGameState("menu")}
            size="lg"
            className="text-2xl px-12 py-8 bg-white text-purple-600 hover:bg-purple-100"
          >
            Back to Menu
          </Button>
        </div>
      </div>
    );
  }

  // Playing screen
  const gridCols = getPairsForLevel(level) <= 6 ? 4 : getPairsForLevel(level) <= 12 ? 4 : 6;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-4">
        <div className="bg-white/90 backdrop-blur rounded-lg p-4 shadow-lg">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="text-lg font-bold">Level {level}/{MAX_LEVEL}</div>
            <div className="text-lg font-bold">Score: {score}</div>
            <div className="text-lg font-bold">Lives: {"❤️".repeat(lives)}</div>
            <div className={`text-lg font-bold ${timeLeft <= 10 ? "text-red-600 animate-pulse" : ""}`}>
              ⏱️ {timeLeft}s
            </div>
          </div>
        </div>
      </div>

      {/* Power-ups */}
      <div className="max-w-4xl mx-auto mb-4">
        <div className="flex gap-2 justify-center flex-wrap">
          <Button
            onClick={() => usePowerUp("reveal")}
            disabled={powerUps.reveal.cooldown > 0}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            👁️ Reveal {powerUps.reveal.cooldown > 0 && `(${powerUps.reveal.cooldown}s)`}
          </Button>
          <Button
            onClick={() => usePowerUp("freeze")}
            disabled={powerUps.freeze.cooldown > 0 || powerUps.freeze.active}
            className="bg-cyan-500 hover:bg-cyan-600 text-white"
          >
            ❄️ Freeze {powerUps.freeze.active ? "(Active)" : powerUps.freeze.cooldown > 0 ? `(${powerUps.freeze.cooldown}s)` : ""}
          </Button>
          <Button
            onClick={() => usePowerUp("hint")}
            disabled={powerUps.hint.cooldown > 0}
            className="bg-yellow-500 hover:bg-yellow-600 text-white"
          >
            💡 Hint {powerUps.hint.cooldown > 0 && `(${powerUps.hint.cooldown}s)`}
          </Button>
        </div>
      </div>

      {/* Game board */}
      <div className="max-w-4xl mx-auto">
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`
          }}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              id={`card-${card.id}`}
              onClick={() => handleCardClick(card.id)}
              className={`
                aspect-square flex items-center justify-center text-4xl cursor-pointer
                transition-all duration-300 transform hover:scale-105
                ${card.isMatched ? "opacity-50 bg-green-200" : "bg-white hover:bg-gray-100"}
                ${card.isFlipped || card.isMatched ? "" : "bg-gradient-to-br from-purple-400 to-pink-400"}
              `}
            >
              {card.isFlipped || card.isMatched ? card.emoji : "?"}
            </Card>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes hint-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.7); }
          50% { transform: scale(1.1); box-shadow: 0 0 20px 10px rgba(255, 215, 0, 0); }
        }
        .hint-pulse {
          animation: hint-pulse 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
