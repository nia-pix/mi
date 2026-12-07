import * as THREE from 'three'

// シャボン玉の薄膜シェーダー。紫を避けて シアン→ライム→イエロー→スカイ で干渉色を作る。
export function createBubbleMaterial(seed = 0) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: seed },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec3 p = position;
        float w = sin(p.y * 4.0 + uTime * 2.1 + uSeed) * 0.018
                + sin(p.x * 5.0 - uTime * 1.6 + uSeed * 2.0) * 0.018;
        p += normal * w;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      uniform float uOpacity;
      varying vec3 vN;
      varying vec3 vV;

      vec3 film(float t) {
        t = fract(t);
        vec3 c1 = vec3(0.40, 0.95, 1.00);
        vec3 c2 = vec3(0.62, 1.00, 0.55);
        vec3 c3 = vec3(1.00, 0.95, 0.55);
        vec3 c4 = vec3(0.55, 0.82, 1.00);
        if (t < 0.25) return mix(c1, c2, t * 4.0);
        if (t < 0.50) return mix(c2, c3, (t - 0.25) * 4.0);
        if (t < 0.75) return mix(c3, c4, (t - 0.50) * 4.0);
        return mix(c4, c1, (t - 0.75) * 4.0);
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(vV);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fr = pow(1.0 - ndv, 2.4);

        float t = fr * 1.3 + N.y * 0.35 + sin(N.x * 6.0 + uTime * 0.6 + uSeed) * 0.12 + uTime * 0.03 + uSeed;
        vec3 col = film(t);

        // 空と芝生の映り込み
        vec3 R = reflect(-V, N);
        float up = R.y * 0.5 + 0.5;
        vec3 env = mix(vec3(0.42, 0.78, 0.30), vec3(0.88, 0.96, 1.0), smoothstep(0.38, 0.52, up));
        col = mix(env, col, 0.6);

        // ハイライト（太陽と窓）
        vec3 L1 = normalize(vec3(-0.45, 0.65, 0.6));
        vec3 L2 = normalize(vec3(0.55, -0.55, 0.6));
        float s1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 160.0) * 1.6;
        float s2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 50.0) * 0.45;

        float a = fr * 0.9 + 0.035 + s1 + s2;
        col += vec3(s1 + s2);
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * uOpacity);
      }
    `,
  })
}

let audioCtx
export function popSound() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)()
    const t = audioCtx.currentTime
    const o = audioCtx.createOscillator()
    const g = audioCtx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(900 + Math.random() * 500, t)
    o.frequency.exponentialRampToValueAtTime(180, t + 0.09)
    g.gain.setValueAtTime(0.18, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
    o.connect(g).connect(audioCtx.destination)
    o.start(t)
    o.stop(t + 0.13)
  } catch {
    /* 音が鳴らなくても問題なし */
  }
}
