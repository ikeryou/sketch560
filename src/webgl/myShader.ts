import { DoubleSide, ShaderMaterial } from 'three'

export class MyShader {

  private _m: ShaderMaterial
  public get material(): ShaderMaterial {
    return this._m
  }
  public get uniforms(): any {
    return this._m.uniforms
  }

  private _speed: number = 0.1
  public set speed(val: number) {
    this._speed = val
  }

  constructor(s: {vertexShader: string, fragmentShader: string, uniforms: any}) {
    this._m = new ShaderMaterial({
      vertexShader:s.vertexShader,
      fragmentShader:s.fragmentShader,
      transparent:true,
      side: DoubleSide,
      uniforms:s.uniforms,
      depthTest: true,
      // wireframe: true,
    })
  }

  public update(): void {
    if(this._m.uniforms.time !== undefined) {
      this._m.uniforms.time.value += this._speed
    }
  }

  public set(name: string, param: any): void {
    this._m.uniforms[name].value = param
  }
}
