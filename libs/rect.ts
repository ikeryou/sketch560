export class Rect {
  x: number = 0;
  y: number = 0;
  width: number = 0;
  height: number = 0;

  constructor(x: number = 0, y: number = 0, width: number = 0, height: number = 0) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  public setSize(w: number, h: number) {
    this.width = w;
    this.height = h;
  }

  public copy(r: Rect) {
    this.x = r.x;
    this.y = r.y;
    this.width = r.width;
    this.height = r.height;
  }

  // 長方形の4つの辺を線分として取得
  public getLines(): { x1: number, y1: number, x2: number, y2: number }[] {
    const lines = [
      // 上辺
      { x1: this.x, y1: this.y, x2: this.x + this.width, y2: this.y },
      // 右辺
      { x1: this.x + this.width, y1: this.y, x2: this.x + this.width, y2: this.y + this.height },
      // 下辺
      { x1: this.x, y1: this.y + this.height, x2: this.x + this.width, y2: this.y + this.height },
      // 左辺
      { x1: this.x, y1: this.y, x2: this.x, y2: this.y + this.height }
    ];
    return lines;
  }
}
