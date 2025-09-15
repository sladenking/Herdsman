import { Animal } from '../entities/Animal.js';
import { GAME_CONFIG } from '../config/GameConfig.js';
import { Hero } from '../entities/Hero.js';

/**
 * Animal Spawner System
 */
export class AnimalSpawner {
    private _spawnTimer: number = 0;
    private _spawnInterval: number = GAME_CONFIG.animalSpawnInterval;
    private _animals: Animal[] = [];
    private _maxAnimals: number = GAME_CONFIG.maxAnimalsOnField;
    private _hero: Hero | null = null;

    constructor() {
        this.resetSpawnTimer();
    }

    /**
     * Update spawner logic
     */
    update(deltaTime: number): Animal[] {
        const newAnimals: Animal[] = [];

        this._animals = this._animals.filter(animal => animal.isActive);
        
        this._spawnTimer += deltaTime;
        
        if (this._spawnTimer >= this._spawnInterval && this._animals.length < this._maxAnimals) {
            const spawnCount = Math.min(
                GAME_CONFIG.animalSpawnCount,
                this._maxAnimals - this._animals.length
            );
            
            for (let i = 0; i < spawnCount; i++) {
                const animal = this.spawnAnimal();
                if (animal) {
                    this._animals.push(animal);
                    newAnimals.push(animal);
                }
            }
            
            this.resetSpawnTimer();
        }
        
        return newAnimals;
    }

    /**
     * Set the hero reference for spawn avoidance
     */
    setHero(hero: Hero): void {
        this._hero = hero;
    }

    /**
     * Get all active animals
     */
    get animals(): Animal[] {
        return this._animals.filter(animal => animal.isActive);
    }

    /**
     * Remove an animal from the spawner
     */
    removeAnimal(animal: Animal): void {
        const index = this._animals.indexOf(animal);
        if (index > -1) {
            this._animals.splice(index, 1);
        }
    }

    /**
     * Spawn a single animal at a random position
     */
    private spawnAnimal(): Animal | null {
        const position = this.generateRandomPosition();
        if (!position) return null;
        
        return new Animal(position.x, position.y);
    }

    /**
     * Generate a random position for spawning
     */
    private generateRandomPosition(): { x: number; y: number } | null {
        const margin = 50;
        const maxAttempts = 25;
        const minDistanceFromAnimals = 60;
        const minDistanceFromHero = 100;

        const zones = this.divideFieldIntoZones();
        
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            const zone = zones[attempt % zones.length];
            const x = zone.x + Math.random() * zone.width;
            const y = zone.y + Math.random() * zone.height;
            
            let validPosition = true;

            if (this._hero) {
                const heroDistance = Math.sqrt(
                    Math.pow(x - this._hero.position.x, 2) + 
                    Math.pow(y - this._hero.position.y, 2)
                );
                
                if (heroDistance < minDistanceFromHero) {
                    validPosition = false;
                    continue;
                }
            }

            for (const animal of this._animals) {
                const distance = Math.sqrt(
                    Math.pow(x - animal.position.x, 2) + 
                    Math.pow(y - animal.position.y, 2)
                );
                
                if (distance < minDistanceFromAnimals) {
                    validPosition = false;
                    break;
                }
            }
            
            if (validPosition) {
                return { x, y };
            }
        }

        return {
            x: margin + Math.random() * (GAME_CONFIG.fieldWidth - 2 * margin),
            y: margin + Math.random() * (GAME_CONFIG.fieldHeight - 2 * margin)
        };
    }

    /**
     * Divide the field into zones for better spawn distribution
     */
    private divideFieldIntoZones(): { x: number; y: number; width: number; height: number }[] {
        const margin = 50;
        const zones = [];
        const zoneWidth = (GAME_CONFIG.fieldWidth - 2 * margin) / 3;
        const zoneHeight = (GAME_CONFIG.fieldHeight - 2 * margin) / 2;

        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                zones.push({
                    x: margin + col * zoneWidth,
                    y: margin + row * zoneHeight,
                    width: zoneWidth,
                    height: zoneHeight
                });
            }
        }
        
        return zones;
    }

    /**
     * Reset the spawn timer with some randomness
     */
    private resetSpawnTimer(): void {
        // Add some randomness to spawn interval (±25%)
        const variation = 0.25;
        const randomFactor = 1 + (Math.random() - 0.5) * 2 * variation;
        this._spawnTimer = 0;
        this._spawnInterval = GAME_CONFIG.animalSpawnInterval * randomFactor;
    }

    /**
     * Clear all animals
     */
    clearAll(): void {
        this._animals.forEach(animal => animal.isActive = false);
        this._animals = [];
    }
}
