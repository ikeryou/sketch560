import { Func } from '../core/func';
import { MouseMgr } from '../core/MouseMgr';
import { Canvas } from './webgl/canvas';
import { Update } from '../libs/update';
import { Color, Mesh, Object3D, PlaneGeometry, Vector2, Vector3 } from 'three';
import { MyShader } from './webgl/myShader';
import { PlaneShader } from './glsl/plane';
import { Util } from '../libs/util';

export class Contents extends Canvas {

  private _con:Object3D;
  private _planeShader: MyShader
  private _plane: Mesh
  private _light: Vector3 = new Vector3()
  private _colors: Color[] = []

  constructor(opt: any) {
    super(opt);

    this._con = new Object3D();
    this.mainScene.add(this._con);

    this._planeShader = new MyShader(new PlaneShader())
    const seg = 128 * Func.val(6, 8)
    const geo = new PlaneGeometry(1, 1, seg, seg)
    this._plane = new Mesh(geo, this._planeShader.material)
    this._con.add(this._plane)

    this.renderer.forEach(() => {
      this._colors.push(new Color(0x000000).offsetHSL(Util.random(0, 1), 1, 0.5))
    })

    this._resize();
  }


  protected _update(): void {
    super._update();

    const sw = this.renderSize.width;
    const sh = this.renderSize.height;

    const mx = MouseMgr.instance.easeNormal.x
    const my = MouseMgr.instance.easeNormal.y

    // this.canvas.forEach((canvas,i) => {
    //   // const rad = Util.radian(this._c + i * 360 / this.canvas.length)
    //   Tween.set(canvas, {
    //     // rotationY: this._c * (i % 2 == 0 ? 1 : 1),
    //     rotationZ: this._c * (i % 2 == 0 ? 1 : -1),
    //     rotationX: 45,
    //     rotationY: -10,
    //   })
    // })

    const rad = this._c * 0.05
    const radius = Math.max(sw, sh) * 0.5
    this._light.x = Math.sin(rad) * radius
    this._light.y = Math.cos(rad) * radius
    this._light.z = 1000


    const s = Math.max(sw, sh) * 1.25;
    this._plane.scale.set(s, s, s)
    this._plane.position.y = s * 0.2

    // シェーダーの更新（time uniformを更新）
    this._planeShader.update()

    // カメラ位置をシェーダーに渡す
    this.cameraPers.rotation.z = Util.radian(0) + Util.radian(mx * 90)
    this.cameraPers.rotation.x = Util.radian(30) + Util.radian(my * -30)
    this._planeShader.set('uCameraPosition', this.cameraPers.position.toArray())

    // this._planeShader.set('uZthreshold', Util.map(mx, 0, 0.3, -1, 1))
    this._planeShader.set('uZthreshold', 0.1)
    this._planeShader.set('uLightPosition', this._light.toArray())
    this._planeShader.set('uNoiseStrength', Util.map(new Vector2(mx, my).distanceTo(new Vector2(0, 0)), 0.5, 0, 0, 2) * 1.2)

    if (this.isNowRenderFrame()) {

      this._planeShader.set('uReverse', 1.0)
      this._planeShader.set('uMaterialColor', this._colors[0])
      this.renderer[0].render(this.mainScene, this.cameraPers)

      this._planeShader.set('uReverse', 0.0)
      this._planeShader.set('uMaterialColor', this._colors[1])
      this.renderer[1].render(this.mainScene, this.cameraPers)
    }
  }

  public isNowRenderFrame(): boolean {
    return this.isRender && Update.instance.cnt % 1 == 0
  }

  _resize(): void {
    const w = Func.sw();
    const h = Func.sh();

    this.renderSize.width = w;
    this.renderSize.height = h;

    this._updateOrthCamera(this.cameraOrth, w, h);

    this.cameraPers.fov = 50;
    this._updatePersCamera(this.cameraPers, w, h);

    let pixelRatio: number = window.devicePixelRatio || 1;
    this.renderer.forEach((renderer,i) => {
      renderer.setPixelRatio([pixelRatio, pixelRatio][i]);
      renderer.setSize(w, h);
      renderer.clear();
    })
  }
}
