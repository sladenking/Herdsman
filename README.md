# Herdsman Game

A simple 2D prototype game where the player controls a hero to collect animals and bring them to a yard. Built with TypeScript and PixiJS.

## Game Mechanics

1. **Hero Movement**: Click anywhere on the field to move the red hero
2. **Animal Collection**: When hero gets close to white animals, they start following (max 5)
3. **Scoring**: Bring following animals to the yellow yard to earn points
4. **Animal Behavior**: Animals patrol randomly when not following the hero
5. **Spawning**: New animals spawn periodically at random locations

## Controls

- **Mouse Click**: Move hero to clicked position
- **Spacebar**: Pause/Resume game
- **R**: Reset game

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:8080`

## Project Structure

```
src/
├── types/
│   └── GameTypes.ts          # Type definitions and interfaces
├── config/
│   └── GameConfig.ts         # Game configuration and constants
├── entities/
│   ├── GameObject.ts         # Abstract base class for all game objects
│   ├── Hero.ts              # Player-controlled hero
│   ├── Animal.ts            # Collectible animals with AI behavior
│   └── Yard.ts              # Destination point
├── systems/
│   ├── AnimalSpawner.ts     # Animal spawning system
│   └── CollisionSystem.ts   # Collision detection and scoring
├── Game.ts                  # Main game class and game loop
└── index.ts                 # Entry point
```