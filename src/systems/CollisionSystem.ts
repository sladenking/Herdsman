import { Hero } from '../entities/Hero.js';
import { Animal } from '../entities/Animal.js';
import { Yard } from '../entities/Yard.js';
import { GAME_CONFIG } from '../config/GameConfig.js';
import { AnimalState } from '../types/GameTypes.js';

/**
 * Collision System
 */
export class CollisionSystem {
    private _hero: Hero;
    private _animals: Animal[] = [];
    private _yard: Yard;
    private _score: number = 0;

    constructor(hero: Hero, yard: Yard) {
        this._hero = hero;
        this._yard = yard;
    }

    /**
     * Update collision detection for all objects (called every frame)
     */
    update(deltaTime: number): number {
        this.checkHeroAnimalCollisions();
        this.checkAnimalYardCollisions();
        return this._score;
    }

    /**
     * Set the current animals array
     */
    setAnimals(animals: Animal[]): void {
        this._animals = animals;
    }

    /**
     * Check collisions between hero and animals
     * Private method for hero-animal interactions
     */
    private checkHeroAnimalCollisions(): void {
        const followDistance = GAME_CONFIG.animalFollowDistance;
        const maxAnimalsInGroup = GAME_CONFIG.maxAnimalsInGroup;

        for (const animal of this._animals) {
            if (!animal.isActive || animal.isCollected()) continue;

            const distance = this._hero.distanceTo(animal);

            const currentFollowingCount = this._animals.filter(a => 
                a.state === AnimalState.FOLLOWING && a.isActive && a !== animal
            ).length;

            if (distance <= followDistance && currentFollowingCount < maxAnimalsInGroup) {
                if (animal.state !== AnimalState.FOLLOWING) {
                    animal.startFollowing(this._hero);
                }
            }
            else if (animal.state === AnimalState.FOLLOWING && distance > followDistance * 2.5) {
                animal.stopFollowing();
            }
        }
    }

    /**
     * Check collisions between animals and yard
     */
    private checkAnimalYardCollisions(): void {
        for (const animal of this._animals) {
            if (!animal.isActive || animal.isCollected()) continue;

            if (this._yard.contains(animal.position)) {
                if (animal.state === AnimalState.FOLLOWING) {
                    this._score += 1;
                }

                animal.collect();
            }
        }
    }
}
