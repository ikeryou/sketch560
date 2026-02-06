import { MyDisplay } from '../../core/myDisplay';
import { WebGLRenderer } from 'three';
import { Scene } from 'three';
import { Rect } from '../../libs/rect';
import { OrthographicCamera } from 'three';
import { PerspectiveCamera } from 'three';
import { Mesh } from 'three';
import { Points } from 'three';

export class Canvas extends MyDisplay {

  public canvas:HTMLElement[] = []

  public cameraPers:PerspectiveCamera
  public cameraOrth:OrthographicCamera

  public renderer:WebGLRenderer[] = []
  public mainScene:Scene

  public isRender:boolean = true
  public renderSize:Rect = new Rect()

  constructor(opt:any = {}) {
    super(opt)

    if(opt.canvas) {
      this.canvas = opt.canvas as HTMLElement[]
    }

    this.canvas.forEach((canvas, index) => {
      canvas.classList.add(`-i${index}`)
      const renderer = new WebGLRenderer({
        canvas : canvas,
        antialias: false,
        preserveDrawingBuffer : true,
        powerPreference : 'low-power',
        premultipliedAlpha: true,
        alpha: true,
      })
      renderer.autoClear = true
      renderer.setClearColor(0x000000, 0)
      this.renderer.push(renderer)
    })
    
    this.mainScene = new Scene()

    this.cameraPers = this._makePersCamera()
    this._updatePersCamera(this.cameraPers, 10, 10)

    this.cameraOrth = this._makeOrthCamera()
    this._updateOrthCamera(this.cameraOrth, 10, 10)
  }

  init() {
    super.init()
  }

  protected _makePersCamera():PerspectiveCamera {
    return new PerspectiveCamera(60, 1, 1, 10000)
  }
  protected _makeOrthCamera():OrthographicCamera {
    return new OrthographicCamera(1, 1, 1, 1)
  }

  protected _updatePersCamera(camera:PerspectiveCamera, w:number = 10, h:number = 10) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    camera.position.z = h / Math.tan(camera.fov * Math.PI / 360) / 2
  }

  protected _updateOrthCamera(camera:OrthographicCamera, w:number = 10, h:number = 10) {
    camera.left = -w * 0.5
    camera.right = w * 0.5
    camera.top = h * 0.5
    camera.bottom = -h * 0.5
    // camera.near = -10000
    // camera.far = 100000
    camera.near = -10000
    camera.far = 10000
    camera.updateProjectionMatrix()
    camera.position.set(0, 0, 1000)
    // camera.lookAt(new Vector3(0, 0, 0))
  }

  protected _update():void {
    super._update()
  }

  protected _setUni(m:Mesh | Points, name:string, val:any):void {
    const uni = this._getUni(m)
    uni[name].value = val
  }

  protected _getUni(mesh:any):any {
    return mesh.material.uniforms
  }
}