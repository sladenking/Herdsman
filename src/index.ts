import { Game } from './Game.js';
import { GameState } from './types/GameTypes.js';

/**
 * Main entry point
 */
document.addEventListener('DOMContentLoaded', () => {
    try {
        const game = new Game();

        const gameContainer = document.getElementById('gameContainer');
        if (gameContainer) {
            gameContainer.appendChild(game.app.view as HTMLCanvasElement);
        } else {
            console.error('Game container not found!');
        }

        document.addEventListener('keydown', (event) => {
            switch (event.key) {
                case ' ':
                    // Spacebar to pause/resume
                    if (game.gameState === GameState.PLAYING) {
                        game.pause();
                    } else {
                        game.resume();
                    }
                    break;
                case 'r':
                case 'R':
                    // R to reset
                    game.reset();
                    break;
            }
        });
    } catch (error) {
        console.error('Failed to start game:', error);
    }
});
