import { GameConfig } from '../types/GameTypes';

/**
 * Game Configuration
 */
export const GAME_CONFIG: GameConfig = {
    fieldWidth: 800,
    fieldHeight: 600,
    heroRadius: 20,
    animalRadius: 12,
    yardWidth: 100,
    yardHeight: 80,
    maxAnimalsInGroup: 5,
    animalFollowDistance: 50,
    animalSpawnInterval: 180, // 3 seconds at 60 FPS (3 * 60)
    animalSpawnCount: 2,
    maxAnimalsOnField: 15
};

/**
 * Colors used throughout the game
 */
export const COLORS = {
    FIELD: 0x2ecc71,
    HERO: 0xe74c3c,
    ANIMAL: 0xffffff,
    YARD: 0xf1c40f,
    ANIMAL_FOLLOWING: 0x3498db,
    UI_TEXT: 0x2c3e50,
    BORDER: 0x34495e
} as const;

