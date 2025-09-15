// PIXI is loaded from CDN
import { GameObject } from './GameObject.js';
import { Position, IMovable } from '../types/GameTypes.js';
import { GAME_CONFIG, COLORS } from '../config/GameConfig.js';

/**
 * Hero class - the main character controlled by the player
 */
export class Hero extends GameObject implements IMovable {
    private _targetPosition: Position | null = null;
    private _speed: number = 2.0; // pixels per frame (120 px/s at 60 FPS)
    private _isMoving: boolean = false;

    constructor(x: number, y: number) {
        super(x, y);
        this.createSprite();
    }

    /**
     * Move hero to target position
     */
    moveTo(target: Position): void {
        this._targetPosition = { ...target };
        this._isMoving = true;
    }

    /**
     * Check if hero is currently moving
     */
    isMoving(): boolean {
        return this._isMoving;
    }

    /**
     * Get current target position
     */
    get targetPosition(): Position | null {
        return this._targetPosition ? { ...this._targetPosition } : null;
    }

    /**
     * Update hero position and movement logic
     */
    protected onUpdate(deltaTime: number): void {
        if (!this._targetPosition || !this._isMoving) return;

        const dx = this._targetPosition.x - this._position.x;
        const dy = this._targetPosition.y - this._position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const moveDistance = this._speed * deltaTime;
        const moveX = (dx / distance) * moveDistance;
        const moveY = (dy / distance) * moveDistance;

        this._position.x += moveX;
        this._position.y += moveY;

        const newDistance = Math.sqrt(
            Math.pow(this._targetPosition.x - this._position.x, 2) + 
            Math.pow(this._targetPosition.y - this._position.y, 2)
        );

        if (newDistance < 1 || (dx * (this._targetPosition.x - this._position.x) < 0 && dy * (this._targetPosition.y - this._position.y) < 0)) {
            this._position = { ...this._targetPosition };
            this._targetPosition = null;
            this._isMoving = false;
            return;
        }

        this.constrainToField();
    }

    /**
     * Render hero sprite
     */
    protected onRender(): void {
        this._sprite.clear();
        this._sprite.beginFill(COLORS.HERO);
        this._sprite.drawCircle(0, 0, GAME_CONFIG.heroRadius);
        this._sprite.endFill();

        this._sprite.beginFill(0xffffff);
        this._sprite.drawCircle(0, 0, 4);
        this._sprite.endFill();
    }

    /**
     * Create the hero sprite
     */
    private createSprite(): void {
        this._sprite.interactive = false;
    }

    /**
     * Keep hero within game field boundaries
     */
    private constrainToField(): void {
        const radius = GAME_CONFIG.heroRadius;
        this._position.x = Math.max(radius, Math.min(GAME_CONFIG.fieldWidth - radius, this._position.x));
        this._position.y = Math.max(radius, Math.min(GAME_CONFIG.fieldHeight - radius, this._position.y));
    }
}
