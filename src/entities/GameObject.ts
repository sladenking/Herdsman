// PIXI is loaded from CDN
import { Position, IGameObject } from '../types/GameTypes';

export abstract class GameObject implements IGameObject {
    protected _position: Position;
    protected _sprite: PIXI.Graphics;
    protected _isActive: boolean = true;

    constructor(x: number, y: number) {
        this._position = { x, y };
        this._sprite = new PIXI.Graphics();
    }

    get position(): Position {
        return { ...this._position };
    }

    set position(pos: Position) {
        this._position = { ...pos };
        this.updateSpritePosition();
    }

    get sprite(): PIXI.Graphics {
        return this._sprite;
    }

    get isActive(): boolean {
        return this._isActive;
    }

    set isActive(active: boolean) {
        this._isActive = active;
        this._sprite.visible = active;
    }

    /**
     * Template method for update cycle
     */
    update(deltaTime: number): void {
        if (!this._isActive) return;
        this.onUpdate(deltaTime);
    }

    /**
     * Template method for rendering
     */
    render(): void {
        if (!this._isActive) return;
        this.onRender();
        this.updateSpritePosition();
    }

    /**
     * Calculate distance to another game object
     */
    distanceTo(other: GameObject): number {
        const dx = this._position.x - other._position.x;
        const dy = this._position.y - other._position.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Calculate distance to a position
     */
    distanceToPosition(pos: Position): number {
        const dx = this._position.x - pos.x;
        const dy = this._position.y - pos.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Abstract methods to be implemented by subclasses
     */
    protected abstract onUpdate(deltaTime: number): void;
    protected abstract onRender(): void;

    /**
     * Update sprite position on screen
     */
    private updateSpritePosition(): void {
        this._sprite.x = this._position.x;
        this._sprite.y = this._position.y;
    }
}
