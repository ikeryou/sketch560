export class BaseShader {
  public uniforms:any = {
    tDiffuse:{value: null},
  };

  public vertexShader: string = /* glsl */ `
    varying vec2 vUv;

    void main(){
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;

  public fragmentShader: string = /* glsl */ `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;

    void main(void) {
      vec4 dest = texture2D(tDiffuse, vUv);
      gl_FragColor = dest;
    }`;

  constructor() {
  }
}