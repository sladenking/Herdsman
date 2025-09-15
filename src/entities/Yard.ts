// PIXI is loaded from CDN
import { GameObject } from './GameObject.js';
import { Position } from '../types/GameTypes.js';
import { GAME_CONFIG, COLORS } from '../config/GameConfig.js';

/**
 * Yard class - the destination area where animals are delivered
 */
export class Yard extends GameObject {
    private _size: { width: number; height: number };
    private _text!: PIXI.Text;

    constructor(x: number, y: number) {
        super(x, y);
        this._size = {
            width: GAME_CONFIG.yardWidth,
            height: GAME_CONFIG.yardHeight
        };
        this.createSprite();
        this.createText();
    }

    get size(): { width: number; height: number } {
        return { ...this._size };
    }

    /**
     * Check if a position is inside the yard
     */
    contains(position: Position): boolean {
        const halfWidth = this._size.width / 2;
        const halfHeight = this._size.height / 2;
        
        return position.x >= this._position.x - halfWidth &&
               position.x <= this._position.x + halfWidth &&
               position.y >= this._position.y - halfHeight &&
               position.y <= this._position.y + halfHeight;
    }

    /**
     * Update yard (no specific update logic needed)
     */
    protected onUpdate(deltaTime: number): void {
        // Yard doesn't need updates
    }

    /**
     * Render yard sprite
     */
    protected onRender(): void {
        this._sprite.clear();

        this._sprite.beginFill(COLORS.YARD);
        this._sprite.drawRect(
            -this._size.width / 2,
            -this._size.height / 2,
            this._size.width,
            this._size.height
        );
        this._sprite.endFill();

        this._sprite.lineStyle(2, COLORS.BORDER);
        this._sprite.drawRect(
            -this._size.width / 2,
            -this._size.height / 2,
            this._size.width,
            this._size.height
        );

        this._sprite.addChild(this._text);
    }

    /**
     * Create the yard sprite
     */
    private createSprite(): void {
        this._sprite.interactive = false;
    }

    /**
     * Create the yard text
     */
    private createText(): void {
        this._text = new PIXI.Text('YARD', {
            fontSize: 16,
            fill: COLORS.UI_TEXT,
            fontWeight: 'bold'
        });
        this._text.anchor.set(0.5, 0.5);
        this._text.x = 0;
        this._text.y = 0;
    }
}
