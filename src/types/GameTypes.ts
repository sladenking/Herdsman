/**
 * Game Types and Interfaces
 * Defines the core data structures used throughout the game
 */

export interface Position {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export interface GameConfig {
    fieldWidth: number;
    fieldHeight: number;
    heroRadius: number;
    animalRadius: number;
    yardWidth: number;
    yardHeight: number;
    maxAnimalsInGroup: number;
    animalFollowDistance: number;
    animalSpawnInterval: number;
    animalSpawnCount: number;
    maxAnimalsOnField: number;
}

export interface IGameObject {
    position: Position;
    update(deltaTime: number): void;
    render(): void;
}

export interface IMovable {
    moveTo(target: Position): void;
    isMoving(): boolean;
}

export interface ICollectible {
    isCollected(): boolean;
    collect(): void;
}

export enum AnimalState {
    IDLE = 'idle',
    FOLLOWING = 'following',
    PATROLLING = 'patrolling'
}

export enum GameState {
    PLAYING = 'playing',
    PAUSED = 'paused'
}
