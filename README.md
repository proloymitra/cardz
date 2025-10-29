# 🎮 Mobile Memory Game

A vibrant and engaging card memory game with 50 progressive levels, designed for mobile devices with touch controls and responsive design.

## 🌟 Features

### Core Gameplay
- **50 Progressive Levels**: Starting with 2 card pairs and increasing to 25 pairs
- **Timer-Based Challenge**: Complete each level before time runs out
- **Lives System**: 3 lives per game, lose one when timer expires
- **Score Tracking**: Earn points for successful matches

### Power-Ups
- **👁️ Reveal**: Briefly shows all unmatched cards for 2 seconds
- **❄️ Freeze Time**: Prevents life loss for 10 seconds
- **💡 Hint**: Highlights a matching pair with pulsing animation

### Design
- **Mobile-Optimized**: Perfect portrait orientation for all mobile screens
- **Vibrant Visuals**: Colorful gradient backgrounds and smooth animations
- **Responsive Layout**: Adapts to any screen size
- **Touch-Friendly**: Large, easy-to-tap cards with visual feedback

### Game States
- **Start Menu**: Welcoming screen with animated start button
- **Level Progression**: Centered announcements when levels are completed
- **Game Over**: Options to restart, continue (watch ad), or exit
- **Victory**: Special screen for completing all 50 levels

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/mobile-memory-game.git
cd mobile-memory-game

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The game will be available at `http://localhost:3000`

### Build for Production

```bash
# Create production build
pnpm build

# Preview production build
pnpm preview
```

## 📱 How to Play

1. **Start the Game**: Click "Start Game" on the menu screen
2. **Match Cards**: Tap cards to flip them and find matching pairs
3. **Beat the Timer**: Complete all matches before time runs out
4. **Use Power-Ups**: Strategically use power-ups to help complete difficult levels
5. **Progress Through Levels**: Each level increases in difficulty with more card pairs
6. **Manage Lives**: You have 3 lives - lose one each time the timer expires
7. **Reach Level 50**: Complete all 50 levels to win the game!

## 🎯 Game Mechanics

### Difficulty Progression
- **Levels 1-2**: 2 card pairs (4 cards)
- **Levels 3-4**: 3 card pairs (6 cards)
- **Levels 5-6**: 4 card pairs (8 cards)
- **And so on...** up to 25 pairs (50 cards) at level 50

### Timer System
- Base time: 60 seconds
- Adjusts based on level difficulty
- Additional time granted for more card pairs
- Lose a life when timer reaches zero

### Power-Up Cooldowns
- Each power-up has a 3-second cooldown after use
- Use strategically for maximum benefit
- Cooldown timer displayed on power-up buttons

## 🛠️ Technology Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **TypeScript**: For type safety
- **Routing**: Wouter (lightweight routing)

## 📂 Project Structure

```
mobile-memory-game/
├── client/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components (Home.tsx)
│   │   ├── contexts/    # React contexts
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utility functions
│   │   ├── App.tsx      # Main app component
│   │   └── main.tsx     # Entry point
│   └── index.html       # HTML template
├── dist/                # Production build output
├── netlify.toml         # Netlify configuration
└── package.json         # Project dependencies
```

## 🚀 Deployment

### Deploy to Netlify

1. **Via Netlify UI**:
   - Connect your GitHub repository
   - Set build command: `pnpm install && pnpm build`
   - Set publish directory: `dist/public`
   - Deploy!

2. **Via Netlify CLI**:
   ```bash
   netlify deploy --prod --dir=dist/public
   ```

See [DEPLOYMENT_INSTRUCTIONS.md](./DEPLOYMENT_INSTRUCTIONS.md) for detailed deployment guide.

## 🎨 Customization

### Modify Card Emojis
Edit the `CARD_EMOJIS` array in `client/src/pages/Home.tsx`:

```typescript
const CARD_EMOJIS = [
  "🎮", "🎯", "🎨", // ... add your own emojis
];
```

### Adjust Difficulty
Modify these constants in `client/src/pages/Home.tsx`:

```typescript
const MAX_LEVEL = 50;           // Total number of levels
const INITIAL_LIVES = 3;        // Starting lives
```

### Change Colors
Edit gradient colors in the component styles or modify Tailwind configuration.

## 🐛 Known Issues

None at this time. Please report any bugs by creating an issue.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Created with ❤️ for mobile gaming enthusiasts

## 🎮 Play Now!

[Live Demo](https://your-netlify-url.netlify.app) *(Update with your deployed URL)*

---

**Enjoy the game and challenge yourself to beat all 50 levels!** 🏆
