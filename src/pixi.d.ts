// PIXI.js type declarations for CDN usage
declare namespace PIXI {
    class Application {
        constructor(options?: ApplicationOptions);
        view: HTMLCanvasElement;
        stage: Container;
        ticker: Ticker;
        renderer: Renderer;
        screen: Rectangle;
        destroy(removeView?: boolean, stageOptions?: any): void;
    }

    interface ApplicationOptions {
        width?: number;
        height?: number;
        backgroundColor?: number;
        antialias?: boolean;
        resolution?: number;
        autoDensity?: boolean;
        powerPreference?: string;
    }

    class Container {
        children: DisplayObject[];
        addChild(child: DisplayObject): DisplayObject;
        removeChild(child: DisplayObject): DisplayObject;
        interactive: boolean;
        on(event: string, fn: Function): this;
        x: number;
        y: number;
    }

    class Graphics extends DisplayObject {
        clear(): void;
        beginFill(color: number, alpha?: number): Graphics;
        endFill(): Graphics;
        drawCircle(x: number, y: number, radius: number): Graphics;
        drawRect(x: number, y: number, width: number, height: number): Graphics;
        lineStyle(width: number, color: number, alpha?: number): Graphics;
    }

    class Text extends DisplayObject {
        constructor(text: string, style?: TextStyle);
        text: string;
        style: TextStyle;
        anchor: Point;
    }

    interface TextStyle {
        fontSize?: number;
        fill?: number | string;
        fontWeight?: string;
        fontFamily?: string;
    }

    class Point {
        x: number;
        y: number;
        constructor(x?: number, y?: number);
        set(x: number, y: number): void;
    }

    class Rectangle {
        x: number;
        y: number;
        width: number;
        height: number;
        constructor(x?: number, y?: number, width?: number, height?: number);
    }

    class Ticker {
        add(fn: TickerCallback): void;
        remove(fn: TickerCallback): void;
    }

    type TickerCallback = (deltaTime: number) => void;

    class Renderer {
        view: HTMLCanvasElement;
    }

    abstract class DisplayObject extends Container {
        visible: boolean;
        x: number;
        y: number;
    }

    interface FederatedPointerEvent {
        global: Point;
        local: Point;
        target: DisplayObject;
    }
}

// Global PIXI object
declare const PIXI: typeof PIXI;
