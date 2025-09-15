// PIXI is loaded from CDN
import { GameObject } from './GameObject.js';
import { Position, AnimalState, ICollectible } from '../types/GameTypes.js';
import { GAME_CONFIG, COLORS } from '../config/GameConfig.js';

/**
 * Animal class - represents collectible animals in the game
 * Implements ICollectible interface for collection mechanics
 * Uses State pattern for different behaviors (idle, following, patrolling)
 */
export class Animal extends GameObject implements ICollectible {
    private _state: AnimalState = AnimalState.IDLE;
    private _isCollected: boolean = false;
    private _followTarget: GameObject | null = null;
    private _baseSpeed: number = 1.0; // 60 px/s at 60 FPS
    private _followSpeed: number = 1.5; // 90 px/s at 60 FPS
    private _patrolTarget: Position | null = null;
    private _patrolTimer: number = 0;
    private _patrolInterval: number = 0;

    constructor(x: number, y: number) {
        super(x, y);
        this.generateRandomPatrolInterval();
        this.generatePatrolTarget();
    }

    get state(): AnimalState {
        return this._state;
    }

    /**
     * Start following a target (hero)
     */
    startFollowing(target: GameObject): void {
        if (this._isCollected) return;
        
        this._followTarget = target;
        this._state = AnimalState.FOLLOWING;
        this._patrolTarget = null;
        this._patrolTimer = 0;
    }

    /**
     * Stop following and return to idle state
     */
    stopFollowing(): void {
        this._followTarget = null;
        this._state = AnimalState.IDLE;
        this.generatePatrolTarget();
    }

    /**
     * Check if animal is collected
     */
    isCollected(): boolean {
        return this._isCollected;
    }

    /**
     * Collect the animal
     */
    collect(): void {
        this._isCollected = true;
        this._state = AnimalState.IDLE;
        this._followTarget = null;
        this.isActive = false;
    }

    /**
     * Update animal behavior based on current state
     */
    protected onUpdate(deltaTime: number): void {
        if (this._isCollected) return;

        switch (this._state) {
            case AnimalState.FOLLOWING:
                this.updateFollowing(deltaTime);
                break;
            case AnimalState.PATROLLING:
                this.updatePatrolling(deltaTime);
                break;
            case AnimalState.IDLE:
                this.updateIdle(deltaTime);
                break;
        }
    }

    /**
     * Render animal sprite based on current state
     */
    protected onRender(): void {
        this._sprite.clear();

        const color = this._state === AnimalState.FOLLOWING ? COLORS.ANIMAL_FOLLOWING : COLORS.ANIMAL;
        
        this._sprite.beginFill(color);
        this._sprite.drawCircle(0, 0, GAME_CONFIG.animalRadius);
        this._sprite.endFill();

        if (this._state === AnimalState.FOLLOWING) {
            this._sprite.beginFill(0xffffff);
            this._sprite.drawCircle(0, 0, 3);
            this._sprite.endFill();
        }
    }

    /**
     * Update following behavior
     */
    private updateFollowing(deltaTime: number): void {
        if (!this._followTarget) {
            this._state = AnimalState.IDLE;
            return;
        }

        const distance = this.distanceTo(this._followTarget);
        const followDistance = GAME_CONFIG.animalFollowDistance;

        if (distance > followDistance * 4) {
            this.stopFollowing();
            return;
        }

        this.moveTowards(this._followTarget.position, deltaTime);
    }

    /**
     * Update patrolling behavior
     */
    private updatePatrolling(deltaTime: number): void {
        if (!this._patrolTarget) {
            this.generatePatrolTarget();
            return;
        }

        const distance = this.distanceToPosition(this._patrolTarget);
        
        if (distance < 10) {
            this.generatePatrolTarget();
        } else {
            // Move towards patrol target
            this.moveTowards(this._patrolTarget, deltaTime);
        }
    }

    /**
     * Update idle behavior
     */
    private updateIdle(deltaTime: number): void {
        this._patrolTimer += deltaTime;
        
        if (this._patrolTimer >= this._patrolInterval) {
            this._state = AnimalState.PATROLLING;
            this._patrolTimer = 0;
            this.generatePatrolTarget();
            this.generateRandomPatrolInterval();
        }
    }

    /**
     * Move towards a target position
     */
    private moveTowards(target: Position, deltaTime: number): void {
        const dx = target.x - this._position.x;
        const dy = target.y - this._position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 5) return;

        let currentSpeed = this._state === AnimalState.FOLLOWING ? this._followSpeed : this._baseSpeed;

        if (this._state === AnimalState.FOLLOWING && this._followTarget) {
            const distanceToTarget = this.distanceTo(this._followTarget);
            const followDistance = GAME_CONFIG.animalFollowDistance;

            if (distanceToTarget > followDistance * 1.5) {
                currentSpeed *= 1.3; // 30% speed boost
            }
            else if (distanceToTarget < followDistance * 0.5) {
                currentSpeed *= 0.8; // 20% speed reduction
            }
        }
        
        const moveDistance = currentSpeed * deltaTime;
        const moveX = (dx / distance) * moveDistance;
        const moveY = (dy / distance) * moveDistance;

        this._position.x += moveX;
        this._position.y += moveY;

        this.constrainToField();
    }

    /**
     * Generate a random patrol interval for this animal
     */
    private generateRandomPatrolInterval(): void {
        const minInterval = 90;  // 1.5 sec
        const maxInterval = 240; // 4 sec
        this._patrolInterval = minInterval + Math.random() * (maxInterval - minInterval);
    }

    /**
     * Generate a random patrol target
     */
    private generatePatrolTarget(): void {
        const margin = 50;
        this._patrolTarget = {
            x: margin + Math.random() * (GAME_CONFIG.fieldWidth - 2 * margin),
            y: margin + Math.random() * (GAME_CONFIG.fieldHeight - 2 * margin)
        };
    }

    /**
     * Keep animal within game field boundaries
     */
    private constrainToField(): void {
        const radius = GAME_CONFIG.animalRadius;
        this._position.x = Math.max(radius, Math.min(GAME_CONFIG.fieldWidth - radius, this._position.x));
        this._position.y = Math.max(radius, Math.min(GAME_CONFIG.fieldHeight - radius, this._position.y));
    }
}
