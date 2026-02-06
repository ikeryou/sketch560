import { noiseFunctions } from './noise';

export class PlaneShader {
  public uniforms:any = {
    tDiffuse:{value: null},
    uLightPosition: {value: [0.0, 1000.0, 3000.0]},
    uLightColor: {value: [1.0, 2.0, 1.0]},
    uAmbientColor: {value: [0.3, 0.3, 0.3]},
    uCameraPosition: {value: [0.0, 0.0, 0.0]},
    uMaterialColor: {value: [1.0, 1.0, 1.0]},
    uShininess: {value: 10},
    uSpecularStrength: {value: 5},
    uNoiseScale: {value: 2},
    uNoiseStrength: {value: 0.45},
    uZthreshold: {value: 0.1},
    time: {value: 0.0},
    uReverse: {value: 0.0},
  };

  public vertexShader: string = /* glsl */ `
    uniform float uNoiseScale;
    uniform float uNoiseStrength;
    uniform float time;
    uniform float uReverse;
    uniform float uZthreshold;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying float vDraw;

    ${noiseFunctions}

    void main(){
      vUv = uv;
      
      // パーリンノイズでz位置を変える
      vec3 noisePos = position * uNoiseScale;
      noisePos.z += time * 0.1; // 時間でアニメーション
      float noise = snoise(noisePos);
      
      vec3 newPosition = position;
      newPosition.z += abs(noise * uNoiseStrength) * 1.0;
      
      vDraw = step(mix(uZthreshold, newPosition.z, uReverse), mix(uZthreshold, newPosition.z, 1.0 - uReverse));
      
      // 法線の計算（ノイズ後の位置から）
      vec3 tangent = vec3(1.0, 0.0, 0.0);
      vec3 bitangent = vec3(0.0, 1.0, 0.0);
      
      // 隣接点でのノイズ値を計算して法線を求める
      float eps = 0.01;
      vec3 posX = position + tangent * eps;
      vec3 posY = position + bitangent * eps;
      
      vec3 noisePosX = posX * uNoiseScale;
      noisePosX.z += time * 0.1;
      float noiseX = snoise(noisePosX);
      
      vec3 noisePosY = posY * uNoiseScale;
      noisePosY.z += time * 0.1;
      float noiseY = snoise(noisePosY);
      
      vec3 newPosX = posX;
      newPosX.z += noiseX * uNoiseStrength;
      
      vec3 newPosY = posY;
      newPosY.z += noiseY * uNoiseStrength;
      
      vec3 dx = normalize(newPosX - newPosition);
      vec3 dy = normalize(newPosY - newPosition);
      vec3 newNormal = normalize(cross(dx, dy));

      newPosition.z *= 0.7;
      
      vNormal = normalize(normalMatrix * newNormal);
      vec4 worldPosition = modelMatrix * vec4(newPosition, 1.0);
      vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }`;

  public fragmentShader: string = /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec3 uLightPosition;
    uniform vec3 uLightColor;
    uniform vec3 uAmbientColor;
    uniform vec3 uCameraPosition;
    uniform vec3 uMaterialColor;
    uniform float uShininess;
    uniform float uSpecularStrength;
    uniform float uReverse;
    
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying float vDraw;

    void main(void) {
      if(vDraw == 0.0) {
        discard;
      }
      
      // 環境光
      vec3 ambient = uAmbientColor * uMaterialColor;
      
      // 拡散反射（Lambert）
      vec3 lightDir = normalize(uLightPosition - vWorldPosition);
      float diff = max(dot(vNormal, lightDir), 0.0);
      vec3 diffuse = diff * uLightColor * uMaterialColor;
      
      // 鏡面反射（Phong）
      vec3 viewDir = normalize(uCameraPosition - vWorldPosition);
      vec3 reflectDir = reflect(-lightDir, vNormal);
      float spec = pow(max(dot(viewDir, reflectDir), 0.0), uShininess);
      vec3 specular = uSpecularStrength * spec * vec3(20.0, 1.0, 1.0);
      
      // 最終色
      vec3 result = ambient + diffuse + specular * specular;

      // if(uReverse == 0.0) {
      //   result *= 2.0;
      // }

      

      gl_FragColor = vec4(result, 1.0);
    }`;

  constructor() {
  }
}