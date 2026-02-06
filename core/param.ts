import { Conf } from './conf';
import { Update } from '../libs/update';
import Stats from 'three/examples/jsm/libs/stats.module.js';

export class Param {
  private static _instance: Param;
  private _stats: any;


  constructor() {
    if (Conf.FLG_STATS) {
      this._stats = new Stats();
      document.body.appendChild(this._stats.domElement);
    }

    Update.instance.add(() => {
      this._update();
    });
  }

  private _update(): void {
    if (this._stats != undefined) {
      this._stats.update();
    }
  }

  public static get instance(): Param {
    if (!this._instance) {
      this._instance = new Param();
    }
    return this._instance;
  }
}
