// PIXI is loaded from CDN
import { Hero } from './entities/Hero.js';
import { Animal } from './entities/Animal.js';
import { Yard } from './entities/Yard.js';
import { AnimalSpawner } from './systems/AnimalSpawner.js';
import { CollisionSystem } from './systems/CollisionSystem.js';
import { GAME_CONFIG, COLORS } from './config/GameConfig.js';
import { GameState } from './types/GameTypes.js';

/**
 * Main Game Class
 * Manages all game systems and entities
 */
export class Game {
    private readonly _app: PIXI.Application;
    private _hero!: Hero;
    private _yard!: Yard;
    private _animals: Animal[] = [];
    private _animalSpawner!: AnimalSpawner;
    private _collisionSystem!: CollisionSystem;
    private _gameState: GameState = GameState.PLAYING;
    private _score: number = 0;
    private _scoreText!: PIXI.Text;
    private _lastTime: number = 0;

    constructor() {
        this._app = new PIXI.Application({
            width: GAME_CONFIG.fieldWidth,
            height: GAME_CONFIG.fieldHeight,
            backgroundColor: COLORS.FIELD,
            antialias: true
        });

        this.initializeGame();
        this.setupEventListeners();
        this.startGameLoop();
    }

    /**
     * Get the PIXI Application instance
     */
    get app(): PIXI.Application {
        return this._app;
    }

    /**
     * Get current game state
     */
    get gameState(): GameState {
        return this._gameState;
    }

    /**
     * Initialize all game components
     */
    private initializeGame(): void {
        this.createGameField();

        const yardX = GAME_CONFIG.fieldWidth - GAME_CONFIG.yardWidth / 2 - 20;
        const yardY = GAME_CONFIG.fieldHeight - GAME_CONFIG.yardHeight / 2 - 20;
        this._yard = new Yard(yardX, yardY);
        this._app.stage.addChild(this._yard.sprite);

        const heroX = GAME_CONFIG.fieldWidth / 2;
        const heroY = GAME_CONFIG.fieldHeight / 2;
        this._hero = new Hero(heroX, heroY);
        this._app.stage.addChild(this._hero.sprite);

        this._animalSpawner = new AnimalSpawner();
        this._animalSpawner.setHero(this._hero);
        this._collisionSystem = new CollisionSystem(this._hero, this._yard);

        this.createUI();
        this.spawnInitialAnimals();
    }

    /**
     * Create the game field background
     */
    private createGameField(): void {
        const field = new PIXI.Graphics();

        field.beginFill(COLORS.FIELD);
        field.drawRect(0, 0, GAME_CONFIG.fieldWidth, GAME_CONFIG.fieldHeight);
        field.endFill();
        field.lineStyle(3, COLORS.BORDER);
        field.drawRect(0, 0, GAME_CONFIG.fieldWidth, GAME_CONFIG.fieldHeight);

        this._app.stage.addChild(field);
    }

    /**
     * Create UI elements
     */
    private createUI(): void {
        this._scoreText = new PIXI.Text('Score: 0', {
            fontSize: 24,
            fill: COLORS.UI_TEXT,
            fontWeight: 'bold'
        });
        this._scoreText.x = 10;
        this._scoreText.y = 10;
        this._app.stage.addChild(this._scoreText);
    }

    /**
     * Spawn initial animals
     */
    private spawnInitialAnimals(): void {
        const initialAnimalCount = 8;
        for (let i = 0; i < initialAnimalCount; i++) {
            const animal = this.spawnRandomAnimal();
            if (animal) {
                this._animals.push(animal);
                this._app.stage.addChild(animal.sprite);
            }
        }
    }

    /**
     * Spawn a single animal at random position
     */
    private spawnRandomAnimal(): Animal | null {
        const margin = 50;
        const minDistanceFromHero = 100;
        const maxAttempts = 20;
        
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            const x = margin + Math.random() * (GAME_CONFIG.fieldWidth - 2 * margin);
            const y = margin + Math.random() * (GAME_CONFIG.fieldHeight - 2 * margin);

            const heroDistance = Math.sqrt(
                Math.pow(x - this._hero.position.x, 2) + 
                Math.pow(y - this._hero.position.y, 2)
            );
            
            if (heroDistance >= minDistanceFromHero) {
                return new Animal(x, y);
            }
        }

        return null;
    }

    /**
     * Setup event listeners
     */
    private setupEventListeners(): void {
        this._app.stage.interactive = true;
        this._app.stage.on('pointerdown', this.onPointerDown.bind(this));
    }

    /**
     * Handle pointer down events
     */
    private onPointerDown(event: PIXI.FederatedPointerEvent): void {
        if (this._gameState !== GameState.PLAYING) return;

        const position = event.global;
        this._hero.moveTo(position);
    }

    /**
     * Start the main game loop
     */
    private startGameLoop(): void {
        this._app.ticker.add((deltaTime: number) => this.gameLoop(deltaTime));
    }

    /**
     * Main game loop
     */
    private gameLoop(deltaTime: number): void {
        if (this._gameState !== GameState.PLAYING) return;

        this.update(deltaTime);
        this.render();
    }

    /**
     * Update all game systems
     */
    private update(deltaTime: number): void {
        this._hero.update(deltaTime);

        this._animals.forEach(animal => animal.update(deltaTime));

        const newAnimals = this._animalSpawner.update(deltaTime);
        newAnimals.forEach(animal => {
            this._animals.push(animal);
            this._app.stage.addChild(animal.sprite);
        });

        this._collisionSystem.setAnimals(this._animals);
        this._score = this._collisionSystem.update(deltaTime);

        this._animals = this._animals.filter(animal => {
            if (!animal.isActive) {
                this._app.stage.removeChild(animal.sprite);
                return false;
            }
            return true;
        });

        this.updateUI();
    }

    /**
     * Render all game objects
     */
    private render(): void {
        this._hero.render();

        this._animals.forEach(animal => animal.render());

        this._yard.render();
    }

    /**
     * Update UI elements
     */
    private updateUI(): void {
        this._scoreText.text = `Score: ${this._score}`;
    }

    /**
     * Pause the game
     */
    pause(): void {
        this._gameState = GameState.PAUSED;
    }

    /**
     * Resume the game
     */
    resume(): void {
        this._gameState = GameState.PLAYING;
    }

    /**
     * Reset the game
     */
    reset(): void {
        this._score = 0;
        this._gameState = GameState.PLAYING;

        this._hero.position = {
            x: GAME_CONFIG.fieldWidth / 2,
            y: GAME_CONFIG.fieldHeight / 2
        };

        this._animals.forEach(animal => {
            this._app.stage.removeChild(animal.sprite);
        });
        this._animals = [];
        this._animalSpawner.clearAll();

        this.spawnInitialAnimals();
    }
}
