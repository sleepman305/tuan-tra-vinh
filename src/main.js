
/**
 * Trò chơi lái tàu tuần tra Hải quan trên vịnh — dựng hoàn toàn bằng mã (three.js r170), một tệp HTML.
 *
 * Vì sao trông thật:
 *  - Biển: 8 con sóng Gerstner trong shader; tàu, phao, bọt nổi theo đúng công thức sóng ấy (waveH).
 *  - Bầu trời vật lý + mây fbm chụp vào bản đồ khối → mặt biển soi trời, sơn tàu phản chiếu môi trường.
 *  - Vỏ tàu: mặt cắt dọc thân, gợn tôn + đường hàn (normal map), vết gỉ, bẩn đường nước; vách cabin thu vào phía trên.
 *  - Bóng khe (GTAO) như cách trang Horizon Drive tô tối khe/góc khuất của xe; bóng đổ mềm từ mặt trời.
 *  - Hậu kỳ: bloom, nén dải sáng ACES, quang sai màu, tối góc, hạt phim; máy quay rung nhẹ.
 * Lái: ga + bánh lái, tàu ngóc mũi khi tăng tốc, nghiêng vào khúc cua, vệt bọt uốn theo đường chạy thật.
 */
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { toCreasedNormals, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { initHaiChien } from './chien-dau.js';
import { ITEMS } from './vat-pham.js';
import { initBatNgo } from './bat-ngo.js';
import { makeGaChoi } from './hon-ga-choi.js';
import { datNhan, chotNhan } from './nhan.js';
import { makeTruSo, BASE } from './tru-so.js';
import { createKhamTau } from './kham-tau.js';
import { initDiaHinh, solid, pushHull, repelLand, lineFree, findPath, landHit, LAND, SH_I, shoalAt } from './dia-hinh.js';
import { initMacCan } from './mac-can.js';
import { moBienBan } from './bien-ban.js';
import { createLuong } from './luong-tau.js';
import { ganBxh, tenNguoiChoi } from './xep-hang.js';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/800.css';
import '@fontsource/be-vietnam-pro/900.css';
// phông phải nạp xong trước khi vẽ chữ lên vỏ tàu bằng canvas
await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"', '800 40px "Be Vietnam Pro"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]).catch(() => {});

const isMobile = matchMedia('(pointer: coarse)').matches;
const $ = id => document.getElementById(id);

// ---------- Nền tảng ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // nét hơn (05/12/2026); máy yếu tự hạ ở gameTick
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.6;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xc2cdd6, 0.0005);
const fovFor = () => (innerWidth < innerHeight ? 62 : 42);
const camera = new THREE.PerspectiveCamera(fovFor(), innerWidth / innerHeight, 0.3, 20000);
camera.position.set(-20, 9, 25);

/** Bộ sinh số giả ngẫu nhiên Park–Miller theo hạt giống (lặp lại được). @param {number} seed @returns {() => number} 0..1 */
const mkRng = seed => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
let rnd = mkRng(12345);
const vr = mkRng(4242); // chỉ dùng cho chi tiết đồ hoạ — đổi đồ hoạ không làm xê dịch vị trí đảo, tàu lạ
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- Bầu trời ----------
const sky = new Sky();
sky.scale.setScalar(10000);
scene.add(sky);
const skyU = sky.material.uniforms;
skyU.mieDirectionalG.value = 0.8;
// hệ số hạ độ sáng bầu trời: bầu trời vật lý rất sáng, không hạ thì nén sáng làm trời trắng bệch
skyU.skyGain = { value: 0.3 };
sky.material.fragmentShader = 'uniform float skyGain;\n' + sky.material.fragmentShader.replace('gl_FragColor = vec4( retColor, 1.0 );', 'gl_FragColor = vec4( retColor * skyGain, 1.0 );');

// ---------- Ánh sáng ----------
const sunLight = new THREE.DirectionalLight(0xffffff, 3);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(isMobile ? 2048 : 4096, isMobile ? 2048 : 4096); // bóng đổ sắc nét trên tàu
Object.assign(sunLight.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 200 });
sunLight.shadow.bias = -0.0003; sunLight.shadow.normalBias = 0.025;
scene.add(sunLight, sunLight.target);
const hemi = new THREE.HemisphereLight(0xbfd6ff, 0x1d3a44, 0.4);
scene.add(hemi);

// ---------- Sóng biển Gerstner (dùng chung cho shader mặt biển và cho vật nổi) ----------
// Mỗi con sóng: [hướng (độ), bước sóng (m), độ dốc]. Tổng độ dốc < 1 để đỉnh sóng không tự cuộn.
const WAVES = [[18, 52, 0.11], [38, 33, 0.1], [-12, 22, 0.09], [62, 14.5, 0.08], [4, 9.8, 0.08], [-42, 6.6, 0.07], [82, 4.4, 0.06], [26, 3.0, 0.05]];
const W4 = WAVES.map(([a, l, st]) => { const r = THREE.MathUtils.degToRad(a); return new THREE.Vector4(Math.cos(r), Math.sin(r), 2 * Math.PI / l, st); });
/**
 * Độ cao mặt biển tại (x, z) ở thời điểm t (bỏ qua dịch ngang của Gerstner — đủ cho vật nổi).
 * @param {number} amp hệ số độ lớn sóng theo buổi (0..1).
 * @returns {number} độ cao (m) so với mặt nước tĩnh.
 */
function waveH(x, z, t, amp) {
  let y = 0;
  for (const w of W4) { const k = w.z, a = w.w * amp / k; y += a * Math.sin(k * (w.x * x + w.y * z) - Math.sqrt(9.8 * k) * t); }
  return y;
}
/** Bản đồ pháp tuyến gợn nước + ảnh độ cao xám (lặp liền mạch) làm hoa văn bọt. */
function makeWaterNormals() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
  const ctx = c.getContext('2d'), img = ctx.createImageData(N, N);
  const waves = [];
  for (let i = 0; i < 70; i++) {
    let kx = Math.round((rnd() * 2 - 1) * 26), ky = Math.round((rnd() * 2 - 1) * 26);
    if (!kx && !ky) kx = 1;
    waves.push([kx, ky, 1 / Math.pow(Math.hypot(kx, ky), 1.3), rnd() * 6.283]);
  }
  const h = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0;
    for (const w of waves) v += w[2] * Math.sin(6.2832 * (w[0] * x + w[1] * y) / N + w[3]);
    h[y * N + x] = v;
  }
  const S = 2.2;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = h[y * N + (x + 1) % N] - h[y * N + (x - 1 + N) % N];
    const dy = h[((y + 1) % N) * N + x] - h[((y - 1 + N) % N) * N + x];
    let nx = -dx * S, ny = -dy * S, nz = 1; const l = Math.hypot(nx, ny, nz);
    const i = (y * N + x) * 4;
    img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
    img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  let lo = 1e9, hi = -1e9; for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const c2 = document.createElement('canvas'); c2.width = c2.height = N; const x2 = c2.getContext('2d'), im2 = x2.createImageData(N, N);
  for (let k = 0; k < N * N; k++) { const v = (h[k] - lo) / (hi - lo) * 255; im2.data.set([v, v, v, 255], k * 4); }
  x2.putImageData(im2, 0, 0);
  const t2 = new THREE.CanvasTexture(c2); t2.wrapS = t2.wrapT = THREE.RepeatWrapping;
  return { normal: t, height: t2 };
}
const WN = makeWaterNormals();

/** Lưới mặt biển hình tròn quanh máy quay: dày ở gần (0,35 m), thưa dần ra tới chân trời 10 km. */
function oceanGeometry() {
  const NA = isMobile ? 192 : 256, radii = [];
  for (let r = 0.35; r < 40; r += isMobile ? 0.45 : 0.35) radii.push(r);
  for (let r = 40; r < 10000; r *= 1.05) radii.push(r);
  const pos = [0, 0, 0], idx = [];
  for (const r of radii) for (let j = 0; j < NA; j++) { const a = j / NA * Math.PI * 2; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
  for (let j = 0; j < NA; j++) idx.push(0, 1 + (j + 1) % NA, 1 + j);
  for (let i = 0; i < radii.length - 1; i++) for (let j = 0; j < NA; j++) {
    const a = 1 + i * NA + j, b = 1 + i * NA + (j + 1) % NA, c = a + NA, d = b + NA;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  return g;
}
const TRN = 48; // số điểm lưu đường chạy để vẽ vệt bọt uốn theo hành trình
const oceanMat = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 }, uAmp: { value: 0.45 }, uW: { value: W4 }, uEnv: { value: null },
    uNorm: { value: WN.normal }, uFoamTex: { value: WN.height },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
    uDeep: { value: new THREE.Color() }, uFogC: { value: new THREE.Color() }, uFogD: { value: 0 }, uSSS: { value: new THREE.Color() }, uFoamCol: { value: new THREE.Color() },
    uCrest: { value: 0.2 }, uBoat: { value: new THREE.Vector2() }, uFwd: { value: new THREE.Vector2(1, 0) }, uSpeed: { value: 0 },
    uTrail: { value: Array.from({ length: TRN }, () => new THREE.Vector4()) }, uTrailN: { value: 0 },
    uSpotPos: { value: new THREE.Vector3() }, uSpotDir: { value: new THREE.Vector3(1, 0, 0) }, uSpotI: { value: 0 },
  },
  vertexShader: `
    uniform vec4 uW[8]; uniform float uTime, uAmp;
    varying vec3 vP, vN; varying float vCrest;
    void main(){
      vec4 wp = modelMatrix * vec4(position, 1.);
      vec2 xz = wp.xz; float dist = length(xz - cameraPosition.xz);
      vec3 P = vec3(xz.x, 0., xz.y); vec3 N = vec3(0., 1., 0.); float cr = 0.;
      for (int i = 0; i < 8; i++) {
        vec4 w = uW[i]; float k = w.z; float lam = 6.2832 / k;
        float s = w.w * uAmp * (1. - smoothstep(lam * 25., lam * 90., dist));
        float a = s / k; float th = k * dot(w.xy, xz) - sqrt(9.8 * k) * uTime;
        float C = cos(th), S = sin(th);
        P.x += w.x * a * C; P.z += w.y * a * C; P.y += a * S;
        N.x -= w.x * s * C; N.z -= w.y * s * C; N.y -= s * S; cr += s * S;
      }
      vP = P; vN = normalize(N); vCrest = cr;
      gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
    }`,
  fragmentShader: `
    uniform samplerCube uEnv; uniform sampler2D uNorm, uFoamTex;
    uniform vec3 uSunDir, uSunCol, uDeep, uSSS, uFoamCol, uSpotPos, uSpotDir;
    uniform vec3 uFogC; uniform float uFogD;
    uniform float uTime, uSpotI, uCrest, uSpeed; uniform vec2 uBoat, uFwd;
    uniform vec4 uTrail[${TRN}]; uniform int uTrailN;
    varying vec3 vP, vN; varying float vCrest;
    float sq(float x){ return x * x; }
    float halfW(float x){ if (x <= 2.5) return 2.9; float s = (x - 2.5) / 8.5; return 2.9 * pow(max(1e-4, 1. - s * s), .75); }
    // Bọt do tàu tạo ra. Vệt sau lái bám theo đường chạy đã lưu (uốn cong khi tàu cua):
    // dải trắng chân vịt + hai cánh sóng chữ V nở theo góc Kelvin ~19,5 độ (tan = 0,36).
    float wakeMask(vec2 p){
      float sp = clamp(uSpeed / 10., 0., 1.4), m = 0.;
      if (sp < 0.02) return 0.;
      vec2 d = p - uBoat;
      if (dot(d, d) < 160000.) {
        float best = 1e9, bb = 0.;
        for (int i = 0; i < ${TRN - 1}; i++) {
          if (i >= uTrailN - 1) break;
          vec2 a = uTrail[i].xy, b = uTrail[i + 1].xy, ab = b - a;
          float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0., 1.);
          float dd = length(p - a - ab * t);
          if (dd < best) { best = dd; bb = mix(uTrail[i].z, uTrail[i + 1].z, t); }
        }
        float w = 2.3 + bb * 0.08;
        m = max(m, smoothstep(w, w * 0.15, best) * exp(-bb / 90.) * smoothstep(0., 3., bb + 2.));
        float zk = 2.8 + bb * 0.36;
        m = max(m, exp(-sq((best - zk) / (0.7 + bb * 0.035))) * exp(-bb / 120.) * 0.8 * smoothstep(0., 8., bb));
      }
      float lx = dot(d, uFwd), az = abs(dot(d, vec2(-uFwd.y, uFwd.x)));
      if (lx > -11.5 && lx < 10.8) { float hw = halfW(lx);
        float sd = exp(-sq((az - hw - 0.45) / (0.5 + (10.8 - lx) * 0.04)));
        m = max(m, sd * (0.45 + 0.55 * smoothstep(2., 8.5, lx)));
      }
      float bk = 10.6 - lx;
      if (bk > 0. && bk < 140.) { float zb = 0.3 + bk * 0.36; m = max(m, exp(-sq((az - zb) / (0.45 + bk * 0.03))) * exp(-bk / 70.) * 0.7 * smoothstep(0., 2., bk)); }
      return m * sp;
    }
    void main(){
      vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
      float fd = 1. - smoothstep(40., 1200., dist);
      vec2 uv = vP.xz;
      vec3 n1 = texture2D(uNorm, uv * 0.031 + vec2(uTime * 0.010, uTime * 0.006)).rgb * 2. - 1.;
      vec3 n2 = texture2D(uNorm, uv * 0.093 + vec2(-uTime * 0.017, uTime * 0.012)).rgb * 2. - 1.;
      vec3 n3 = texture2D(uNorm, uv * 0.27 + vec2(uTime * 0.03, -uTime * 0.02)).rgb * 2. - 1.;
      vec2 dn = n1.xy * 0.5 + n2.xy * 0.35 + n3.xy * 0.25 * (1. - smoothstep(10., 120., dist));
      vec3 N = normalize(vN + vec3(dn.x, 0., dn.y) * 0.5 * fd);
      N = normalize(mix(N, vec3(0., 1., 0.), smoothstep(600., 5000., dist) * 0.75));
      float NdV = clamp(dot(N, V), 0., 1.);
      float F = 0.02 + 0.98 * pow(clamp(1. - NdV, 1e-4, 1.), 5.);
      vec3 R = reflect(-V, N); R.y = abs(R.y);
      vec3 refl = textureCube(uEnv, R).rgb;
      vec3 L = normalize(uSunDir);
      float wrap = clamp(dot(N, L) * 0.5 + 0.5, 0., 1.);
      vec3 body = uDeep * (0.55 + 0.45 * wrap);
      float toward = pow(clamp(dot(-V, normalize(vec3(L.x, 0.001, L.z))) * 0.5 + 0.5, 1e-4, 1.), 3.);
      vec3 sss = uSSS * toward * clamp(vCrest * 4. + 0.25, 0., 1.6) * fd;
      vec3 water = mix(body + sss, refl, F);
      float rl = max(dot(R, L), 0.);
      water += uSunCol * (pow(max(rl, 1e-4), 1400.) * 30. + pow(max(rl, 1e-4), 160.) * 0.5) * smoothstep(-0.03, 0.06, L.y);
      float fn = texture2D(uFoamTex, uv * 0.06 + vec2(uTime * 0.004)).r * 0.6 + texture2D(uFoamTex, uv * 0.21 - vec2(uTime * 0.012, 0.)).r * 0.4;
      float wm = wakeMask(vP.xz);
      float lace = texture2D(uFoamTex, uv * 0.9 + vec2(uTime * 0.03, -uTime * 0.02)).r;   // vân ren bọt tần số cao
      float foamW = clamp((wm * 1.25 + fn * 0.75 - 0.95) * 3., 0., 1.) * mix(1., smoothstep(0.25, 0.65, lace + wm * 0.35), fd);
      float foamC = clamp((vCrest - uCrest + fn * 0.12) * 8., 0., 1.) * fd * smoothstep(0.35, 0.75, lace);  // bọt đỉnh sóng thành vệt ren, không loang mảng
      float foam = max(foamW, foamC * 0.8);
      vec3 col = mix(water, max(uFoamCol * (0.7 + 0.3 * wrap), refl * 0.8), foam);
      vec3 tl = vP - uSpotPos; float dl = length(tl);
      float spl = smoothstep(0.972, 0.992, dot(tl / dl, uSpotDir)) * uSpotI / (1. + dl * dl * 0.0015);
      col += vec3(1., .92, .78) * spl * (0.06 + foam * 0.8 + F * 0.3);
      float fq = uFogD * dist; col = mix(col, uFogC, 1. - exp(-fq * fq));
      gl_FragColor = vec4(col, 1.);
    }`,
});
const ocean = new THREE.Mesh(oceanGeometry(), oceanMat);
ocean.frustumCulled = false;
scene.add(ocean);

// ---------- Mây (vòm mây fbm, tự đổ bóng, viền bạc khi ngược nắng) ----------
const cloudMat2 = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uCover: { value: 0.52 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uLit: { value: new THREE.Color() }, uShade: { value: new THREE.Color() } },
  side: THREE.BackSide, transparent: true, depthWrite: false,
  vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `
    uniform float uTime, uCover; uniform vec3 uSun, uLit, uShade; varying vec3 vD;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
    float fbm(vec2 p){ float s = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 6; i++) { s += a * noise(p); p = m * p; a *= .5; } return s; }
    void main(){
      vec3 d = normalize(vD);
      if (d.y < 0.004) discard;
      vec2 p = d.xz / (d.y + 0.07) * 1.1 + vec2(uTime * 0.004, uTime * 0.0025);
      float warp = fbm(p * 0.6 + 3.1);
      float n = fbm(p + warp * 0.7);
      float dens = smoothstep(uCover, uCover + 0.26, n);
      if (dens < 0.003) discard;
      float n2 = fbm(p + warp * 0.7 + normalize(uSun.xz + 1e-4) * 0.07);
      float shade = clamp(0.6 + (n - n2) * 4.5, 0., 1.);
      float mu = max(dot(d, normalize(uSun)), 0.);
      vec3 col = mix(uShade, uLit, shade) + uLit * pow(max(mu, 1e-4), 10.) * (1. - dens) * 1.8;
      gl_FragColor = vec4(col, dens * smoothstep(0.004, 0.14, d.y) * 0.97);
    }`,
});
const cloudDome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), cloudMat2);
cloudDome.frustumCulled = false;
// vòm mây theo máy quay (tâm trùng camera) nên bị xếp vẽ SAU mọi vật trong suốt → đè lốm đốm lên cột sáng, tia lửa; ép vẽ trước
cloudDome.renderOrder = -2;
scene.add(cloudDome);

// ---------- Phản chiếu môi trường ----------
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
const cubeRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType });
const cubeCam = new THREE.CubeCamera(1, 30000, cubeRT);
let envRT = null;
/** Chụp bầu trời + mây hiện tại vào bản đồ khối: mặt biển soi trời, vật liệu tàu phản chiếu môi trường. */
function updateEnv() {
  sky.position.set(0, 0, 0); cloudDome.position.set(0, 0, 0);
  envScene.add(sky, cloudDome);
  cubeCam.update(renderer, envScene);
  scene.add(sky, cloudDome);
  const rt = pmrem.fromCubemap(cubeRT.texture);
  if (envRT) envRT.dispose();
  envRT = rt; scene.environment = rt.texture;
  oceanMat.uniforms.uEnv.value = cubeRT.texture;
}

// ---------- Thân tàu ----------
// Đơn vị ≈ mét, dài 22 m. Mũi tàu hướng +x, mạn phải +z, mặt nước y = 0.
const L0 = -11, L1 = 11, LEN = L1 - L0, YMIN = -1.3, YMAX = 2.8;
const halfW = x => {
  if (x <= 2.5) return 2.9 - (x < -9 ? ((-9 - x) / 2) * 0.12 : 0);
  const s = (x - 2.5) / (L1 - 2.5);
  return 2.9 * Math.pow(Math.max(0, 1 - s * s), 0.75);
};
const deckY = x => 1.45 + 1.25 * Math.pow(Math.max(0, (x - L0) / LEN), 3.2);
const keelY = x => x > 4 ? -1.15 + 1.45 * Math.pow((x - 4) / 7, 2) : -1.15 + (x < -8 ? 0.35 * ((-8 - x) / 3) : 0);
const CH = 0.55; // vị trí sống hông (chine) trên tham số a của mặt cắt
/**
 * Điểm trên mạn tàu theo đường hình tàu tuần tra đáy chữ V sâu:
 * mạn trên (a = 0 → CH) đứng ở đuôi, loe dần ra ở mũi; gãy góc ở sống hông; đáy chữ V (a = CH → 1) chạy về sống đáy.
 * Sống hông thấp sát đường nước ở đuôi, vồng lên cao dần về phía mũi như tàu thật.
 * @param {number} x vị trí dọc thân (m). @param {number} a 0 mép boong … 1 sống đáy. @param {number} side ±1 mạn phải/trái.
 * @returns {[number, number]} [y, z].
 */
const hullPt = (x, a, side) => {
  const w = Math.max(halfW(x), 0.03), dy = deckY(x), ky = keelY(x); // chóp mũi tối thiểu 3 cm: tránh tam giác suy biến → pháp tuyến NaN
  const fwd = smooth(-1, 10.5, x);
  const yc = Math.min(0.1 + 1.15 * fwd * fwd, dy - 0.3), wc = w * (0.9 - 0.1 * fwd);
  if (a <= CH) {
    const t = a / CH;
    return [dy + (yc - dy) * t, side * (wc + (w * 1.02 - wc) * Math.pow(1 - t, 1.2 + 1.6 * fwd))];
  }
  const t = (a - CH) / (1 - CH);
  return [yc + (ky - yc) * (0.82 * t + 0.18 * t * t), side * wc * (1 - Math.pow(t, 1.12))];
};

/** Ảnh huy hiệu Hải quan gốc (public/tex/huy-hieu-hq.png) — vẽ lên sọc vàng mạn tàu, vách cabin. Nạp trước khi dựng tàu. */
const HUY_HIEU = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = (import.meta.env.BASE_URL || './') + 'tex/huy-hieu-hq.png'; setTimeout(() => res(null), 4000); });
/** Vẽ huy hiệu: ảnh gốc nếu nạp được, không thì vòng tròn vàng–đỏ–sao vàng đơn giản. */
function drawHuyHieu(g, cx, cy, r) {
  if (HUY_HIEU) { g.drawImage(HUY_HIEU, cx - r, cy - r, r * 2, r * 2); return; }
  g.fillStyle = '#e0b43a'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  g.fillStyle = '#1c4fa0'; g.beginPath(); g.arc(cx, cy, r * 0.8, 0, 7); g.fill();
  g.fillStyle = '#ffd54a'; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.25 : r * 0.6; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}
/**
 * Vẽ lớp sơn mạn tàu theo ẢNH MẪU tàu HQ 14-01-09 hoàng thượng gửi (NHAN-TU-HT/2026-11-29/IMG_5191.jpeg; lệnh 05/12/2026
 * "làm lại màu và chi tiết giống như ảnh mẫu"): thân xanh than, chỉ đỏ sát đường nước, đáy đỏ chống hà,
 * ba sọc vàng ngả về phía lái ở nửa mũi (sọc to mang huy hiệu), biển số đỏ "HQ 14-01-09" chữ trắng ở mũi,
 * chữ trắng giãn cách "HẢI QUAN VIỆT NAM / VIETNAM CUSTOMS" ở nửa lái; lỗ thoát nước, lỗ neo, ố muối nhẹ.
 * @param {number} side +1 mạn phải, -1 mạn trái (mạn trái đảo trục để chữ không bị ngược).
 */
function hullTexture(side) {
  const W = 4096, H = 768, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const X = x => (side > 0 ? (x - L0) / LEN : 1 - (x - L0) / LEN) * W;
  const Y = y => (1 - (y - YMIN) / (YMAX - YMIN)) * H;
  const PX = W / LEN;
  const rnd = vr; // ngẫu nhiên riêng cho đồ hoạ: không làm xê dịch bố cục màn chơi
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#1d2767'); grd.addColorStop(0.55, '#161e55'); grd.addColorStop(1, '#10173f');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = '#8e2420'; g.fillRect(0, Y(-0.02), W, H);           // đáy đỏ chống hà
  g.fillStyle = '#c62f24'; g.fillRect(0, Y(0.1), W, Y(-0.02) - Y(0.1)); // chỉ đỏ đường nước
  // ba sọc vàng: ngả về phía lái ở mép trên (như ảnh mẫu); sọc to mang huy hiệu
  const lean = side * 0; // giữ hướng ngả theo trục x của thân tàu (không phụ thuộc mạn)
  const stripe = (x0, w) => {
    const top = deckY(x0) - 0.1, bot = 0.12, rake = 0.22 * (top - bot);
    g.fillStyle = '#f5c518'; g.beginPath();
    g.moveTo(X(x0), Y(bot)); g.lineTo(X(x0 + w), Y(bot)); g.lineTo(X(x0 + w - rake + lean), Y(top)); g.lineTo(X(x0 - rake + lean), Y(top)); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,80,0,0.35)'; g.lineWidth = 3; g.stroke();
  };
  stripe(5.0, 0.95); stripe(4.45, 0.36); stripe(3.92, 0.36);
  drawHuyHieu(g, X(5.38), Y(0.95), 0.36 * PX);
  // lỗ thoát nước mạn + lỗ neo (viền thép)
  g.fillStyle = 'rgba(6,8,20,0.9)';
  for (let x = -9.6; x < 3; x += 2.2) { const y = deckY(x) - 0.3; g.beginPath(); g.roundRect(X(x) - 0.2 * PX, Y(y + 0.07), 0.4 * PX, 0.14 * PX, 6); g.fill(); }
  { const hx2 = X(9.25), hy2 = Y(deckY(9.25) - 0.45); g.beginPath(); g.ellipse(hx2, hy2, 0.2 * PX, 0.15 * PX, 0, 0, 7); g.fill(); g.strokeStyle = '#8a96a3'; g.lineWidth = 8; g.stroke(); }
  // biển số đỏ ở mũi
  { const bx = X(7.7), by = Y(deckY(7.7) - 0.62), bw = 1.55 * PX, bh = 0.34 * PX;
    g.fillStyle = '#c8102e'; g.fillRect(bx - bw / 2, by - bh / 2, bw, bh); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(bx - bw / 2 + 6, by - bh / 2 + 6, bw - 12, bh - 12);
    g.fillStyle = '#fff'; g.font = `900 ${0.25 * PX}px "Be Vietnam Pro", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HQ 14-01-09', bx, by + 3); }
  // chữ trắng giãn cách ở nửa lái
  const spaced = (txt, cx, cy, size, gap, weight = 900) => {
    g.font = `${weight} ${size}px "Be Vietnam Pro", "Arial Black", Arial, sans-serif`;
    const ws = [...txt].map(ch => g.measureText(ch).width + gap);
    let x = cx - ws.reduce((a, b) => a + b, 0) / 2;
    g.textAlign = 'left'; g.textBaseline = 'middle';
    [...txt].forEach((ch, i) => { g.fillText(ch, x, cy); x += ws[i]; });
  };
  g.fillStyle = '#f4f6fa';
  spaced('HẢI QUAN VIỆT NAM', X(-5.0), Y(1.02), 0.4 * PX, 0.42 * PX);
  spaced('VIETNAM CUSTOMS', X(-4.4), Y(0.6), 0.21 * PX, 0.2 * PX, 800);
  // ố muối nhẹ + vệt chảy từ lỗ thoát nước (sơn còn mới, chỉ phớt nhẹ — ảnh mẫu tàu rất sạch)
  for (let i = 0; i < 60; i++) {
    const x = L0 + 0.5 + rnd() * (LEN - 1.5), top = Y(deckY(x) - 0.12), len = (0.25 + rnd() * 0.8) * PX, w = 1 + rnd() * 2.5;
    const gr = g.createLinearGradient(0, top, 0, top + len);
    gr.addColorStop(0, `rgba(200,210,230,${(0.04 + rnd() * 0.06).toFixed(2)})`); gr.addColorStop(1, 'rgba(200,210,230,0)');
    g.fillStyle = gr; g.fillRect(X(x), top, w, len);
  }
  for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,10'},${(0.008 + rnd() * 0.015).toFixed(3)})`; g.fillRect(rnd() * W, rnd() * H, 4 + rnd() * 40, 2 + rnd() * 14); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

/** Gợn tấm tôn + đường hàn dọc/ngang cho vỏ thép (normal map). Mỗi ô lặp = một tấm tôn. */
const plateNormal = (() => {
  const W = 256, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), img = g.createImageData(W, H), h = new Float32Array(W * H);
  const waves = [];
  for (let i = 0; i < 18; i++) waves.push([Math.round((rnd() * 2 - 1) * 3) || 1, Math.round((rnd() * 2 - 1) * 2), rnd() * 6.28, 0.3 + rnd() * 0.7]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let v = 0; for (const w of waves) v += w[3] * Math.sin(6.2832 * (w[0] * x / W + w[1] * y / H) + w[2]);
    if (x < 2 || x > W - 3) v -= 3.5; if (y < 2) v -= 3.5;
    h[y * W + x] = v;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = h[y * W + (x + 1) % W] - h[y * W + (x - 1 + W) % W], dy = h[((y + 1) % H) * W + x] - h[((y - 1 + H) % H) * W + x];
    const nx = -dx * 0.5, ny = -dy * 0.5, l = Math.hypot(nx, ny, 1), i = (y * W + x) * 4;
    img.data.set([(nx / l * 0.5 + 0.5) * 255, (ny / l * 0.5 + 0.5) * 255, (1 / l * 0.5 + 0.5) * 255, 255], i);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 2.2); return t;
})();
const grimeTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { const v = 90 + rnd() * 140 | 0; g.fillStyle = `rgba(${v},${v},${v},0.25)`; g.beginPath(); g.arc(rnd() * 256, rnd() * 256, 2 + rnd() * 14, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.35, 0.35); return t;
})();

/**
 * Vật liệu tàu theo ảnh mẫu HQ 14-01-09: thượng tầng xanh da trời bóng, thân xanh than bóng, lan can xanh,
 * mái che bạt đen, khung cửa sổ trắng. Lớp phủ bóng (clearcoat) cao + độ nhám thấp để sơn phản chiếu bầu trời
 * như sơn tàu mới (lệnh HT 05/12/2026: "thêm các lớp sơn bóng … để tàu nhìn đẹp và sắc nét hơn").
 */
const MAT = {
  frame: new THREE.MeshStandardMaterial({ color: 0x2a3a5a, roughness: 0.4, metalness: 0.3 }),
  winFrame: new THREE.MeshPhysicalMaterial({ color: 0xf3f6f8, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
  blue: new THREE.MeshPhysicalMaterial({ color: 0x3f9de6, roughness: 0.32, roughnessMap: grimeTex, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 1.15 }),
  white: new THREE.MeshPhysicalMaterial({ color: 0xf1f4f6, roughness: 0.4, roughnessMap: grimeTex, clearcoat: 0.8, clearcoatRoughness: 0.12 }),
  navy: new THREE.MeshPhysicalMaterial({ color: 0x161e55, roughness: 0.3, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 }),
  deck: new THREE.MeshStandardMaterial({ color: 0x5f7389, roughness: 0.85, roughnessMap: grimeTex }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc9d3dc, roughness: 0.22, metalness: 1 }),
  railBlue: new THREE.MeshPhysicalMaterial({ color: 0x2f86d6, roughness: 0.3, metalness: 0.2, clearcoat: 0.9, clearcoatRoughness: 0.1 }), // lan can sơn xanh như ảnh mẫu
  black: new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.7 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.85 }), // mái che bạt đen
  rubber: new THREE.MeshStandardMaterial({ color: 0x101215, roughness: 0.9 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0a121b, roughness: 0.03, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, emissive: 0xffc27a, emissiveIntensity: 0 }),
  win: new THREE.MeshPhysicalMaterial({ color: 0x0b141e, roughness: 0.04, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, emissive: 0xffcf8a, emissiveIntensity: 0 }),
  orange: new THREE.MeshPhysicalMaterial({ color: 0xff5a1f, roughness: 0.35, clearcoat: 0.6 }),
};

const boat = new THREE.Group();
boat.rotation.order = 'YXZ'; // hướng đi (y) → lắc ngang (x) → chúi mũi (z)
scene.add(boat);
const shadowy = m => { m.castShadow = m.receiveShadow = true; return m; };
const add = (m, x = 0, y = 0, z = 0, parent = boat) => { m.position.set(x, y, z); parent.add(m); return shadowy(m); };
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const cyl = (r1, r2, h, mat, seg = 12) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat);

/** Dựng một nửa vỏ tàu từ các mặt cắt ngang dọc thân. */
function hullHalf(side) {
  const NS = 140, NP = 20, pos = [], uv = [], idx = []; // NP·CH = 11 → sống hông rơi đúng một hàng đỉnh, gãy góc rõ
  for (let i = 0; i <= NS; i++) {
    const x = L0 + LEN * i / NS;
    for (let j = 0; j <= NP; j++) {
      const [y, z] = hullPt(x, j / NP, side);
      pos.push(x, y, z);
      uv.push(side > 0 ? (x - L0) / LEN : 1 - (x - L0) / LEN, (y - YMIN) / (YMAX - YMIN));
    }
  }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NP; j++) {
    const a = i * (NP + 1) + j, b = a + NP + 1, c = a + 1, d = b + 1;
    if (side > 0) idx.push(a, c, b, c, d, b); else idx.push(a, b, c, c, b, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const gc = toCreasedNormals(g, 0.45); // giữ cạnh sống hông sắc, phần cong còn lại mượt
  const m = new THREE.MeshPhysicalMaterial({ map: hullTexture(side), normalMap: plateNormal, normalScale: new THREE.Vector2(0.22, 0.22), roughness: 0.3, roughnessMap: grimeTex, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 });
  return add(new THREE.Mesh(gc, m));
}
hullHalf(1); hullHalf(-1);
/**
 * Vân sàn boong chống trượt vẽ bằng canvas: hạt nhám li ti, đường mối tấm, vạch sơn vàng an toàn dọc mép.
 * @returns {THREE.CanvasTexture} ảnh xám sáng, nhân với màu MAT.deck.
 */
const deckTex = (() => {
  const S0 = 512, c = document.createElement('canvas'); c.width = c.height = S0; const g = c.getContext('2d');
  g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, S0, S0);
  for (let i = 0; i < 26000; i++) { const v = 180 + vr() * 75 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(vr() * S0, vr() * S0, 1.5, 1.5); }
  g.fillStyle = 'rgba(40,40,40,0.35)'; g.fillRect(0, 0, S0, 3); g.fillRect(0, 0, 3, S0); // mối tấm
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,60,50,${(0.04 + vr() * 0.06).toFixed(2)})`; g.beginPath(); g.arc(vr() * S0, vr() * S0, 10 + vr() * 50, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
})();
MAT.deck.map = deckTex; MAT.deck.bumpMap = deckTex; MAT.deck.bumpScale = 1.5;
// boong (có toạ độ ảnh: mỗi ô vân ≈ 2,2 m) + vạch vàng an toàn chạy dọc hai mép
{
  const pos = [], uv = [], idx = [], NS = 140;
  for (let i = 0; i <= NS; i++) { const x = L0 + LEN * i / NS, w = halfW(x) * 1.03, y = deckY(x) - 0.03; pos.push(x, y, -w, x, y, w); uv.push(x / 2.2, -w / 2.2, x / 2.2, w / 2.2); }
  for (let i = 0; i < NS; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  add(new THREE.Mesh(g, MAT.deck));
  const yel = new THREE.MeshStandardMaterial({ color: 0xe8b21a, roughness: 0.6 });
  for (const sd of [1, -1]) {
    const pts = []; for (let x = -10.5; x <= 2.6; x += 0.5) pts.push(new THREE.Vector3(x, deckY(x) - 0.012, sd * halfW(x) * 0.84));
    const st = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.05, 3), yel)); st.scale.y = 1; st.castShadow = false;
  }
}
// vách đuôi
{
  const x = L0, pts = [];
  for (let j = 0; j <= 16; j++) { const [y, z] = hullPt(x, j / 16, 1); pts.push(new THREE.Vector2(z * 1.01, y)); }
  for (let j = 16; j >= 0; j--) { const [y, z] = hullPt(x, j / 16, -1); pts.push(new THREE.Vector2(z * 1.01, y)); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)), MAT.navy.clone()); m.material.side = THREE.DoubleSide;
  m.rotation.y = Math.PI / 2; add(m, x, 0, 0);
}
// gờ chắn va (rub rail) chạy dọc mạn ngay dưới mép boong
for (const sd of [1, -1]) {
  const pts = [];
  for (let x = -10.95; x <= 10.4; x += 0.3) { const [y, z] = hullPt(x, 0.05, sd); pts.push(new THREE.Vector3(x, y, z + sd * 0.03)); }
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.06, 8), MAT.navy));
}
// mạn chắn sóng (bulwark) đặc ở nửa mũi: tấm thép trắng loe theo mạn, mũ mạn xanh đậm, lỗ luồn dây neo
const BW0 = 2.4; // lan can ống từ đuôi tới đây, phía trước là mạn chắn sóng
const bwH = x => 0.95 * smooth(BW0, BW0 + 1.6, x);
const bwZ = (x, h) => { const w = halfW(x) * 1.02; return w + h * 0.16 * smooth(BW0, 9, x) * Math.min(1, w / 0.6); };
{
  const mat = MAT.navy.clone(); mat.side = THREE.DoubleSide;
  for (const sd of [1, -1]) {
    const pos = [], idx = [], NS = 70, cap = [];
    for (let i = 0; i <= NS; i++) {
      const x = BW0 + (L1 - 0.02 - BW0) * i / NS, h = bwH(x), y = deckY(x) - 0.03;
      pos.push(x, y, sd * halfW(x) * 1.02, x, y + h, sd * bwZ(x, h));
      cap.push(new THREE.Vector3(x, y + h, sd * bwZ(x, h)));
    }
    for (let i = 0; i < NS; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    add(new THREE.Mesh(g, mat));
    add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cap), 120, 0.055, 8), MAT.railBlue));
    // gân tăng cứng mặt trong + lỗ luồn dây (khung bầu dục)
    for (let x = BW0 + 1.2; x < 10; x += 0.9) { const h = bwH(x); const st = add(box(0.06, h, 0.1, MAT.navy), x, deckY(x) + h / 2, sd * (bwZ(x, h / 2) - 0.07)); st.rotation.x = -sd * 0.16; }
    const cx = 8.6, ch = add(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 20), MAT.steel), cx, deckY(cx) + 0.55, sd * (bwZ(cx, 0.55) + 0.01));
    ch.scale.set(1.5, 1, 1); ch.rotation.x = -sd * 0.16;
  }
}
// lan can ống inox từ đuôi tới mạn chắn sóng: tay vịn, hai thanh giữa, cột chống
{
  const railH = 0.95;
  for (const side of [1, -1]) {
    const pts = [];
    for (let x = -10.75; x <= BW0 + 1.6; x += 0.4) pts.push(new THREE.Vector3(x, deckY(x) + railH, side * halfW(x) * 1.0));
    add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.035, 8), MAT.railBlue));
    for (const k of [0.36, 0.68]) add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => p.clone().setY(p.y - railH * k))), 140, 0.018, 6), MAT.railBlue));
  }
  // lan can ngang đuôi tàu (chừa lối lên xuống ở giữa)
  for (const sd of [1, -1]) {
    const z0 = sd * halfW(-10.75) * 1.0, z1 = sd * 0.7, y = deckY(-10.75);
    for (const k of [1, 0.64, 0.32]) { const r = add(cyl(k === 1 ? 0.035 : 0.018, k === 1 ? 0.035 : 0.018, Math.abs(z0 - z1), MAT.railBlue, 8), -10.75, y + railH * k, (z0 + z1) / 2); r.rotation.x = Math.PI / 2; }
    add(cyl(0.03, 0.03, railH, MAT.railBlue, 6), -10.75, y + railH / 2, z1);
  }
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.028, 0.034, railH, 8), MAT.railBlue, 40);
  let n = 0; const M = new THREE.Matrix4();
  for (const side of [1, -1]) for (let x = -10.75; x <= BW0 + 1.5; x += 0.8) { M.makeTranslation(x, deckY(x) + railH / 2, side * halfW(x) * 1.0); posts.setMatrixAt(n++, M); }
  posts.count = n; add(posts);
}

// ---------- Thượng tầng (vách thu vào phía trên như tàu thật) ----------
/**
 * Khối lăng trụ vát cạnh tròn. Vách hai bên nghiêng vào trong theo độ cao (tumblehome).
 * @param {number[][]} profile các điểm [x, y] mặt cắt dọc.
 * @param {number} depth bề rộng tại chân khối. @param {number} y0 cao độ chân khối. @param {number} tum độ thu vào / 1 m cao.
 */
function prism(profile, depth, mat, bevel = 0.07, y0 = 0, tum = 0) {
  const s = new THREE.Shape(profile.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: depth - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 4 });
  g.translate(0, 0, -(depth - 2 * bevel) / 2);
  if (tum) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 - tum * (p.getY(i) - y0))); g.computeVertexNormals(); }
  return add(new THREE.Mesh(g, mat));
}
const H1 = { y0: 1.35, half: 2.2, tum: 0.04 }, H2 = { y0: 3.3, half: 1.9, tum: 0.05 };
const sideZ = (H, y) => H.half * (1 - H.tum * (y - H.y0));
prism([[-6.6, 1.35], [2.8, 1.35], [2.1, 3.3], [-6.6, 3.3]], 4.4, MAT.blue, 0.07, H1.y0, H1.tum);
prism([[-3.6, 3.3], [2.0, 3.3], [1.2, 4.7], [-3.6, 4.7]], 3.8, MAT.blue, 0.07, H2.y0, H2.tum);
prism([[-3.7, 4.7], [1.3, 4.7], [1.25, 4.82], [-3.7, 4.82]], 2 * sideZ(H2, 4.7) + 0.1, MAT.blue, 0.03);
// mái hắt nắng trên kính lái, gờ mép nóc thượng tầng dưới, sọc xanh đậm + chỉ vàng chạy dọc chân thượng tầng
add(box(0.75, 0.05, 2 * sideZ(H2, 4.7) + 0.2, MAT.blue), 1.5, 4.76, 0).rotation.z = -0.14;
prism([[-6.65, 3.3], [2.12, 3.3], [2.08, 3.38], [-6.65, 3.38]], 2 * sideZ(H1, 3.3) + 0.08, MAT.blue, 0.025);
for (const s of [1, -1]) {
  const t = -s * Math.atan(H1.tum * H1.half);
  // ảnh mẫu: thượng tầng một màu xanh da trời; chỉ có huy hiệu + biển số đỏ ở vách bên (vẽ ở mục decal phía dưới)
  void t;
}
/**
 * Vân kính cửa sổ vẽ bằng canvas: trời phản chiếu sáng ở mép trên, tối dần xuống dưới, một vệt loá xiên.
 * Nhờ đó kính không còn là ô đen phẳng khi nhìn ban ngày; ban đêm phần phát sáng (emissive) vẫn dùng như cũ.
 */
const glassTex = (() => {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#9fb4c4'); gr.addColorStop(0.35, '#3d5466'); gr.addColorStop(1, '#0c151d');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(62, 0); g.lineTo(28, 128); g.lineTo(-4, 128); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.1)'; g.beginPath(); g.moveTo(76, 0); g.lineTo(86, 0); g.lineTo(52, 128); g.lineTo(42, 128); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
for (const m of [MAT.glass, MAT.win]) { m.map = glassTex; m.color.set(0xb8c4cc); }
/** Phao tròn cứu sinh: 4 khúc cam xen 4 khúc trắng (vẽ theo chiều vòng của TorusGeometry). */
MAT.buoy = (() => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 8; const g = c.getContext('2d');
  for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f4f4f0' : '#ff5a1f'; g.fillRect(k * 32, 0, 32, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.4, clearcoat: 0.5 });
})();

/** Ô kính đặt sát vách nghiêng (tự xoay theo độ thu của vách). */
function sidePane(w, h, x, y, s, H, mat) {
  const m = add(box(w, h, 0.04, mat), x, y, s * (sideZ(H, y) + 0.03));
  m.rotation.x = -s * Math.atan(H.tum * H.half);
  return m;
}
{
  const ang = Math.atan2(0.8, 1.4), n = new THREE.Vector2(1.4, 0.8).normalize();
  const f = 0.55, px = 2.0 - 0.8 * f + n.x * 0.09, py = 3.3 + 1.4 * f + n.y * 0.09;
  for (let k = 0; k < 5; k++) {
    const z = -1.36 + k * 0.68;
    add(box(0.04, 0.66, 0.6, MAT.glass), px, py, z).rotation.z = ang;
    // cần gạt nước
    const wp = add(box(0.015, 0.5, 0.025, MAT.black), px + n.x * 0.03, py + n.y * 0.03, z - 0.12);
    wp.rotation.set(0.5, 0, ang);
  }
  const a2 = Math.atan2(0.7, 1.95), n2 = new THREE.Vector2(1.95, 0.7).normalize();
  const px2 = 2.8 - 0.7 * 0.62 + n2.x * 0.09, py2 = 1.35 + 1.95 * 0.62 + n2.y * 0.09;
  for (let k = 0; k < 4; k++) add(box(0.04, 0.42, 0.5, MAT.win), px2, py2, -1.2 + k * 0.8).rotation.z = a2;
}
for (const s of [1, -1]) {
  for (let k = 0; k < 5; k++) sidePane(0.7, 0.5, -5.6 + k * 1.15, 2.6, s, H1, MAT.win);
  sidePane(0.75, 1.45, 1.25, 2.1, s, H1, MAT.white);
  add(box(0.05, 0.16, 0.05, MAT.steel), 0.95, 2.15, s * (sideZ(H1, 2.15) + 0.06)); // tay nắm cửa
  for (let k = 0; k < 4; k++) sidePane(0.72, 0.55, -2.9 + k * 0.95, 4.08, s, H2, MAT.glass);
  // ô kính tròn trên cửa ra vào + viền thép
  const tt = -s * Math.atan(H1.tum * H1.half);
  const ph = add(cyl(0.13, 0.13, 0.03, MAT.win, 20), 1.25, 2.45, s * (sideZ(H1, 2.45) + 0.06)); ph.rotation.x = Math.PI / 2 + tt;
  const pr = add(new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.025, 8, 24), MAT.steel), 1.25, 2.45, s * (sideZ(H1, 2.45) + 0.07)); pr.rotation.x = tt;
  const ring = add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 10, 28), MAT.buoy), -0.35, 2.55, s * (sideZ(H1, 2.55) + 0.08));
  ring.rotation.x = tt;
  // phao bè tự thổi trong ống chứa trắng có đai xanh, nằm trên giá
  const raft = add(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.9, 6, 18), MAT.white), -7.6, 1.95, s * 2.2);
  raft.rotation.z = Math.PI / 2;
  for (const dx of [-0.38, 0, 0.38]) add(cyl(0.335, 0.335, 0.05, MAT.navy, 18), -7.6 + dx, 1.95, s * 2.2).rotation.z = Math.PI / 2;
  for (const dx of [-0.35, 0.35]) add(box(0.08, 0.3, 0.6, MAT.frame), -7.6 + dx, 1.6, s * 2.2);
  // phao tròn treo ngoài lan can
  for (const x of [-9.9, -4.6]) add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 10, 28), MAT.buoy), x, deckY(x) + 0.55, s * (halfW(x) + 0.09));
}
// huy hiệu + biển số đỏ "HQ 14-01-09" trên vách bên thượng tầng (như ảnh lễ thượng cờ tàu, kho tư liệu 2021)
{
  const decal = (w, h, paint) => {
    const c = document.createElement('canvas'); c.width = Math.round(w * 400); c.height = Math.round(h * 400); paint(c.getContext('2d'), c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, polygonOffset: true, polygonOffsetFactor: -2 });
  };
  const emb = decal(0.6, 0.6, (g, w) => drawHuyHieu(g, w / 2, w / 2, w / 2 - 2));
  const plate = decal(0.95, 0.26, (g, w, h) => { g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.56}px "Be Vietnam Pro", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HQ 14-01-09', w / 2, h / 2 + 3); });
  for (const s of [1, -1]) {
    const tt = -s * Math.atan(H1.tum * H1.half);
    for (const [m, w, h, x] of [[emb, 0.6, 0.6, -0.6], [plate, 0.95, 0.26, 0.32]]) {
      const d = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), x, 1.95, s * (sideZ(H1, 1.95) + 0.032));
      d.rotation.set(tt, s > 0 ? 0 : Math.PI, 0); d.castShadow = false;
    }
  }
}
// khung cửa kính bao quanh mọi ô kính
for (const m of [...boat.children]) {
  if ((m.material !== MAT.glass && m.material !== MAT.win) || m.geometry.type !== 'BoxGeometry') continue; // chỉ ô kính chữ nhật
  const q = m.geometry.parameters, dims = [q.width, q.height, q.depth], thin = dims.indexOf(Math.min(...dims));
  const f = new THREE.Mesh(new THREE.BoxGeometry(...dims.map((v, i) => i === thin ? v * 0.5 : v + 0.11)), MAT.winFrame);
  f.position.copy(m.position); f.rotation.copy(m.rotation); boat.add(shadowy(f));
}
// thang lên nóc ở vách sau
for (const z of [0.95, 1.45]) add(cyl(0.025, 0.025, 2.0, MAT.steel, 8), -6.75, 2.35, z);
for (let y = 1.6; y < 3.3; y += 0.28) add(cyl(0.018, 0.018, 0.5, MAT.steel, 6), -6.75, y, 1.2).rotation.x = Math.PI / 2;
// mái che buồng lái + lan can mái
add(box(3.4, 0.06, 3.5, MAT.roof), -0.8, 6.15, 0);
for (const [x, z] of [[-2.4, 1.6], [-2.4, -1.6], [0.8, 1.6], [0.8, -1.6]]) add(cyl(0.04, 0.04, 1.33, MAT.steel, 8), x, 5.48, z);
{
  const pts = [[-3.4, 1.65], [1.1, 1.65], [1.1, -1.65], [-3.4, -1.65], [-3.4, 1.65]].map(([x, z]) => new THREE.Vector3(x, 5.6, z));
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.01), 80, 0.03, 6), MAT.railBlue));
}
// cột ra-đa kiểu ba chân: trụ chính ngả nhẹ về sau, hai chân chống đứng trên mái che, sàn ra-đa phía trước có lan can,
// xà ngang treo đèn hiệu + ăng-ten định vị, ăng-ten roi hai bên, còi hơi, đèn pha rọi.
/**
 * Ống tròn nối hai điểm (chân cột, thanh giằng, cần cẩu).
 * @param {THREE.Vector3} a điểm đầu. @param {THREE.Vector3} b điểm cuối. @param {number} r bán kính.
 * @returns {THREE.Mesh}
 */
function strut(a, b, r, mat, parent = boat) {
  const d = new THREE.Vector3().subVectors(b, a), m = cyl(r, r, d.length(), mat, 10);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return add(m, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, parent);
}
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const poleX = y => -0.75 - 0.25 * (y - 4.82) / 4.55; // trụ chính từ nóc thượng tầng (4,82 m) lên đỉnh (9,37 m)
strut(V3(-0.75, 4.82, 0), V3(-1.0, 9.37, 0), 0.085, MAT.railBlue);
add(cyl(0.12, 0.14, 0.12, MAT.white, 14), -0.75, 4.88, 0);
for (const s of [1, -1]) {
  strut(V3(-2.35, 6.18, s * 1.05), V3(poleX(8.0) - 0.04, 8.0, s * 0.08), 0.055, MAT.railBlue);
  strut(V3(-2.0, 6.9, s * 0.83), V3(poleX(6.9) - 0.05, 6.9, 0), 0.028, MAT.railBlue);
  add(box(0.22, 0.05, 0.22, MAT.white), -2.35, 6.2, s * 1.05);
}
// sàn ra-đa: mặt lưới thép, lan can vòng, giá đỡ chéo từ trụ
add(box(1.15, 0.05, 1.05, MAT.frame), 0.42, 7.02, 0);
strut(V3(poleX(6.55), 6.55, 0), V3(0.85, 7.0, 0), 0.035, MAT.white);
for (const s of [1, -1]) strut(V3(poleX(7.0), 7.0, s * 0.05), V3(0.4, 7.0, s * 0.5), 0.03, MAT.white);
{
  const pts = [[-0.12, 0.5], [0.97, 0.5], [0.97, -0.5], [-0.12, -0.5]].map(([x, z]) => V3(x, 7.42, z));
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...pts, pts[0]], false, 'catmullrom', 0.01), 60, 0.02, 6), MAT.railBlue));
  for (const p of pts) add(cyl(0.018, 0.018, 0.4, MAT.railBlue, 6), p.x, 7.22, p.z);
}
add(box(0.42, 0.3, 0.36, MAT.white), 0.45, 7.2, 0);            // hộp truyền động ra-đa
add(cyl(0.09, 0.12, 0.16, MAT.frame, 12), 0.45, 7.42, 0);
const radar = new THREE.Group(); radar.position.set(0.45, 7.56, 0); boat.add(radar);
add(box(0.14, 0.22, 2.3, MAT.white), 0, 0.02, 0, radar);         // ăng-ten quét dạng thanh mở
add(box(0.03, 0.18, 2.24, MAT.navy), 0.08, 0.02, 0, radar);       // khe phát sóng
add(box(0.2, 0.06, 0.3, MAT.white), -0.02, -0.12, 0, radar);
// xà ngang + đèn hiệu + ăng-ten
add(box(0.12, 0.1, 2.7, MAT.railBlue), poleX(8.3) - 0.02, 8.3, 0);
for (const s of [1, -1]) {
  add(box(0.14, 0.2, 0.14, MAT.black), poleX(8.3) - 0.02, 8.18, s * 1.25);
  add(cyl(0.012, 0.025, 1.8, MAT.white, 6), poleX(8.3) - 0.02, 9.25, s * 1.3);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.white), poleX(8.3) - 0.02, 8.36, s * 0.65);
  add(cyl(0.17, 0.2, 0.36, MAT.steel, 16), 0.9, 5.05, s * 1.25).rotation.z = Math.PI / 2;   // đèn pha rọi
  add(cyl(0.21, 0.21, 0.04, MAT.glass, 16), 1.09, 5.05, s * 1.25).rotation.z = Math.PI / 2;
  add(cyl(0.015, 0.03, 4, MAT.white, 6), -3.3, 6.8, s * 1.55).rotation.z = 0.12;              // ăng-ten roi
}
add(new THREE.Mesh(new THREE.SphereGeometry(0.48, 24, 16), MAT.white), -3.0, 5.35, 1.05);      // vòm ra-đa phụ
add(cyl(0.22, 0.26, 0.5, MAT.white, 14), -3.0, 5.0, 1.05);
add(new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 14, 1, true), MAT.steel), poleX(8.7) + 0.2, 8.7, 0).rotation.z = -Math.PI / 2; // còi hơi
add(cyl(0.04, 0.04, 1.1, MAT.white, 8), -1.4, 7.35, 0).rotation.z = Math.PI / 2;
// điều hoà + ống thông gió trên nóc thượng tầng dưới
add(box(0.9, 0.45, 0.7, MAT.white), -5.4, 3.6, 0.9); add(box(0.86, 0.04, 0.66, MAT.frame), -5.4, 3.83, 0.9);
for (const [x, z] of [[-5.6, -1.0], [-4.6, -1.2]]) { add(cyl(0.12, 0.12, 0.5, MAT.white, 12), x, 3.62, z); add(new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.04, 8, 14, Math.PI), MAT.white), x + 0.12, 3.87, z).rotation.y = 0; }
// mái che boong sau + xuồng cao su cứu hộ (RIB) đặt trên giá, có cần cẩu
add(box(3.6, 0.06, 5.2, MAT.roof), -8.7, 3.55, 0);
for (const [x, z] of [[-10.3, 2.4], [-10.3, -2.4], [-7.1, 2.4], [-7.1, -2.4]]) add(cyl(0.04, 0.04, 2.1, MAT.steel, 8), x, 2.5, z);
{
  const rib = new THREE.Group(); rib.position.set(-9.0, 1.95, 0); boat.add(rib);
  const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0xff5a1f, roughness: 0.55, clearcoat: 0.3 });
  const pts = [];
  for (let k = 0; k <= 40; k++) { const t = k / 40 * Math.PI * 2, c = Math.cos(t); pts.push(V3(c > 0 ? 1.35 * Math.pow(c, 0.6) : 1.25 * c, 0, 0.62 * Math.sin(t))); }
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 80, 0.22, 14, true), tubeMat), 0, 0, 0, rib);
  add(box(2.3, 0.08, 0.95, MAT.white), -0.05, -0.16, 0, rib);
  add(box(0.4, 0.35, 0.35, MAT.white), 0.1, 0.05, 0, rib);
  add(box(0.04, 0.2, 0.3, MAT.glass), 0.32, 0.27, 0, rib).rotation.z = -0.4;
  add(box(0.3, 0.42, 0.2, MAT.black), -1.32, 0.12, 0, rib);   // máy đuôi
  for (const z of [-0.45, 0.45]) add(box(0.25, 0.28, 0.1, MAT.frame), 0, -0.35, z, rib); // giá đỡ
  strut(V3(-6.9, deckY(-6.9), -1.9), V3(-6.9, 3.2, -1.9), 0.07, MAT.white);
  strut(V3(-6.9, 3.2, -1.9), V3(-8.9, 3.3, -0.2), 0.055, MAT.white);
  strut(V3(-8.9, 3.3, -0.2), V3(-8.9, 2.25, -0.05), 0.008, MAT.black);
}
// cọc bích, tời neo
for (const sd of [1, -1]) for (const x of [-9.8, 8.4]) add(cyl(0.1, 0.12, 0.35, MAT.black), x, deckY(x) + 0.17, sd * halfW(x) * 0.7);
add(box(0.6, 0.35, 0.8, MAT.black), 9.3, deckY(9.3) + 0.17, 0);

// thủy thủ mặc áo phao đứng mũi tàu quan sát (như ảnh mẫu)
const MATP = {
  vest: new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.6 }), camo: new THREE.MeshStandardMaterial({ color: 0x4a5236, roughness: 0.9 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xc89474, roughness: 0.7 }), cap: new THREE.MeshStandardMaterial({ color: 0x3d4430, roughness: 0.9 }),
};
/**
 * Thuỷ thủ mặc rằn ri + áo phao đứng mũi tàu (như ảnh mẫu). Có KHỚP để cử động (lệnh HT 05/12/2026 "thuỷ thủ bắn phải cử động cho thật"):
 * thân (torso, xoay quanh hông) chứa đầu, mũ, hai tay (xoay quanh vai). Trạng thái hoạt hoạ trong userData:
 * aim 0..1 (giương súng), kick (giật khi bắn), binoc (đang cầm ống nhòm), look (góc quay đầu). Hoạt hoạ ở animSailors().
 * @param {number} x @param {number} z vị trí trên boong. @param {number} ry hướng đứng. @param {boolean} binoc cầm ống nhòm.
 */
function sailor(x, z, ry, binoc) {
  const g = new THREE.Group();
  const capM = (r, l, m) => shadowy(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 4, 12), m));
  // chân
  for (const sz of [0.11, -0.11]) { const l = capM(0.085, 0.62, MATP.camo); l.position.set(0, 0.42, sz); g.add(l); const boot = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.12), MAT.black)); boot.position.set(0.04, 0.05, sz); g.add(boot); }
  const torso = new THREE.Group(); torso.position.y = 0.8; g.add(torso);
  const body = capM(0.2, 0.42, MATP.vest); body.position.y = 0.32; torso.add(body);
  const collar = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.08, 12), MATP.camo)); collar.position.y = 0.66; torso.add(collar);
  const headG = new THREE.Group(); headG.position.y = 0.76; torso.add(headG);
  const head = shadowy(new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), MATP.skin)); head.position.y = 0; headG.add(head);
  const hat = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.13, 0.09, 18), MATP.cap)); hat.position.y = 0.11; headG.add(hat);
  const brim = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.015, 0.2), MATP.cap); brim.position.set(0.13, 0.07, 0); headG.add(brim);
  const arms = [];
  for (const sz of [1, -1]) {
    const sh = new THREE.Group(); sh.position.set(0, 0.55, sz * 0.27); torso.add(sh);
    const arm = capM(0.062, 0.46, MATP.camo); arm.position.y = -0.27; sh.add(arm);
    const hand = shadowy(new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), MATP.skin)); hand.position.y = -0.55; sh.add(hand);
    arms.push(sh);
  }
  let bino = null;
  if (binoc) { bino = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.18), MAT.black); bino.position.set(0.17, -0.01, 0); headG.add(bino); }
  g.position.set(x, deckY(x) - 0.02, z); g.rotation.y = ry; boat.add(g);
  g.userData = { torso, headG, arms, bino, binoc, aim: 0, kick: 0, look: 0, lookTo: 0, lookT: 0, ph: vr() * 6, binoT: vr() * 8 };
  return g;
}
/**
 * Hoạt hoạ thuỷ thủ mỗi khung hình: thở (thân phập phồng), lắc theo sóng, quay đầu nhìn quanh; khi có mục tiêu thì
 * giương súng (hai tay đưa ra trước, tì vai), mỗi phát bắn thân giật lùi + vai giật lên rồi về; người cầm ống nhòm
 * lúc rảnh thỉnh thoảng đưa ống nhòm lên quan sát.
 * @param {number} dt giây. @param {number} t thời gian (giây). @param {number} roll độ lắc ngang tàu (rad).
 */
function animSailors(dt, t, roll) {
  for (const s of SAILORS) {
    const u = s.userData, k = 1 - Math.exp(-dt * 7);
    u.aimS = (u.aimS || 0) + ((u.aim || 0) - (u.aimS || 0)) * k;
    u.kick = Math.max(0, (u.kick || 0) - dt * 9);
    // ống nhòm: lúc không giương súng, cứ 6–14 giây đưa lên 3–5 giây
    u.binoT -= dt; if (u.binoT < 0) { u.binoUp = !u.binoUp; u.binoT = u.binoUp ? 3 + vr() * 2 : 6 + vr() * 8; }
    const bino = u.binoc && u.binoUp && u.aimS < 0.2 ? 1 : 0; u.binoS = (u.binoS || 0) + (bino - (u.binoS || 0)) * k;
    // quay đầu nhìn quanh khi rảnh
    u.lookT -= dt; if (u.lookT < 0) { u.lookTo = (vr() - 0.5) * 1.1; u.lookT = 1.5 + vr() * 3; }
    u.look += ((u.aimS > 0.3 ? 0 : u.lookTo) - u.look) * (1 - Math.exp(-dt * 3));
    const br = Math.sin(t * 1.7 + u.ph);
    u.torso.position.y = 0.8 + br * 0.006 - u.kick * 0.01;
    u.torso.rotation.z = -0.06 * u.aimS + u.kick * 0.07 + br * 0.01;   // tì súng hơi cúi người ra trước, giật lùi khi bắn
    u.torso.rotation.x = -roll * 0.6 + Math.sin(t * 0.9 + u.ph) * 0.02; // giữ thăng bằng ngược độ lắc tàu
    u.headG.rotation.y = u.look; u.headG.rotation.z = -0.1 * u.binoS;
    const [aR, aL] = u.arms; // aR: vai mạn phải (+z) — tay bóp cò; aL: tay đỡ ốp lót
    const down = 0.08, aimR = 1.35, aimL = 1.55, up = 2.45;
    aR.rotation.z = down + (aimR - down) * u.aimS + (up - down) * u.binoS * (1 - u.aimS) + u.kick * 0.18;
    aL.rotation.z = down + (aimL - down) * u.aimS + (up - down) * u.binoS * (1 - u.aimS) + u.kick * 0.18;
    aR.rotation.x = -0.25 * u.aimS - 0.35 * u.binoS + 0.05 * Math.sin(t * 1.3 + u.ph) * (1 - u.aimS);
    aL.rotation.x = 0.5 * u.aimS + 0.35 * u.binoS - 0.05 * Math.sin(t * 1.3 + u.ph) * (1 - u.aimS);
    if (u.bino) u.bino.visible = u.binoS > 0.5;
    if (u.rifle) { u.rifle.rotation.z = -0.9 * (1 - u.aimS) + u.kick * 0.22; u.rifle.rotation.y = 0.35 * (1 - u.aimS); u.rifle.position.set(0.22 - 0.06 * (1 - u.aimS) - u.kick * 0.04, 0.53 - 0.16 * (1 - u.aimS), -0.06); }
  }
}
// bản 3: ba thuỷ thủ này cầm tiểu liên khi vớt được "Súng tiểu liên chiến sĩ" (chien-dau.js)
const SAILORS = [sailor(7.4, 0.75, 0.25, true), sailor(6.6, -0.4, -0.12, true), sailor(5.6, 1.0, 0.5, false)];

// cờ đỏ sao vàng
const flagGeo = new THREE.PlaneGeometry(1.5, 1.0, 20, 10);
flagGeo.translate(-0.75, -0.5, 0);
const flagBase = flagGeo.attributes.position.array.slice();
{
  const c = document.createElement('canvas'); c.width = 300; c.height = 200; const g = c.getContext('2d');
  g.fillStyle = '#da251d'; g.fillRect(0, 0, 300, 200); g.fillStyle = '#ffde00'; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 26 : 66; g.lineTo(150 + Math.cos(a) * r, 104 + Math.sin(a) * r); }
  g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  add(new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.7 })), -1.95, 7.4, 0);
}

const BOAT_BODY = boat.children.slice(); // phần thân dựng bằng mã — ẩn đi khi có GLB tàu Hải quan

// ---------- Đèn hành trình + đèn pha rọi ----------
const navLights = [];
const navLight = (color, x, y, z) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color }));
  m.position.set(x, y, z); boat.add(m); navLights.push({ m, base: new THREE.Color(color) });
};
navLight(0x22ff55, 1.15, 4.5, 2.0); navLight(0xff2222, 1.15, 4.5, -2.0);
navLight(0xffffff, -0.9, 9.45, 0); navLight(0xffffff, L0 - 0.02, 2.0, 0);
const pGreen = new THREE.PointLight(0x33ff66, 0, 6); pGreen.position.set(1.4, 4.5, 2.2); boat.add(pGreen);
const pRed = new THREE.PointLight(0xff3333, 0, 6); pRed.position.set(1.4, 4.5, -2.2); boat.add(pRed);
const spot = new THREE.SpotLight(0xfff1d6, 0, 90, 0.22, 0.6, 1.2);
spot.position.set(1.1, 5.05, 1.25); spot.target.position.set(40, -2, 3); boat.add(spot, spot.target);
const beamGeo = new THREE.ConeGeometry(5.5, 48, 32, 1, true); beamGeo.translate(0, -24, 0);
const beamMat = new THREE.ShaderMaterial({
  uniforms: { uOp: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: `varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(max(abs(dot(n,normalize(-mv.xyz))),1e-4),2.5); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(max(vUv.y,1e-4),2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }`,
});
const beam = new THREE.Mesh(beamGeo, beamMat);
beam.position.copy(spot.position);
beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(39, -7, 2).normalize());
// chùm nón khối bị lộ vành đáy thành vòng sáng giả → không gắn vào tàu; đèn pha chỉ thể hiện bằng vệt rọi trên mặt nước (shader biển)

// ---------- Hạt bọt sóng ----------
const NP = 2600;
const pPos = new Float32Array(NP * 3), pAlpha = new Float32Array(NP), pSize = new Float32Array(NP);
const pVel = new Float32Array(NP * 3), pLife = new Float32Array(NP), pMax = new Float32Array(NP), pS0 = new Float32Array(NP);
let pHead = 0;
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3).setUsage(THREE.DynamicDrawUsage));
pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAlpha, 1).setUsage(THREE.DynamicDrawUsage));
pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1).setUsage(THREE.DynamicDrawUsage));
const pMat = new THREE.ShaderMaterial({
  uniforms: { uScale: { value: 500 }, uCol: { value: new THREE.Color(1, 1, 1) } }, transparent: true, depthWrite: false,
  vertexShader: `attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`,
});
const particles = new THREE.Points(pGeo, pMat);
particles.frustumCulled = false;
scene.add(particles);
const _v = new THREE.Vector3(), _d = new THREE.Vector3();
const shipVel = new THREE.Vector3();
/** Phát một hạt bọt: gốc + vận tốc theo khung tàu, cộng thêm `carry` phần vận tốc tàu. */
function emit(lx, ly, lz, vx, vy, vz, life, size, carry) {
  const i = pHead; pHead = (pHead + 1) % NP;
  _v.set(lx, ly, lz); boat.localToWorld(_v);
  _d.set(vx, vy, vz).applyQuaternion(boat.quaternion).addScaledVector(shipVel, carry);
  pPos.set([_v.x, _v.y, _v.z], i * 3); pVel.set([_d.x, _d.y, _d.z], i * 3);
  pLife[i] = 0; pMax[i] = life; pS0[i] = size;
}

// ---------- Khói máy: hai ống xả sau thượng tầng, khói đậm khi tăng ga, trôi lại phía sau và tan dần ----------
for (const z of [-1.25, 1.25]) {
  add(cyl(0.16, 0.19, 1.0, MAT.navy, 14), -5.9, 3.8, z);
  add(cyl(0.17, 0.17, 0.08, MAT.black, 14), -5.9, 4.32, z);
}
const NS_ = 420, sPos = new Float32Array(NS_ * 3), sVel = new Float32Array(NS_ * 3), sLife = new Float32Array(NS_), sMax = new Float32Array(NS_).fill(1), sA = new Float32Array(NS_), sSz = new Float32Array(NS_);
let sHead = 0;
const sGeo = new THREE.BufferGeometry();
sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3).setUsage(THREE.DynamicDrawUsage));
sGeo.setAttribute('aAlpha', new THREE.BufferAttribute(sA, 1).setUsage(THREE.DynamicDrawUsage));
sGeo.setAttribute('aSize', new THREE.BufferAttribute(sSz, 1).setUsage(THREE.DynamicDrawUsage));
const smokeMat = new THREE.ShaderMaterial({
  uniforms: { uScale: { value: 500 }, uCol: { value: new THREE.Color(0.5, 0.5, 0.5) } }, transparent: true, depthWrite: false,
  vertexShader: `attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=(1.-smoothstep(.1,.5,d*puff))*vA; /* ngưỡng smoothstep phải tăng dần: smoothstep(.5,.1,x) không xác định theo chuẩn GLSL → NaN → ô vuông đen (05/12/2026) */ if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`,
});
const smoke = new THREE.Points(sGeo, smokeMat); smoke.frustumCulled = false; scene.add(smoke);
/** Nhả một cụm khói tại điểm (lx, ly, lz) theo khung tàu; khói đứng yên trong không gian nên tự kéo thành vệt sau lái. */
function puff(lx, ly, lz, heavy) {
  const i = sHead; sHead = (sHead + 1) % NS_;
  _v.set(lx, ly, lz); boat.localToWorld(_v);
  sPos.set([_v.x, _v.y, _v.z], i * 3); sVel.set([(Math.random() - 0.5) * 0.4, 1.2 + Math.random() * 1.2, (Math.random() - 0.5) * 0.4], i * 3);
  sLife[i] = 0; sMax[i] = 2 + Math.random() * 2 + heavy * 0.5; sSz[i] = 0.5;
}
/** Cập nhật khói: bốc lên chậm dần, gió đẩy ngang, nở to và mờ dần. @param {number} dt giây. */
function updateSmoke(dt, thr) {
  let n = (3 + thr * 7) * dt; // HT 05/12: hết ga khói quá nhiều → chỉ một làn mỏng
  while (n > 0) { if (n >= 1 || Math.random() < n) { puff(-5.9, 4.45, -1.25, thr); puff(-5.9, 4.45, 1.25, thr); } n -= 1; }
  for (let i = 0; i < NS_; i++) {
    if (sLife[i] >= sMax[i]) { sA[i] = 0; continue; }
    sLife[i] += dt; const j = i * 3, fr = sLife[i] / sMax[i];
    sVel[j + 1] *= Math.exp(-dt * 0.6); sVel[j] += 0.35 * dt; sVel[j + 2] += 0.2 * dt; // gió nhẹ
    sPos[j] += sVel[j] * dt; sPos[j + 1] += sVel[j + 1] * dt; sPos[j + 2] += sVel[j + 2] * dt;
    sA[i] = Math.min(1, sLife[i] * 5) * Math.pow(Math.max(0, 1 - fr), 1.6) * (0.1 + 0.06 * thr); // max(0,…): hạt vừa quá tuổi cho 1−fr < 0 → Math.pow ra NaN → ô vuông đen (05/12/2026)
    sSz[i] = 0.5 + fr * (2.4 + thr * 0.8);
  }
  sGeo.attributes.position.needsUpdate = sGeo.attributes.aAlpha.needsUpdate = sGeo.attributes.aSize.needsUpdate = true;
}

/** Quầng sáng tròn (vẽ canvas) dùng cho đèn quay và đèn pha nhìn từ xa. */
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 62, 128, 4); // vệt sao ngang kiểu ống kính
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const glowSprite = color => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false })); s.scale.setScalar(2.4); return s; };

// ---------- Đảo đá vôi (kiểu vịnh Quảng Ninh) ----------
const hash3 = (x, y, z) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return v - Math.floor(v); };
function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t, c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), u), L(c(0, 1, 0), c(1, 1, 0), u), v), L(L(c(0, 0, 1), c(1, 0, 1), u), L(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
const fbm3 = (x, y, z) => noise3(x, y, z) * 0.5 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.25 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.125 + noise3(x * 8.7, y * 8.7, z * 8.7) * 0.0625;
/**
 * Vân đá vôi vịnh Hạ Long vẽ bằng canvas: nền xám ngà, vệt đen/cam chảy dọc do nước mưa hoà tan đá, vân lớp nằm ngang.
 * Dùng làm cả bản đồ màu và bản đồ gồ ghề (bumpMap). @returns {THREE.CanvasTexture}
 */
const rockTex = (() => {
  const S0 = 512, c = document.createElement('canvas'); c.width = c.height = S0; const g = c.getContext('2d');
  g.fillStyle = '#cfc9bb'; g.fillRect(0, 0, S0, S0);
  for (let i = 0; i < 700; i++) { const v = 150 + vr() * 90 | 0; g.fillStyle = `rgba(${v},${v - 4},${v - 12},0.18)`; g.beginPath(); g.arc(vr() * S0, vr() * S0, 3 + vr() * 22, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const y = vr() * S0; g.fillStyle = `rgba(70,64,54,${(0.05 + vr() * 0.08).toFixed(2)})`; g.fillRect(0, y, S0, 1 + vr() * 3); }
  for (let i = 0; i < 230; i++) {
    const x = vr() * S0, y0 = vr() * S0 * 0.9, len = 40 + vr() * 380, w = 1 + vr() * (vr() < 0.15 ? 14 : 5), orange = vr() < 0.22;
    const gr = g.createLinearGradient(0, y0, 0, y0 + len);
    gr.addColorStop(0, orange ? `rgba(150,96,52,${(0.12 + vr() * 0.18).toFixed(2)})` : `rgba(32,30,27,${(0.12 + vr() * 0.35).toFixed(2)})`); gr.addColorStop(1, 'rgba(32,30,27,0)');
    g.fillStyle = gr;
    for (let k = -1; k <= 1; k++) g.fillRect(x + k * S0, y0, w, len); // lặp liền mép trái–phải
    if (y0 + len > S0) for (let k = -1; k <= 1; k++) g.fillRect(x + k * S0, y0 - S0, w, len);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 2); t.anisotropy = 8; return t;
})();
const ROCK_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, map: rockTex, bumpMap: rockTex, bumpScale: 3, roughness: 0.93 });
const TREE_MAT = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
const TREE_GEO = (() => {
  const g = new THREE.IcosahedronGeometry(1, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 0.82 + 0.3 * hash3(p.getX(i) * 3.1, p.getY(i) * 2.7, p.getZ(i) * 1.9); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.72, p.getZ(i) * k); }
  g.deleteAttribute('normal'); const m = mergeVertices(g); m.computeVertexNormals(); return m;
})();
const KARST_H = 2.4; // chiều cao khối mẫu (bán kính 1): giữ tỉ lệ gần thật để tính pháp tuyến, chọn chỗ mọc cây cho đúng
const wrapAng = a => Math.atan2(Math.sin(a), Math.cos(a));
/**
 * Dựng hình khối một dạng núi đá vôi mẫu (bán kính ≈ 1, cao KARST_H) ở độ chi tiết cho trước; tái dùng bằng xoay + đổi tỉ lệ.
 * Đặc điểm theo đảo đá vôi vịnh Hạ Long:
 *  - vách dựng gần thẳng đứng, rãnh dọc sắc cạnh do nước mưa hoà tan đá;
 *  - gờ đá nằm ngang đứt quãng, mặt gờ hướng lên nên cây bám thành mảng;
 *  - chân núi bị sóng khoét lõm (notch) và 1–2 hang vòm ăn sâu vào trong ở mực nước;
 *  - tán cây phủ đỉnh và gờ được đẩy gồ lên thành khối.
 * Cùng `type` + `seed` thì hình dạng như nhau ở mọi độ chi tiết (dùng cho bản gần / bản xa).
 * @param {number} type 0 tháp, 1 lưng rùa, 2 hai đỉnh, 3 nghiêng. @param {number} seed hạt nhiễu.
 * @param {number} segA số đoạn quanh vòng. @param {number} segY số đoạn theo chiều cao.
 * @returns {{geo: THREE.BufferGeometry, spots: number[]}} spots: chỉ số đỉnh có cây phủ dày, để rải bụi cây.
 */
function karstGeo(type, seed, segA, segY) {
  const g = new THREE.CylinderGeometry(1, 1, 1, segA, segY, false), p = g.attributes.position;
  g.translate(0, 0.5, 0);
  // hang vòm: [góc giữa, nửa bề rộng (rad), chiều cao vòm (tỉ lệ cao núi)]
  const caves = [[hash3(seed, 1.1, 2.3) * 6.28, 0.2 + 0.16 * hash3(seed, 3.1, 0.7), 0.07 + 0.06 * hash3(seed, 5.3, 1.9)]];
  if (hash3(seed, 7.7, 4.1) < 0.65) caves.push([caves[0][0] + 2 + 2 * hash3(seed, 2.2, 8.8), 0.12 + 0.1 * hash3(seed, 6.6, 3.3), 0.045 + 0.04 * hash3(seed, 9.9, 1.2)]);
  const ledges = [0.27, 0.45, 0.62].map((l, k) => l + 0.08 * (hash3(seed, k, 4.4) - 0.5));
  const cave = new Float32Array(p.count), rad = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ang = Math.atan2(z, x), cx = Math.cos(ang), cz = Math.sin(ang);
    const n = fbm3(cx * 1.6 + seed, y * 2.2, cz * 1.6) - 0.47;
    const ridge = 1 - Math.abs(2 * fbm3(cx * 9 + seed, y * 1.1, cz * 9) - 1);   // rãnh dọc: nhiễu gập → sống rãnh sắc
    const fine = fbm3(cx * 6 + seed, y * 10, cz * 6) - 0.47;
    let prof, top = 1;
    if (type === 1) prof = Math.pow(Math.max(0, 1 - Math.pow(y, 2.4)), 0.42) * 1.15;
    else {
      prof = 1 - 0.07 * y;                                                       // vách gần thẳng đứng
      if (type === 2) top = 0.74 + 0.26 * Math.pow(Math.abs(Math.cos(ang + seed)), 0.7);
      const d0 = 0.8 * top; prof *= y > d0 ? Math.sqrt(Math.max(0, 1 - Math.pow((y - d0) / (1.02 - d0), 2))) : 1;
    }
    // gờ đá: bán kính thụt vào đột ngột ngay trên mỗi mức gờ, chỉ ở những đoạn vòng nhiễu cho phép (gờ đứt quãng)
    const patch = fbm3(cx * 2.4 + seed * 1.3, 2.7, cz * 2.4);
    for (let k = 0; k < 3; k++) prof *= 1 - 0.055 * smooth(ledges[k] - 0.004, ledges[k] + 0.02, y) * smooth(0.42, 0.58, patch + 0.06 * k);
    const notch = 1 - 0.24 * Math.exp(-Math.pow((y - 0.035) / 0.03, 2));       // chân núi bị sóng khoét
    let cv = 0;
    for (const [a0, w, hc] of caves) {
      const u = wrapAng(ang - a0) / w;
      if (Math.abs(u) >= 1) continue;
      const archTop = hc * Math.sqrt(1 - u * u);
      cv = Math.max(cv, (1 - smooth(archTop - 0.014, archTop + 0.004, y)) * (1 - smooth(0.72, 1, Math.abs(u))));
    }
    const rr = Math.max(0, (1 + n * 0.85 + (ridge - 0.7) * 0.42 + fine * 0.14) * prof * notch * (1 - 0.55 * cv));
    const lean = type === 3 ? y * y * 0.45 : 0;
    p.setXYZ(i, x * rr + lean, (Math.min(y, top) - 0.02) * KARST_H * (1 + 0.1 * n), z * rr);
    cave[i] = cv; rad[i] = rr;
  }
  g.computeVertexNormals();
  // độ phủ cây: mặt hướng lên (gờ, đỉnh) + nhiễu mảng; không mọc trong vùng sóng đánh và trong hang
  const nrm = g.attributes.normal, veg = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) / KARST_H, z = p.getZ(i);
    veg[i] = THREE.MathUtils.clamp((nrm.getY(i) - 0.22) * 2.6 + (fbm3(x * 3 + seed, y * 6, z * 3) - 0.46) * 2.6 + smooth(0.78, 0.95, y) * 0.9, 0, 1) * smooth(0.08, 0.15, y) * (1 - cave[i]);
  }
  // tán cây gồ lên: đẩy đỉnh theo hướng tính từ vị trí (không theo pháp tuyến) để không nứt ở đường nối vòng
  for (let i = 0; i < p.count; i++) {
    if (veg[i] < 0.05) continue;
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), hz = Math.hypot(x, z), k = Math.min(1, hz * 3) / Math.max(hz, 1e-4);
    const d = veg[i] * (0.012 + 0.04 * fbm3(x * 17 + seed, y * 9, z * 17));
    const dx = x * k, dz = z * k, l = Math.hypot(dx, 0.75, dz);
    p.setXYZ(i, x + dx / l * d, y + 0.75 / l * d * KARST_H * 0.5, z + dz / l * d);
  }
  g.computeVertexNormals();
  const col = [], spots = [];
  const cRock = new THREE.Color(0xf2efe8), cDark = new THREE.Color(0x8d877c), cWet = new THREE.Color(0x3c3a33), cAlg = new THREE.Color(0x4f5a3a), cCave = new THREE.Color(0x14120f);
  const cG1 = new THREE.Color(0x5f8a3a), cG2 = new THREE.Color(0x2e4f22), cG3 = new THREE.Color(0x7a8f45);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) / KARST_H, z = p.getZ(i);
    const c = cRock.clone().lerp(cDark, fbm3(x * 8, y * 12 + seed, z * 8) * 0.9);
    if (y < 0.075) c.lerp(y < 0.03 ? cAlg : cWet, 1 - y / 0.075);                     // vệt ướt + rêu sát mặt nước
    c.lerp(cCave, cave[i] * 0.9);                                                      // lòng hang tối
    const leaf = cG1.clone().lerp(cG2, fbm3(x * 5 + seed, y * 7, z * 5)).lerp(cG3, Math.max(0, fbm3(x * 11, y * 13, z * 11 + seed) - 0.55) * 1.5);
    c.lerp(leaf, veg[i]);
    col.push(c.r, c.g, c.b);
    if (veg[i] > 0.55 && y > 0.12 && hash3(x * 17.3 + seed, y * 41.1, z * 23.7) < 0.16) spots.push(i);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return { geo: g, spots };
}
/**
 * Dạng núi mẫu gồm 3 mức chi tiết (gần / vừa / xa) + bụi cây, dùng chung cho nhiều núi.
 * @returns {{hi: THREE.BufferGeometry, mid: THREE.BufferGeometry, lo: THREE.BufferGeometry, trees: THREE.InstancedMesh}}
 */
function makeKarst(type, seed) {
  const hi = karstGeo(type, seed, isMobile ? 64 : 112, isMobile ? 40 : 72), mid = karstGeo(type, seed, isMobile ? 40 : 60, isMobile ? 24 : 36), lo = karstGeo(type, seed, isMobile ? 24 : 32, isMobile ? 14 : 18);
  const p = hi.geo.attributes.position, nrm = hi.geo.attributes.normal, spots = hi.spots;
  // bụi cây bám vách: khối tròn dẹt nằm nghiêng theo mặt đá, đậm nhạt khác nhau
  const nT = Math.min(spots.length, isMobile ? 70 : 240), trees = new THREE.InstancedMesh(TREE_GEO, TREE_MAT, Math.max(1, nT));
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), cc = new THREE.Color();
  for (let k = 0; k < nT; k++) {
    const i = spots[Math.floor(hash3(k * 1.7, seed, 3.3) * spots.length)];
    v.set(nrm.getX(i), nrm.getY(i), nrm.getZ(i)); q.setFromUnitVectors(up, v.lerp(up, 0.55).normalize());
    const sz = 0.03 + Math.pow(hash3(k, seed * 2.1, 9.1), 2) * 0.08;
    s.set(sz * (1 + hash3(k, 1, seed)), sz, sz * (1 + hash3(k, 2, seed)));
    M.compose(new THREE.Vector3(p.getX(i), p.getY(i) + sz * 0.3, p.getZ(i)), q, s);
    trees.setMatrixAt(k, M); trees.setColorAt(k, cc.setHex(0x3d6a2a).lerp(new THREE.Color(0x1d3a17), hash3(k, seed, 5.5)).lerp(new THREE.Color(0x6b8a3a), hash3(seed, k, 1.1) * 0.35).multiplyScalar(0.9 + hash3(k, 7, seed) * 0.3));
  }
  trees.count = nT;
  return { hi: hi.geo, mid: mid.geo, lo: lo.geo, trees };
}
const KARST = [[0, 1.3], [1, 4.1], [2, 7.7], [3, 9.9], [0, 13.2]].map(([ty, sd]) => makeKarst(ty, sd));
/**
 * Đặt một núi đá từ dạng mẫu: bán kính r, cao h (m). Dùng chung hình khối + ma trận cây với dạng mẫu.
 * Ba mức chi tiết (THREE.LOD): gần (< 380 m + 4·r) đủ hang, gờ, bụi cây; vừa (< 1300 m) bớt đa giác, vẫn có cây;
 * xa chỉ còn khối đá. Đo 03/12: để bản gần tới ~1 km thì khung hình tụt còn ~17/giây, chia 3 mức giữ được ~50+.
 */
function makeTower(seed, r, h) {
  const proto = KARST[Math.floor(hash3(seed, 2.2, 7.1) * KARST.length)];
  const grp = new THREE.Group(), lod = new THREE.LOD();
  const trees = () => {
    const tr = new THREE.InstancedMesh(TREE_GEO, TREE_MAT, proto.trees.count);
    tr.instanceMatrix = proto.trees.instanceMatrix; tr.instanceColor = proto.trees.instanceColor; tr.count = proto.trees.count;
    tr.computeBoundingSphere(); return tr;
  };
  const near = new THREE.Group(); near.add(new THREE.Mesh(proto.hi, ROCK_MAT), trees());
  const midG = new THREE.Group(); midG.add(new THREE.Mesh(proto.mid, ROCK_MAT), trees());
  lod.addLevel(near, 0); lod.addLevel(midG, 380 + 4 * r); lod.addLevel(new THREE.Mesh(proto.lo, ROCK_MAT), 1300);
  grp.add(lod);
  grp.scale.set(r, h / KARST_H, r);
  grp.userData.model = 'nui-da-' + (KARST.indexOf(proto) % 3 + 1);
  return grp;
}
rnd = mkRng(777); // hạt giống riêng cho bố cục đảo + tàu lạ: không phụ thuộc vào phần đồ hoạ phía trên
const islands = [], towers = []; // towers: vùng va chạm {grp, ox, oz, R}
const TILE = 4400;
for (let i = 0; i < 22; i++) {
  let x, z;
  do { x = (rnd() * 2 - 1) * TILE / 2; z = (rnd() * 2 - 1) * TILE / 2; } while (Math.hypot(x, z) < 420 || (x > -150 && x < 1500 && Math.abs(z) < 260));
  const grp = new THREE.Group(), n = 1 + Math.floor(rnd() * 4);
  for (let k = 0; k < n; k++) {
    const r = 30 + rnd() * 60, m = makeTower(i * 3.7 + k * 1.3, r, 70 + rnd() * 160);
    const ox = (rnd() - 0.5) * 200, oz = (rnd() - 0.5) * 150;
    m.position.set(ox, -1, oz); m.rotation.y = rnd() * 6.28; grp.add(m);
    towers.push({ grp, ox, oz, R: r * 1.25 });
  }
  grp.position.set(x, 0, z);
  scene.add(grp); islands.push(grp);
}
// ---------- Hòn Gà Chọi (kịch bản bản 3, mục 7): trước bên trái mũi tàu lúc vào game, có va chạm, hiện trên radar/hải đồ ----------
const GA_CHOI = (() => {
  const { grp, cols } = makeGaChoi({ ROCK_MAT, TREE_GEO, TREE_MAT, fbm3, hash3, smooth, isMobile });
  grp.position.set(600, 0, -230);
  // núi khác lỡ chồng lên chỗ đặt thì ẩn đi + bỏ vùng va chạm
  for (let i = towers.length - 1; i >= 0; i--) {
    const tw = towers[i];
    if (Math.hypot(tw.grp.position.x + tw.ox - 600, tw.grp.position.z + tw.oz + 230) < tw.R + 70) { const m = tw.grp.children.find(c => c.position.x === tw.ox && c.position.z === tw.oz); if (m) m.visible = false; towers.splice(i, 1); }
  }
  for (const c of cols) towers.push({ grp, ...c });
  scene.add(grp); islands.push(grp); return grp;
})();
// ---------- Bến cảng + trụ sở Chi cục (tru-so.js): tàu xuất phát ở cầu cảng, về đây thì sửa đầy thân tàu ----------
const truSo = makeTruSo({ scene, towers, renderer, isMobile, TREE_GEO, TREE_MAT, vr });
initDiaHinh(towers); // va chạm + tìm đường dùng chung (núi đá + khối đất trụ sở)

// ---------- Phao luồng (IALA vùng A: đỏ trụ bên trái, xanh nón bên phải khi đi vào luồng) ----------
const buoys = [];
function makeBuoy(red) {
  const g = new THREE.Group(), mat = new THREE.MeshPhysicalMaterial({ color: red ? 0xc62828 : 0x2e7d32, roughness: 0.45, roughnessMap: grimeTex, clearcoat: 0.5 });
  const body = cyl(0.6, 0.72, 1.6, mat, 24); body.position.y = 0.3; g.add(shadowy(body));
  const band = cyl(0.62, 0.62, 0.14, MAT.white, 24); band.position.y = 0.85; g.add(band);
  const top = red ? cyl(0.38, 0.38, 0.6, mat, 20) : new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.7, 20), mat);
  top.position.y = 1.45; g.add(shadowy(top));
  const lm = new THREE.MeshBasicMaterial({ color: red ? 0xff3030 : 0x30ff60 });
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), lm); lamp.position.y = 1.9; g.add(lamp);
  g.userData = { lm, base: new THREE.Color(red ? 0xff3030 : 0x30ff60), ph: rnd() * 6 };
  return g;
}
for (let k = 0; k < 8; k++) for (const red of [true, false]) {
  const b = makeBuoy(red); b.position.set(160 + k * 140, 0, (red ? -1 : 1) * (32 + (k % 3) * 6) + Math.sin(k) * 25);
  scene.add(b); buoys.push(b);
}

// ---------- Sao đêm ----------
const stars = (() => {
  const n = 1400, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1, th = rnd() * 6.283, y = Math.abs(u) * 0.95 + 0.05, r = Math.sqrt(1 - y * y);
    a.set([Math.cos(th) * r * 3800, y * 3800, Math.sin(th) * r * 3800], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  scene.add(m); return m;
})();

// ================== TRÒ CHƠI: TUẦN TRA, KIỂM TRA, BẮT GIỮ TÀU BUÔN LẬU ==================
/**
 * Lớp trò chơi đặt lên cảnh lái tàu: 7 tàu lạ rải trong vịnh, trong đó 3 tàu chở hàng lậu.
 * Học cách làm của game Tidewright (một tệp HTML, mọi thứ sinh bằng mã): một nhiệm vụ rõ ràng,
 * giông bão đêm chuyển sang bình minh khi hoàn thành, nhạc nền tổng hợp đổi giọng theo tình huống,
 * hải đồ + radar, tự hạ độ phân giải khi máy yếu. Cốt truyện, luật chơi là của riêng ta.
 *
 * Luật chơi:
 *  - Tàu đứng/trôi: áp sát dưới 40 m, giảm tốc dưới 7 hải lý/giờ, GIỮ nút (Space) để kiểm tra.
 *  - Tàu lậu thấy tàu Hải quan trong 170 m sẽ bỏ chạy: đuổi tới dưới 75 m, GIỮ nút để phát lệnh dừng
 *    (loa + còi hú + đèn xanh đỏ), tàu dừng máy rồi mới áp sát kiểm tra.
 *  - Có một tàu lậu giả vờ hợp tác, đang kiểm tra thì nổ máy bỏ chạy.
 *  - Bắt đủ 3 tàu lậu → tan giông, trời sáng, chấm điểm theo thời gian.
 */
const GOAL = 3, NV = 7;
const game = {
  mode: 'truyen', started: false, over: false, t0: 0, tEnd: 0, score: 0, caught: 0, checked: 0, uytin: 100,
  act: false, focus: null, storm: 1, stormTo: 1, bolt: true, flash: 0, flash2: 0, nextBolt: 6, siren: false, mood: 'tuan',
  perf: { acc: 0, n: 0, pr: renderer.getPixelRatio() },
};
const toastsEl = $('toasts'), actEl = $('act'), actLbl = actEl.querySelector('span'), objEl = $('obj');

/**
 * Hiện một dòng thông báo phía trên màn hình, tự mờ sau 1,8–3,8 giây tuỳ độ dài.
 * Tối đa 2 dòng cùng lúc (yêu cầu chủ game 03/12/2026: toast nhỏ, đặt cao, tắt nhanh).
 * @param {string} msg nội dung @param {''|'good'|'bad'|'info'} kind màu viền
 */
function toast(msg, kind = '') {
  const d = document.createElement('div'); d.className = 'toast ' + kind; d.textContent = msg;
  toastsEl.appendChild(d);
  while (toastsEl.children.length > 2) toastsEl.firstChild.remove();
  setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 600); }, Math.min(3800, 1800 + msg.length * 20));
}

/** Phát một hạt bọt theo toạ độ thế giới (dùng cho vệt nước của tàu lạ). */
function emitW(x, y, z, vx, vy, vz, life, size) {
  const i = pHead; pHead = (pHead + 1) % NP;
  pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z;
  pVel[i * 3] = vx; pVel[i * 3 + 1] = vy; pVel[i * 3 + 2] = vz;
  pLife[i] = 0; pMax[i] = life; pS0[i] = size;
}

// ---------- Tàu lạ: thuyền gỗ đánh cá Hạ Long, tàu hàng nhỏ ven biển, xuồng cao tốc (dựng bằng mã, vân vẽ bằng canvas) ----------
const VM = {
  cabin: new THREE.MeshStandardMaterial({ color: 0xe9e4d6, roughness: 0.75, roughnessMap: grimeTex }),
  white: new THREE.MeshStandardMaterial({ color: 0xf0f0ea, roughness: 0.55, roughnessMap: grimeTex }),
  win: new THREE.MeshStandardMaterial({ color: 0x1b1712, emissive: 0xffc070, emissiveIntensity: 1.4, roughness: 0.2 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x0b1620, roughness: 0.05, transmission: 0, clearcoat: 1, envMapIntensity: 1.5 }),
  tarp: [0x1d4f8c, 0x2f4a2a, 0x7a5a2a].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 })),
  net: new THREE.MeshStandardMaterial({ color: 0x2f5a3a, roughness: 1 }),
  pole: new THREE.MeshStandardMaterial({ color: 0x5d4630, roughness: 0.8 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x8a939b, roughness: 0.45, metalness: 0.7 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1c1f23, roughness: 0.55, metalness: 0.2 }),
  hatch: new THREE.MeshStandardMaterial({ color: 0x2f5d4a, roughness: 0.7, roughnessMap: grimeTex }),
  box: [0xb5452c, 0x2a6fa8, 0xc9a03a].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, roughnessMap: grimeTex })),
};
const lampCache = {};
/** Vật liệu bóng đèn tự phát sáng (giá trị màu > 1 để hậu kỳ bloom toả quầng). */
const lampM = c => (lampCache[c] ||= new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(4) }));
const lampGeo = new THREE.SphereGeometry(1, 8, 6);

/**
 * Vẽ vỏ tàu lạ lên canvas (u = dọc thân từ đuôi tới mũi, v = từ đáy lên mép mạn).
 * @param {'go'|'hang'|'toc'} kind kiểu tàu. @param {string} name số hiệu sơn ở mũi ('' = không số).
 * @returns {THREE.CanvasTexture}
 */
function vesselSkin(kind, name) {
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const wl = H * 0.62; // đường nước (tỉ lệ theo chiều cao mặt cắt)
  if (kind === 'go') {
    // ván gỗ ghép ngang, vân gỗ, mép mạn sơn xanh lam như thuyền vịnh Hạ Long
    const tones = ['#6e4526', '#5e3a20', '#7a4e2c', '#53331c'];
    for (let y = 0; y < H; y += 22) { g.fillStyle = tones[(y / 22 | 0) % 4]; g.fillRect(0, y, W, 22); g.fillStyle = 'rgba(20,10,4,.55)'; g.fillRect(0, y, W, 2); }
    for (let i = 0; i < 900; i++) { const y = vr() * H; g.strokeStyle = `rgba(${vr() < 0.5 ? '30,16,6' : '150,100,60'},${(0.08 + vr() * 0.15).toFixed(2)})`; g.lineWidth = 1 + vr() * 1.5; g.beginPath(); g.moveTo(vr() * W, y); g.bezierCurveTo(vr() * W, y + (vr() - 0.5) * 6, vr() * W, y + (vr() - 0.5) * 6, vr() * W, y); g.stroke(); }
    for (let x = 30; x < W; x += 70 + vr() * 40) { g.fillStyle = 'rgba(15,8,3,.35)'; g.fillRect(x, 0, 2, H); }
    g.fillStyle = '#1f5f9a'; g.fillRect(0, 0, W, 16); g.fillStyle = '#e8e2d0'; g.fillRect(0, 16, W, 5);
    g.fillStyle = 'rgba(25,30,20,.55)'; g.fillRect(0, wl + 10, W, H);
  } else if (kind === 'hang') {
    // tôn thép: mạn xanh đen, đáy đỏ, vạch mớn nước, gỉ chảy
    g.fillStyle = '#20303f'; g.fillRect(0, 0, W, H); g.fillStyle = '#8a2a22'; g.fillRect(0, wl, W, H);
    g.fillStyle = '#e7e7e2'; g.fillRect(0, wl - 5, W, 4); g.fillStyle = '#d8d4c8'; g.fillRect(0, 0, W, 10);
    for (let x = 0; x < W; x += 64) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 10, 2, wl - 15); }
    for (let i = 0; i < 90; i++) { const x = vr() * W, l = 20 + vr() * 90, gr = g.createLinearGradient(0, 10, 0, 10 + l); gr.addColorStop(0, `rgba(150,80,40,${(0.2 + vr() * 0.3).toFixed(2)})`); gr.addColorStop(1, 'rgba(150,80,40,0)'); g.fillStyle = gr; g.fillRect(x, 10, 1 + vr() * 3, l); }
  } else {
    // xuồng composite xám than, dải cam mỏng, đáy đen
    g.fillStyle = '#3a4048'; g.fillRect(0, 0, W, H); g.fillStyle = '#121417'; g.fillRect(0, wl - 10, W, H);
    g.fillStyle = '#d0661c'; g.fillRect(0, 26, W, 7); g.fillStyle = '#c9ccd0'; g.fillRect(0, 0, W, 8);
  }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${vr() < 0.5 ? '255,255,255' : '0,0,0'},${(0.015 + vr() * 0.03).toFixed(3)})`; g.fillRect(vr() * W, vr() * H, 3 + vr() * 25, 2 + vr() * 8); }
  if (name) {
    g.save(); g.font = `800 ${kind === 'toc' ? 30 : 34}px "Be Vietnam Pro", Arial, sans-serif`; g.textBaseline = 'middle';
    g.fillStyle = kind === 'go' ? '#f3ecd8' : '#f2f2f2'; g.fillText(name, W * 0.66, H * (kind === 'go' ? 0.28 : 0.3)); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** Vân mui thuyền: phên tre đan / bạt cũ, lặp. */
const muiTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#9c7a4a'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { g.fillStyle = ((x + y) / 8) % 2 ? 'rgba(60,40,15,.35)' : 'rgba(255,230,180,.12)'; g.fillRect(x, y, 8, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 3); return t;
})();

/**
 * Vỏ tàu: đùn mặt cắt dọc (mạn cong lên mũi, ky nâng ở mũi) theo bề ngang rồi bóp nhọn mũi, thu đáy chữ V.
 * Gán toạ độ vân (u dọc thân, v theo chiều cao) để dán lớp sơn/vân gỗ.
 * @param {number} L dài (m) @param {number} B rộng (m) @param {THREE.Material} mat @param {number} [rise] độ cong mạn lên mũi.
 * @returns {THREE.Mesh}
 */
function vesselHull(L, B, mat, rise = 0.75) {
  const sx0 = -L / 2, bx = L / 2, n = 28;
  const sheer = x => 1.3 + rise * Math.pow(Math.max(0, (x - sx0) / L), 2.2);
  const keel = x => { const u = (x - (bx - 0.38 * L)) / (0.38 * L); return u > 0 ? -0.75 + 1.9 * Math.pow(u, 1.7) : -0.75 + 0.3 * Math.max(0, 1 - (x - sx0) / 2); };
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = sx0 + (L * i) / n; pts.push(new THREE.Vector2(x, sheer(x))); }
  for (let i = n; i >= 0; i--) { const x = sx0 + (L * i) / n; pts.push(new THREE.Vector2(x, keel(x))); }
  let g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: B, bevelEnabled: false, steps: 1 });
  g.translate(0, 0, -B / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), u = (x - (bx - 0.42 * L)) / (0.42 * L);
    const wb = u > 0 ? Math.sqrt(Math.max(0.0025, 1 - u * u)) : 1;
    const ws = 0.86 + 0.14 * smooth(sx0, sx0 + 2.5, x);
    const hy = Math.min(1, Math.max(0, (y - keel(x)) / (sheer(x) - keel(x))));
    p.setZ(i, p.getZ(i) * wb * ws * (0.3 + 0.7 * Math.sqrt(hy)));
  }
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = toCreasedNormals(g, 0.7);
  const q = g.attributes.position, uv = new Float32Array(q.count * 2), yTop = 1.3 + rise;
  for (let i = 0; i < q.count; i++) { uv[i * 2] = (q.getX(i) - sx0) / L; uv[i * 2 + 1] = (q.getY(i) + 0.75) / (yTop + 0.75); }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return new THREE.Mesh(g, mat);
}

/**
 * Dựng một tàu lạ hoàn chỉnh theo kiểu. Tàu chở lậu luôn có hàng phủ bạt trên boong (manh mối quan sát như bản cũ);
 * tàu thường mang lưới, dây đèn câu hoặc nắp hầm hàng đóng.
 * @param {boolean} lau có chở hàng lậu. @param {'go'|'hang'|'toc'} kind kiểu tàu. @param {string} name số hiệu sơn ở mũi.
 * @returns {{g: THREE.Group, L: number}} L = chiều dài (m), dùng cho va chạm và vị trí bọt sóng.
 */
function makeVessel(lau, kind, name) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const put = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
  const lamp = (c, r, x, y, z) => { const m = put(new THREE.Mesh(lampGeo, lampM(c)), x, y, z); m.scale.setScalar(r); m.userData.lamp = true; return m; };
  const skin = mat => new THREE.MeshStandardMaterial({ roughness: kind === 'toc' ? 0.35 : 0.8, metalness: kind === 'hang' ? 0.25 : 0, ...mat });
  const tarps = (x0, n, B, y0) => { for (let k = 0; k < n; k++) { const w = 1.5 + vr(), h = 0.7 + vr() * 0.6; shadowy(put(box(w, h, B, VM.tarp[Math.floor(vr() * 3)]), x0 + k * 2.0, y0 + h / 2, (vr() - 0.5) * 0.3)).rotation.y = (vr() - 0.5) * 0.12; } };
  let L;
  if (kind === 'toc') {
    L = 11 + vr() * 1.5; const B = 3.3;
    const tex = vesselSkin('toc', name);
    const hull = shadowy(vesselHull(L, B, skin({ map: tex }), 0.45)); hull.scale.y = 0.62; g.add(hull);
    put(box(L * 0.9, 0.06, B * 0.8, VM.dark), 0, 0.82, 0);
    const cx = -L * 0.08;
    shadowy(put(box(1.3, 0.9, 1.6, VM.white), cx, 1.25, 0));
    const ws = put(box(0.06, 0.6, 1.7, VM.glass), cx + 0.75, 1.85, 0); ws.rotation.z = -0.6;
    put(box(1.8, 0.08, 2.0, VM.dark), cx - 0.3, 2.5, 0);
    for (const z of [-0.9, 0.9]) put(cyl(0.03, 0.03, 0.9, VM.steel, 6), cx - 1.1, 2.05, z);
    for (const z of (lau ? [-0.75, 0, 0.75] : [-0.5, 0.5])) { // máy đuôi tôm (outboard)
      shadowy(put(box(0.55, 0.9, 0.42, VM.dark), -L / 2 - 0.1, 1.05, z));
      put(box(0.2, 0.9, 0.12, VM.dark), -L / 2 - 0.15, 0.3, z);
    }
    if (lau) tarps(cx + 1.6, 2, B * 0.6, 0.85);
    lamp(0xff2a2a, 0.08, cx + 0.4, 1.75, -0.85); lamp(0x2aff6a, 0.08, cx + 0.4, 1.75, 0.85); lamp(0xffffff, 0.08, cx - 1.1, 2.6, 0);
  } else if (kind === 'hang') {
    L = 15 + vr() * 2.5; const B = 4.6;
    shadowy(put(vesselHull(L, B, skin({ map: vesselSkin('hang', name) }), 0.6), 0, 0, 0));
    put(box(L * 0.92, 0.06, B * 0.86, VM.hatch), 0, 1.38, 0);
    const ax = -L / 2 + 2.0; // thượng tầng ở đuôi
    shadowy(put(box(3.0, 1.6, B * 0.8, VM.white), ax, 2.2, 0));
    shadowy(put(box(2.3, 1.1, B * 0.66, VM.white), ax + 0.2, 3.55, 0));
    put(box(0.05, 0.45, B * 0.6, VM.win), ax + 1.37, 3.65, 0);
    for (const s of [-1, 1]) { put(box(1.8, 0.4, 0.05, VM.win), ax + 0.2, 3.65, s * (B * 0.33 + 0.03)); put(box(2.2, 0.35, 0.05, VM.win), ax, 2.4, s * (B * 0.4 + 0.03)); }
    put(box(2.6, 0.1, B * 0.74, VM.dark), ax + 0.2, 4.15, 0);
    shadowy(put(cyl(0.32, 0.38, 1.4, VM.box[0], 12), ax - 0.9, 4.6, 0));
    put(cyl(0.33, 0.33, 0.25, VM.dark, 12), ax - 0.9, 5.25, 0);
    const hx = 1.2; // hầm hàng giữa thân
    shadowy(put(box(L * 0.42, 0.75, B * 0.7, VM.hatch), hx, 1.75, 0));
    if (lau) tarps(hx - 2.5, 3, B * 0.62, 2.1);
    else for (let k = 0; k < 2; k++) shadowy(put(box(2.6, 1.1, 1.3, VM.box[Math.floor(vr() * 3)]), hx - 1.6 + k * 3.0, 2.68, (vr() - 0.5) * 1.2));
    const mx = L / 2 - 3.6; // cột cẩu mũi
    shadowy(put(cyl(0.12, 0.16, 5.2, VM.box[2], 10), mx, 3.9, 0));
    const boom = put(cyl(0.07, 0.09, 5, VM.box[2], 8), mx - 2.1, 3.4, 0); boom.rotation.z = -1.2;
    lamp(0xffffff, 0.13, mx, 6.6, 0); lamp(0xff2a2a, 0.1, ax + 1.2, 4.25, -B * 0.37); lamp(0x2aff6a, 0.1, ax + 1.2, 4.25, B * 0.37); lamp(0xffffff, 0.09, -L / 2 + 0.2, 2.0, 0);
  } else {
    L = 13 + vr() * 3.5; const B = 4 + vr() * 0.8;
    shadowy(put(vesselHull(L, B, skin({ map: vesselSkin('go', name), bumpMap: null })), 0, 0, 0));
    put(box(L * 0.9, 0.06, B * 0.82, VM.pole), 0, 1.35, 0);
    const cx = -L / 2 + 2.3, cw = B * 0.7;
    // buồng lái gỗ sơn trắng ngà
    shadowy(put(box(2.6, 1.8, cw, VM.cabin), cx, 2.2, 0));
    put(box(3.0, 0.12, cw + 0.35, VM.pole), cx, 3.15, 0);
    put(box(0.05, 0.55, cw * 0.8, VM.win), cx + 1.32, 2.6, 0);
    for (const s of [-1, 1]) put(box(1.5, 0.45, 0.05, VM.win), cx, 2.6, s * (cw / 2 + 0.03));
    // mui vòm cong che boong giữa (đặc trưng thuyền vịnh)
    const ml = L * 0.36, mui = new THREE.Mesh(new THREE.CylinderGeometry(B * 0.42, B * 0.42, ml, 20, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ map: muiTex, roughness: 0.95, side: THREE.DoubleSide }));
    mui.rotation.z = Math.PI / 2; mui.scale.set(0.7, 1, 0.78); shadowy(put(mui, cx + 1.3 + ml / 2, 1.55, 0));
    const mx = L * 0.14; shadowy(put(cyl(0.07, 0.1, 6.5, VM.pole, 8), mx, 4.4, 0));
    lamp(0xffffff, 0.14, mx, 7.7, 0); lamp(0xff2a2a, 0.11, cx + 1, 3.3, -cw / 2); lamp(0x2aff6a, 0.11, cx + 1, 3.3, cw / 2); lamp(0xffffff, 0.09, -L / 2 + 0.2, 1.9, 0);
    if (lau) tarps(L * 0.2, 2, B * 0.55, 1.35);
    else {
      const net = put(new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), VM.net), L * 0.3, 1.45, 0); net.scale.set(1.4, 0.45, 1.0);
      if (vr() < 0.8) for (const [ex, ey] of [[L / 2 - 0.6, 2.4], [cx - 1.4, 3.4]])
        for (let k = 1; k <= 5; k++) { const u = k / 6; lamp(0xfff0c8, 0.13, mx + (ex - mx) * u, 7.5 + (ey - 7.5) * u - Math.sin(u * Math.PI) * 0.5, 0); }
    }
  }
  g.userData.kind = kind;
  return { g, L };
}

const CARGO = ['18.000 bao thuốc lá ngoại không hoá đơn', '25.000 lít dầu DO không rõ nguồn gốc', '3,2 tấn nội tạng động vật đông lạnh không kiểm dịch', '1.200 kg pháo nổ'];
const SPEC = [false, true, false, false, true, false, true]; // vị trí có tàu lậu; tàu cuối là tàu "giả vờ hợp tác"
const vessels = [];
const VKIND = ['go', 'hang', 'go', 'toc', 'go', 'hang', 'toc']; // trộn kiểu tàu: tàu lậu và tàu thường đều có đủ kiểu, không lộ bằng hình dáng
for (let i = 0; i < NV; i++) {
  const lau = SPEC[i]; let x = 0, z = 0, tries = 0, ok;
  do {
    const a = (i / NV) * Math.PI * 2 + rnd() * 0.6, r = 380 + rnd() * 1100;
    x = Math.cos(a) * r; z = Math.sin(a) * r;
    ok = !solid(x, z, 70); // không sinh tàu trên núi, trên bờ, trong sân cảng
  } while (!ok && ++tries < 60);
  const so = `QN-${90000 + Math.floor(rnd() * 9999)}-TS`, an = lau && rnd() < 0.5;
  const { g, L } = makeVessel(lau, VKIND[i], an ? '' : so); scene.add(g);
  const el = document.createElement('div'); el.className = 'mk'; $('marks').appendChild(el);
  vessels.push({
    g, L, lau, el, pos: new THREE.Vector3(x, 0, z), head: rnd() * 6.28, v: 1, vmax: 11.5 + rnd() * 1.5, d: 1e9,
    state: 'troi', res: '', prog: 0, wander: rnd() * 100, known: false, warned: false, lost: false,
    sneaky: lau && i === NV - 1, name: an ? 'không số hiệu' : so, kind: VKIND[i],
    cargo: lau ? CARGO.splice(Math.floor(rnd() * CARGO.length), 1)[0] : '', txt: '',
  });
}

// ---------- Đèn quay xanh đỏ + còi hú trên nóc buồng lái tàu Hải quan ----------
const sirenBar = new THREE.Group(); sirenBar.position.set(0.5, 4.92, 0); boat.add(sirenBar);
sirenBar.add(box(0.28, 0.1, 1.0, MAT.black));
const sirB = new THREE.Mesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0x2050ff })), sirR = new THREE.Mesh(lampGeo, new THREE.MeshBasicMaterial({ color: 0xff2020 }));
sirB.scale.setScalar(0.11); sirR.scale.setScalar(0.11); sirB.position.set(0, 0.1, -0.33); sirR.position.set(0, 0.1, 0.33); sirenBar.add(sirB, sirR);
const sirenLight = new THREE.PointLight(0x3060ff, 0, 45, 1.6); sirenLight.position.set(0.5, 5.6, 0); boat.add(sirenLight);
const glowB = glowSprite(0x3a6bff), glowR = glowSprite(0xff3a2a); glowB.position.copy(sirB.position); glowR.position.copy(sirR.position); sirenBar.add(glowB, glowR);

// ---------- Màn sương quanh máy quay ----------
// Bầu trời và vòm mây không nhận sương của cảnh; màn này dày ở chân trời, mỏng dần lên đỉnh để đảo mờ đi khớp với nền trời.
const veilMat = new THREE.ShaderMaterial({
  uniforms: { uC: { value: new THREE.Color() }, uA: { value: 0 } }, side: THREE.BackSide, transparent: true, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
  fragmentShader: `uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`,
});
const veil = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), veilMat);
veil.renderOrder = 1; scene.add(veil);

// ---------- Mưa xiên quanh máy quay ----------
const RAIN_N = isMobile ? 1800 : 3600, RB = 70;
const rainSeed = new Float32Array(RAIN_N * 3), rainPos = new Float32Array(RAIN_N * 6);
for (let i = 0; i < RAIN_N; i++) rainSeed.set([(rnd() * 2 - 1) * RB, rnd() * 55 - 15, (rnd() * 2 - 1) * RB], i * 3);
const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3).setUsage(THREE.DynamicDrawUsage));
const rainMat = new THREE.LineBasicMaterial({ color: 0xa9bccf, transparent: true, opacity: 0, depthWrite: false, fog: false });
const rain = new THREE.LineSegments(rainGeo, rainMat); rain.frustumCulled = false; scene.add(rain);
function updateRain(dt) {
  rain.visible = game.storm > 0.03; rainMat.opacity = 0.3 * game.storm;
  if (!rain.visible) return;
  rain.position.copy(camera.position);
  const wx = -6, wz = 3, vy = 24, wrap = v => (v > RB ? v - 2 * RB : v < -RB ? v + 2 * RB : v);
  for (let i = 0; i < RAIN_N; i++) {
    const j = i * 3; let y = rainSeed[j + 1] - vy * dt;
    let x = wrap(rainSeed[j] + wx * dt), z = wrap(rainSeed[j + 2] + wz * dt);
    if (y < -15) { y += 55; x = (Math.random() * 2 - 1) * RB; z = (Math.random() * 2 - 1) * RB; }
    rainSeed[j] = x; rainSeed[j + 1] = y; rainSeed[j + 2] = z;
    rainPos.set([x, y, z, x + wx * 0.05, y - 1.2, z + wz * 0.05], i * 6);
  }
  rainGeo.attributes.position.needsUpdate = true;
}

// ---------- Âm thanh: nhạc nền tổng hợp, mưa gió sấm, còi hú ----------
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
// Tuần tra: Rê Dorian (Dm7 – Cadd9 – G/B – Dm/A); Đuổi bắt: Dm – Bb – C – A; Bình minh: Rê trưởng (D – A – Bm – G)
const PROG = {
  tuan: [[50, 53, 57, 60], [48, 52, 55, 62], [47, 50, 55, 59], [45, 50, 53, 57]],
  duoi: [[50, 53, 57, 62], [46, 50, 53, 58], [48, 52, 55, 60], [45, 49, 52, 57]],
  sang: [[50, 54, 57, 62], [45, 49, 52, 57], [47, 50, 54, 59], [43, 47, 50, 55]],
};
const BPM = { tuan: 72, duoi: 120, sang: 80 };
/** Dựng bus nhạc, kênh thời tiết, còi hú; gọi một lần sau khi có AudioContext. */
function initMusic(ctx) {
  const out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination);
  const ir = ctx.createBuffer(2, ctx.sampleRate * 2.6, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
  const rev = ctx.createConvolver(); rev.buffer = ir; const wet = ctx.createGain(); wet.gain.value = 0.4; rev.connect(wet).connect(out);
  const bus = ctx.createGain(); bus.connect(out); bus.connect(rev);
  const wout = ctx.createGain(); wout.gain.value = 0; wout.connect(ctx.destination);
  const noise = (type, f, q) => { const s = ctx.createBufferSource(); s.buffer = audio.buf; s.loop = true; s.playbackRate.value = 0.7 + Math.random() * 0.6; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gg = ctx.createGain(); gg.gain.value = 0; s.connect(fl).connect(gg).connect(wout); s.start(); return gg; };
  const rainG = noise('highpass', 1600, 0.4), windG = noise('bandpass', 380, 0.8);
  const so = ctx.createOscillator(); so.type = 'square'; const sf = ctx.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 1800;
  const sirG = ctx.createGain(); sirG.gain.value = 0; so.connect(sf).connect(sirG).connect(ctx.destination); so.start();
  audio.mus = { out, bus, next: ctx.currentTime + 0.2, step: 0 };
  audio.wx = { wout, rainG, windG, so, sirG };
  setInterval(scheduleMusic, 60);
}
/** Lên lịch các nốt trong 0,25 s tới (đặt trước để không vấp nhịp khi khung hình chậm). */
function scheduleMusic() {
  const m = audio && audio.mus; if (!m) return;
  const ctx = audio.ctx;
  if (m.next < ctx.currentTime) m.next = ctx.currentTime + 0.05;
  while (m.next < ctx.currentTime + 0.25) { playStep(m.step, m.next); m.next += 30 / BPM[game.mood]; m.step++; }
}
function env(when, peak, a, dur) { const g = audio.ctx.createGain(); g.gain.setValueAtTime(0.0001, when); g.gain.linearRampToValueAtTime(peak, when + a); g.gain.exponentialRampToValueAtTime(0.0001, when + dur); g.connect(audio.mus.bus); return g; }
function tone(type, f, when, dur, g, detune = 0) { const o = audio.ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune; o.connect(g); o.start(when); o.stop(when + dur + 0.1); return o; }
function pad(n, when, len, bright) {
  const ctx = audio.ctx, f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = bright; f.connect(env(when, 0.026, 0.9, len + 1.2));
  for (const dt of [-7, 7]) tone('sawtooth', mtof(n), when, len + 1.2, f, dt);
}
function pluck(n, when, vol) { const g = env(when, vol, 0.005, 1.1); tone('triangle', mtof(n), when, 1.1, g); tone('sine', mtof(n) * 2, when, 0.6, env(when, vol * 0.35, 0.005, 0.6)); }
function hit(type, f, q, when, vol, dur) { const ctx = audio.ctx, s = ctx.createBufferSource(); s.buffer = audio.buf; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; s.connect(fl).connect(env(when, vol, 0.002, dur)); s.start(when, Math.random()); s.stop(when + dur + 0.05); }
function kick(when) { const ctx = audio.ctx, o = ctx.createOscillator(); o.frequency.setValueAtTime(120, when); o.frequency.exponentialRampToValueAtTime(42, when + 0.14); o.connect(env(when, 0.45, 0.003, 0.3)); o.start(when); o.stop(when + 0.35); }
function playStep(step, when) {
  const mood = game.mood, e = step % 8, ch = PROG[mood][Math.floor(step / 8) % 4], len = 8 * 30 / BPM[mood];
  if (e === 0) ch.forEach(n => pad(n, when, len, mood === 'duoi' ? 1100 : mood === 'sang' ? 1600 : 750));
  if (mood === 'duoi') {
    tone('triangle', mtof(ch[0] - 12), when, 0.2, env(when, 0.14, 0.005, 0.22));
    if (e === 0 || e === 3 || e === 4) kick(when);
    if (e === 2 || e === 6) hit('bandpass', 1900, 0.8, when, 0.16, 0.16);
    hit('highpass', 7500, 0.5, when, e % 2 ? 0.035 : 0.06, 0.05);
    pluck(ch[(step * 3) % 4] + 12, when, 0.04);
  } else if (mood === 'tuan') {
    if (e === 0) tone('triangle', mtof(ch[0] - 12), when, len, env(when, 0.1, 0.05, len));
    if (e % 2 === 0 && Math.random() < 0.7) pluck(ch[(step / 2 | 0) % 4] + (Math.random() < 0.3 ? 24 : 12), when, 0.035);
  } else {
    if (e === 0) tone('triangle', mtof(ch[0] - 12), when, len, env(when, 0.09, 0.1, len));
    pluck(ch[e % 4] + (e < 4 ? 12 : 24), when, 0.03);
  }
}
/** Tiếng sấm: tiếng rền trầm sau tia chớp `delay` giây (gần thì có thêm tiếng nổ giòn). */
function thunder(delay) {
  if (!audio || !audio.wx) return;
  const ctx = audio.ctx, w = ctx.currentTime + delay;
  for (const [type, f, vol, dur] of [['lowpass', 150, 0.9, 4], ['bandpass', 900, delay < 1 ? 0.35 : 0.08, 0.5]]) {
    const s = ctx.createBufferSource(); s.buffer = audio.buf; s.playbackRate.value = 0.5; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, w); g.gain.linearRampToValueAtTime(vol, w + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, w + dur);
    s.connect(fl).connect(g).connect(audio.wx.wout); s.start(w); s.stop(w + dur + 0.1);
  }
}

// ---------- Hành vi tàu lạ ----------
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
/** Cập nhật vị trí, lái, trạng thái từng tàu lạ; tàu lậu bỏ chạy khi tàu Hải quan tới gần. */
function updateVessels(dt) {
  let chase = false;
  for (const s of vessels) {
    const dx = s.pos.x - ship.pos.x, dz = s.pos.z - ship.pos.z, d = Math.hypot(dx, dz); s.d = d;
    if (d < 260) s.known = true;
    if (s.state === 'troi' && s.lau && !s.sneaky && game.started && !game.over && d < (s.lost ? 260 : 170)) {
      s.state = 'chay'; s.warned = false;
      toast(`Tàu ${s.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`, 'bad'); focusCam(s, 2, 8);
    }
    let want = s.head, vT = 1.2, rate = 0.12;
    if (s.state === 'troi' || (s.state === 'xong' && s.res === 'ok')) want = s.head + Math.sin(t * 0.07 + s.wander) * 0.6;
    else if (s.state === 'chay') {
      chase = true; rate = 0.5;
      want = Math.atan2(-dz, dx) + Math.sin(t * 0.45 + s.wander) * 0.55;
      vT = d > 700 ? 6 : s.vmax;
      if (d > 1300) { s.state = 'troi'; s.lost = true; toast(`Tàu ${s.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`, 'info'); }
    } else vT = 0;
    // né đảo: cộng véc-tơ đẩy ra khỏi mỗi đảo gần
    let ux = Math.cos(want), uz = -Math.sin(want);
    for (const tw of towers) {
      const ex = s.pos.x - tw.grp.position.x - tw.ox, ez = s.pos.z - tw.grp.position.z - tw.oz, e = Math.hypot(ex, ez), m = tw.R + 90 - e;
      if (m > 0) { ux += (ex / e) * m / 35; uz += (ez / e) * m / 35; }
      if (e < tw.R + 8) { s.pos.x += (ex / e) * (tw.R + 8 - e); s.pos.z += (ez / e) * (tw.R + 8 - e); }
    }
    { const rl = repelLand(s.pos.x, s.pos.z, 120, 35); ux += rl[0]; uz += rl[1]; }
    if (s.hornT > 0) { s.hornT -= dt; vT = 0; } // nghe còi hiệu lệnh: dừng máy chờ kiểm tra
    if (vT > 0) { want = Math.atan2(-uz, ux); const dh = wrapA(want - s.head); s.head += Math.max(-rate * dt, Math.min(rate * dt, dh)); }
    s.v += (vT - s.v) * (1 - Math.exp(-dt * (vT > s.v ? 0.6 : s.state === 'dung' ? 0.9 : 0.35)));
    const fx = Math.cos(s.head), fz = -Math.sin(s.head);
    s.pos.x += fx * s.v * dt; s.pos.z += fz * s.v * dt;
    pushHull(s.pos, s.head, s.L, 3.5); // mũi, lái không cắm vào núi / bờ kè
    // va chạm với tàu Hải quan
    if (d < 13 && d > 0.01) {
      const nx = dx / d, nz = dz / d, o = 13 - d;
      s.pos.x += nx * o * 0.6; s.pos.z += nz * o * 0.6; ship.pos.x -= nx * o * 0.4; ship.pos.z -= nz * o * 0.4;
      if (Math.abs(ship.v) > 2) cam.shake = Math.min(1, Math.abs(ship.v) / 12); ship.v *= 0.9;
    }
    // nổi theo sóng
    const x = s.pos.x, z = s.pos.z, a = S.amp, hl = s.L * 0.35;
    const hB = waveH(x + fx * hl, z + fz * hl, t, a), hS = waveH(x - fx * hl, z - fz * hl, t, a);
    const hR = waveH(x - fz * 2, z + fx * 2, t, a), hL = waveH(x + fz * 2, z - fx * 2, t, a);
    s.g.position.set(x, (hB + hS + hR + hL) / 4 - 0.15, z);
    s.g.rotation.set(-Math.atan2(hR - hL, 4) * 0.7, s.head, Math.atan2(hB - hS, hl * 2) * 0.8 + (s.v > 6 ? 0.04 : 0));
    // vệt bọt sau lái + sóng mũi khi chạy nhanh
    const f = Math.min(1, s.v / 9);
    if (d < 900 && f > 0.1) {
      let k = 70 * f * dt;
      while (k > 0) {
        if (k >= 1 || Math.random() < k) {
          const side = Math.random() < 0.5 ? -1 : 1, bxs = x - fx * s.L * 0.48, bzs = z - fz * s.L * 0.48;
          emitW(bxs + (Math.random() - 0.5) * 2, s.g.position.y + 0.1, bzs + (Math.random() - 0.5) * 2, -fx * 1.5, 0.4 + Math.random() * 1.2 * f, -fz * 1.5, 2.2 + Math.random() * 2, 0.5 + Math.random() * 0.6);
          const bxb = x + fx * s.L * 0.38, bzb = z + fz * s.L * 0.38;
          if (f > 0.5) emitW(bxb - fz * side * 1.6, s.g.position.y + 0.2, bzb + fx * side * 1.6, -fz * side * 2.5 * f, 1 + Math.random() * 2 * f, fx * side * 2.5 * f, 0.7, 0.35);
        }
        k -= 1;
      }
    }
  }
  if (!game.over) game.mood = chase ? 'duoi' : 'tuan';
}

/** Tàu lậu chấp hành lệnh dừng. */
function stopVessel(s) { s.state = 'dung'; game.score += 50; toast(`Tàu ${s.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`, 'info'); }
/**
 * Kết thúc kiểm tra một tàu. Tổ tàu HQ kiểm thì mở màn khám tàu (src/kham-tau.js, mục 3 HT duyệt 05/12/2026);
 * xuồng hộ tống kiểm (auto) thì ra kết quả ngay như bản cũ.
 * @param {object} s tàu lạ. @param {boolean} [auto] xuồng hộ tống tự kiểm.
 */
function inspect(s, auto = false) {
  if (!auto && khamTau && !khamTau.isOpen()) { s.prog = 0; khamTau.open(s); return; }
  game.checked++; s.state = 'xong';
  if (s.lau) {
    s.res = 'giu'; game.caught++; game.score += 300;
    toast(`Kiểm tra tàu ${s.name}: phát hiện ${s.cargo}. Tạm giữ tàu, lập biên bản!`, 'good');
    CD.seize(s.cargo, `Tàu ${s.name}`); // tang vật vào khoang (khoang.js) để bán sung công quỹ
    // bản 3: bắt đủ 3 tàu lậu không thắng ngay — mở trận cuối với tàu mẹ Hắc Long (chien-dau.js)
  } else {
    s.res = 'ok'; game.score += 60;
    toast(`Tàu ${s.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`, 'info');
  }
}
/** Trừ/cộng điểm uy tín (0–100) — khám tàu hợp lệ quá kỹ, bỏ lọt tàu lậu, cản trở tàu hàng hợp pháp. */
function uyTin(dv, why) {
  const o = game.uytin; game.uytin = Math.max(0, Math.min(100, game.uytin + dv));
  if (why && game.uytin !== o) toast(`${why} (${dv > 0 ? '+' : ''}${dv} uy tín)`, dv < 0 ? 'bad' : 'good');
}
/** Kết quả màn khám tàu. */
function onKham(s, r) {
  if (r.khamThua) uyTin(-4 * r.khamThua, `Khám kỹ tàu hợp lệ ${r.khamThua} chỗ, làm chậm hành trình của dân`);
  if (r.kq === 'thay') {
    game.checked++; s.state = 'xong'; s.res = 'giu'; game.caught++;
    const th = r.luot === 1 ? 200 : 100; game.score += 300 + th;
    toast(`Phát hiện ${s.cargo} cất giấu trên tàu ${s.name}! Tạm giữ tàu, lập biên bản. Thưởng khám đúng +${th}.`, 'good');
    CD.seize(s.cargo, `Tàu ${s.name}`, r.luot === 1 ? 1 : 0);
  } else if (r.kq === 'sot') {
    s.state = 'chay'; s.sneaky = false; s.lost = false; s.warned = false; s.prog = 0; game.score = Math.max(0, game.score - 50);
    toast(`Không tìm ra hàng — tàu ${s.name} lợi dụng sơ hở nổ máy bỏ chạy! Đuổi theo!`, 'bad'); focusCam(s, 2, 8);
  } else if (r.kq === 'lot') {
    s.state = 'troi'; s.lost = true; s.sneaky = false; s.prog = 0;
    uyTin(-10, `Bỏ lọt tàu ${s.name}`);
    LT.report(s); // trụ sở khoanh vùng tàu bỏ lọt (luong-tau.js)
  } else {
    game.checked++; s.state = 'xong'; s.res = 'ok'; game.score += r.khamThua ? 20 : 60;
    toast(`Tàu ${s.name}: giấy tờ đầy đủ, hàng đúng khai báo. Cho tàu đi tiếp.`, 'info');
  }
}
/** Trả lời câu hỏi nghiệp vụ ở màn khám tàu (cau-hoi.js): đúng +3 uy tín, +40 điểm; sai −2 uy tín. */
function onQuiz(dung) {
  if (dung) { game.score += 40; uyTin(3); beep(880, 0.12); } else { uyTin(-2); beep(220, 0.2); }
}
const khamTau = createKhamTau({ toast, onResult: onKham, onQuiz });
/** Thắng chuyến tuần tra (bản 3: khi tàu mẹ Hắc Long chìm). @param {string} [msg] dòng thông báo. */
function win(msg) {
  game.over = true; game.tEnd = performance.now() / 1000; game.mood = 'sang'; game.act = false;
  // thắng: trời quang; nếu đang đêm/hoàng hôn thì chuyển sang bình minh
  choice.w = 'quang'; if (choice.t === 'dem' || choice.t === 'hoanghon') choice.t = 'binhminh';
  applyChoice(16);
  toast(msg || 'Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…', 'good');
  setTimeout(showEnd, 8000);
}
const fmtT = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function showEnd() {
  const secs = game.tEnd - game.t0, bonus = Math.max(0, Math.round(900 - secs)), total = game.score + bonus;
  const stars = secs < 420 ? 3 : secs < 720 ? 2 : 1;
  $('endBody').innerHTML = `<p class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${fmtT(secs)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${game.checked}/${NV}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${game.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${bonus}</b></div>
      ${CD.endStats()}
      ${(k => k.n ? `<div class="stat"><i>Câu hỏi nghiệp vụ đúng</i><b>${k.d}/${k.n}</b></div>` : '')(khamTau.kienThuc())}
      <div class="stat"><i>Điểm uy tín</i><b>${game.uytin}/100</b></div>
      <div class="stat total"><i>Tổng điểm</i><b>${total} điểm</b></div>
    </div><button id="bbOpen" class="ghost">Xem biên bản thu giữ</button>`;
  $('bbOpen').onclick = () => moBienBan(bienBanData(total));
  ganBxh($('endBody'), { mode: 'truyen', diem: total, uytin: game.uytin });
  $('end').hidden = false;
}
/**
 * Số liệu biên bản thu giữ của chuyến tuần tra (bien-ban.js).
 * @param {number} [diem] tổng điểm hiển thị (màn thắng đã cộng thưởng thời gian).
 */
function bienBanData(diem = game.score) {
  const b = CD.bienBan(), secs = (game.over && game.tEnd ? game.tEnd : performance.now() / 1000) - game.t0;
  const ten = tenNguoiChoi();
  return { secs, diem, uytin: game.uytin, batGiu: game.caught, kiem: game.checked, nv: NV, chim: b.chim, khongChe: b.khongChe, log: b.log, mode: b.mode, dot: b.dot, ten };
}

/** Chọn tàu đang làm việc cùng (gần nhất, ưu tiên tàu đang chạy) và xử lý nút hành động giữ-để-làm. */
function updateAction(dt) {
  let f = null, best = 1e9;
  for (const s of vessels) if (s.state !== 'xong' && s.d < 450) { const sc = s.d - (s.state === 'chay' ? 300 : 0); if (sc < best) { best = sc; f = s; } }
  if (f && f !== game.focus && f.state !== 'chay' && f.state !== 'xong') focusCam(f, 1, 5); // tàu mục tiêu kiểm tra mới: máy quay xoay cho thấy tàu
  game.focus = f;
  let label = 'Tìm tàu lạ trên radar', ok = false, mode = '';
  const kn = Math.abs(ship.v) * 1.944;
  if (f) {
    if (f.state === 'chay') { mode = 'dung'; ok = f.d < 75; label = ok ? 'Giữ: ra lệnh dừng tàu' : `Đuổi tới dưới 75 m (còn ${Math.round(f.d)} m)`; }
    else { mode = 'kt'; if (f.d >= 40) label = `Áp sát dưới 40 m (còn ${Math.round(f.d)} m)`; else if (kn > 7) label = 'Giảm tốc dưới 7 hải lý/giờ'; else { ok = true; label = 'Giữ: kiểm tra tàu'; } }
  }
  if (game.over) { ok = false; label = 'Đã hoàn thành chuyến tuần tra'; }
  const holding = game.act && ok;
  game.siren = holding && mode === 'dung';
  for (const s of vessels) if (s !== f || !holding) s.prog = Math.max(0, s.prog - dt * 0.25);
  if (holding) {
    f.prog += dt / (mode === 'dung' ? 3.5 : 2.6);
    if (mode === 'dung' && !f.warned) { f.warned = true; toast(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${f.name} dừng máy để kiểm tra!”`, 'info'); }
    if (mode === 'kt' && f.sneaky && f.prog > 0.45) { f.sneaky = false; f.state = 'chay'; f.prog = 0; f.warned = false; toast(`Tàu ${f.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`, 'bad'); focusCam(f, 2, 8); }
    else if (f.prog >= 1) { f.prog = 0; if (mode === 'dung') stopVessel(f); else inspect(f); }
  }
  // nút vàng chỉ hiện khi có tàu trong tầm làm việc (dừng tàu < 75 m, kiểm tra < 40 m) hoặc đang giữ dở
  const inRange = !!f && !game.over && (mode === 'dung' ? f.d < 75 : f.d < 40);
  actEl.classList.toggle('hide', !inRange && !(f && f.prog > 0));
  actEl.classList.toggle('off', !ok);
  actEl.style.setProperty('--p', f ? Math.min(1, f.prog).toFixed(3) : 0);
  if (actLbl.textContent !== label) actLbl.textContent = label;
}

// ---------- Nhãn tàu trên màn hình ----------
const ST = {
  la: ['Tàu lạ', '#ffd54a'], troi: ['chưa kiểm tra', '#ffd54a'], chay: ['đang bỏ chạy', '#ff5252'],
  dung: ['đã dừng máy', '#ffa040'], giu: ['đã tạm giữ', '#4fc3f7'], ok: ['hợp lệ', '#3ddc84'],
};
const stKey = s => (s.state === 'xong' ? s.res : s.state === 'troi' && !s.known ? 'la' : s.state);
function updateMarks() {
  const W = innerWidth, H = innerHeight;
  camera.updateMatrixWorld();
  for (const s of vessels) {
    const el = s.el, isF = s === game.focus;
    if (s.d > 1500 || (s.state === 'xong' && s.d > 500)) { el.style.display = 'none'; continue; }
    _v.set(s.pos.x, s.g.position.y + 9, s.pos.z).project(camera);
    let x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H, arrow = '';
    const behind = _v.z > 1;
    if (behind || x < 0 || x > W || y < 0 || y > H) {
      if (!isF) { el.style.display = 'none'; continue; }
      let ex = x - W / 2, ey = y - H / 2; if (behind) { ex = -ex; ey = -ey; }
      const k = Math.min((W / 2 - 70) / Math.max(Math.abs(ex), 1e-3), (H / 2 - 100) / Math.max(Math.abs(ey), 1e-3));
      x = W / 2 + ex * k; y = H / 2 + ey * k;
      arrow = `<b style="display:inline-block;transform:rotate(${Math.atan2(ey, ex)}rad)">➜</b> `;
    }
    const hw = (el.offsetWidth || 160) / 2 + 6; x = Math.max(hw, Math.min(W - hw, x)); y = Math.max(40, y);
    const [st, col] = ST[stKey(s)], nm = s.known ? `Tàu ${s.name}` : '';
    const soi = s.soi && s.state === 'troi' ? (s.lau ? ' · <b style="color:#ff8a7a">nghi vấn</b>' : ' · không dấu hiệu') : '';
    const txt = arrow + (nm ? `${nm} · ${st}` : st) + soi + ` · ${Math.round(s.d)} m`;
    if (txt !== s.txt) { s.txt = txt; el.innerHTML = txt; }
    el.style.display = '';
    el.style.borderLeftColor = col; datNhan(el, s.d, isF, col);
    el.style.transform = `translate(${x | 0}px, ${y | 0}px) translate(-50%, -100%)` + (isF ? ' scale(1.12)' : '');
  }
}

// ---------- Radar (mũi tàu luôn hướng lên) và hải đồ (hướng bắc lên trên) ----------
const radarCv = $('radar'), rctx = radarCv.getContext('2d');
function drawRadar() {
  const dpr = Math.min(devicePixelRatio, 2), S0 = radarCv.clientWidth, R = S0 / 2;
  if (radarCv.width !== S0 * dpr) { radarCv.width = radarCv.height = S0 * dpr; }
  const c = rctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, S0, S0);
  c.save(); c.beginPath(); c.arc(R, R, R - 1, 0, 7); c.clip();
  const bg = c.createRadialGradient(R, R, 0, R, R, R); bg.addColorStop(0, 'rgba(6,40,40,.32)'); bg.addColorStop(1, 'rgba(2,14,20,.55)'); // nền trong để thấy biển phía sau
  c.fillStyle = bg; c.fill();
  const range = 1000, k = (R - 4) / range, fx = Math.cos(ship.head), fz = -Math.sin(ship.head), rx = -fz, rz = fx;
  const P = (x, z) => { const dx = x - ship.pos.x, dz = z - ship.pos.z; return [R + (dx * rx + dz * rz) * k, R - (dx * fx + dz * fz) * k]; };
  c.fillStyle = 'rgba(170,200,170,.5)';
  for (const tw of towers) { if (tw.land) continue; const [x, y] = P(tw.grp.position.x + tw.ox, tw.grp.position.z + tw.oz); c.beginPath(); c.arc(x, y, Math.max(1.5, tw.R / 1.25 * k), 0, 7); c.fill(); }
  for (const r of LAND) { c.beginPath(); [[r.x0, r.z1], [r.x1, r.z1], [r.x1, r.z0], [r.x0, r.z0]].forEach(([x, z], i) => { const [a, b] = P(x, z); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.fill(); } // sân cảng + đồi (cả hai cánh)
  MC.radar(c, P, R, k); c.fillStyle = 'rgba(170,200,170,.5)';
  c.strokeStyle = 'rgba(95,224,200,.22)'; c.lineWidth = 1;
  for (const f of [1 / 3, 2 / 3]) { c.beginPath(); c.arc(R, R, (R - 4) * f, 0, 7); c.stroke(); }
  c.beginPath(); c.moveTo(R, 4); c.lineTo(R, S0 - 4); c.moveTo(4, R); c.lineTo(S0 - 4, R); c.strokeStyle = 'rgba(95,224,200,.1)'; c.stroke();
  // vạch chia độ quanh viền (10° một vạch), quay theo hướng tàu vì radar mũi-lên
  c.strokeStyle = 'rgba(95,224,200,.45)';
  for (let k = 0; k < 36; k++) { const a = k * Math.PI / 18 + ship.head - Math.PI / 2, r1 = R - 2, r2 = R - (k % 9 === 0 ? 9 : 5); c.beginPath(); c.moveTo(R + Math.cos(a) * r1, R + Math.sin(a) * r1); c.lineTo(R + Math.cos(a) * r2, R + Math.sin(a) * r2); c.stroke(); }
  { const a = ship.head - Math.PI / 2, rr = R - 15; c.fillStyle = 'rgba(255,213,74,.9)'; c.font = '800 9px "Be Vietnam Pro",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', R + Math.cos(a) * rr, R + Math.sin(a) * rr); }
  const sw = (t * 2.4) % (Math.PI * 2);
  const gr = c.createConicGradient ? c.createConicGradient(sw - Math.PI / 2 - 0.9, R, R) : null;
  if (gr) { gr.addColorStop(0, 'rgba(95,224,200,0)'); gr.addColorStop(0.143, 'rgba(95,224,200,.32)'); gr.addColorStop(0.144, 'rgba(95,224,200,0)'); c.fillStyle = gr; c.fillRect(0, 0, S0, S0); }
  for (const s of vessels) {
    let [x, y] = P(s.pos.x, s.pos.z); const ang = Math.atan2(x - R, -(y - R)), age = ((sw - ang) % 6.283 + 6.283) % 6.283;
    const out = Math.hypot(x - R, y - R) > R - 6;
    if (out) { if (s !== game.focus) continue; const a = Math.atan2(y - R, x - R); x = R + Math.cos(a) * (R - 6); y = R + Math.sin(a) * (R - 6); }
    c.globalAlpha = 0.35 + 0.65 * Math.exp(-age * 1.3);
    c.fillStyle = ST[stKey(s)][1]; c.shadowColor = c.fillStyle; c.shadowBlur = 6; c.beginPath(); c.arc(x, y, s === game.focus ? 4 : 3, 0, 7); c.fill(); c.shadowBlur = 0;
    if (s === game.focus) { c.strokeStyle = c.fillStyle; c.globalAlpha = 0.8; c.beginPath(); c.arc(x, y, 7 + Math.sin(t * 5) * 1.5, 0, 7); c.stroke(); }
  }
  { let [bx, by] = P(0, 0); const out = Math.hypot(bx - R, by - R) > R - 8; if (out) { const a = Math.atan2(by - R, bx - R); bx = R + Math.cos(a) * (R - 8); by = R + Math.sin(a) * (R - 8); }
    c.globalAlpha = 1; c.fillStyle = '#ffd54a'; c.font = '900 10px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('⌂', bx, by); }
  c.globalAlpha = 1; CD.radar(c, P, R, k); LT.radar(c, P, R, k);
  c.globalAlpha = 1; c.restore();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(R, R - 6); c.lineTo(R - 4, R + 5); c.lineTo(R + 4, R + 5); c.fill();
  c.strokeStyle = 'rgba(95,224,200,.5)'; c.lineWidth = 1.5; c.beginPath(); c.arc(R, R, R - 1, 0, 7); c.stroke();
}
const mapEl = $('map'), mapCv = mapEl.querySelector('canvas'), mctx = mapCv.getContext('2d');
function toggleMap() { mapEl.hidden = !mapEl.hidden; }
function drawMap() {
  const dpr = Math.min(devicePixelRatio, 2), W = innerWidth, H = innerHeight;
  if (mapCv.width !== W * dpr || mapCv.height !== H * dpr) { mapCv.width = W * dpr; mapCv.height = H * dpr; }
  const c = mctx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const k = Math.min(W, H) / 2 / 2000, cx = W / 2, cy = H / 2;
  const P = (x, z) => [cx + (x - ship.pos.x) * k, cy + (z - ship.pos.z) * k];
  c.strokeStyle = 'rgba(120,170,220,.12)'; c.lineWidth = 1;
  const g0x = Math.floor((ship.pos.x - 4000) / 500) * 500, g0z = Math.floor((ship.pos.z - 4000) / 500) * 500;
  for (let g = 0; g < 17; g++) {
    const [x] = P(g0x + g * 500, 0), [, y] = P(0, g0z + g * 500);
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  }
  c.fillStyle = '#4f6b4a';
  for (const tw of towers) { if (tw.land) continue; const [x, y] = P(tw.grp.position.x + tw.ox, tw.grp.position.z + tw.oz); c.beginPath(); c.arc(x, y, tw.R / 1.25 * k, 0, 7); c.fill(); }
  MC.map(c, P, k);
  for (const r of LAND) { const [a, b] = P(r.x0, r.z0), [a2, b2] = P(r.x1, r.z1); c.fillStyle = '#5b6f4f'; c.fillRect(a, b, a2 - a, b2 - b); }
  for (const b of buoys) { const [x, y] = P(b.position.x, b.position.z); c.fillStyle = b.userData.base.r > 0.5 ? '#e53935' : '#43a047'; c.fillRect(x - 1.5, y - 1.5, 3, 3); }
  c.font = '600 12px -apple-system,Segoe UI,Roboto,Arial'; c.textAlign = 'center';
  for (const s of vessels) {
    const [x, y] = P(s.pos.x, s.pos.z), [st, col] = ST[stKey(s)];
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill();
    c.fillText(s.known ? `${s.name} · ${st}` : st, x, y - 9);
  }
  CD.map(c, P); LT.map(c, P);
  { const [bx, by] = P(0, 0); c.fillStyle = '#ffd54a'; c.font = '800 13px -apple-system,Segoe UI,Roboto,Arial'; c.fillText('⌂ Trụ sở · sửa tàu', bx, by - 14); c.beginPath(); c.arc(bx, by, 5, 0, 7); c.fill(); }
  if (pilot.follow && pilot.follow.kind === 'diem') { const r = pilot.follow.ref, [tx, ty] = P(r.x, r.z), [sx2, sy2] = P(ship.pos.x, ship.pos.z);
    c.strokeStyle = 'rgba(255,213,74,.8)'; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(sx2, sy2);
    for (const q of r.path ? r.path.slice(r.i) : [r]) { const [qx, qy] = P(q.x, q.z); c.lineTo(qx, qy); } c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(tx, ty, 9, 0, 7); c.stroke(); }
  const [sx, sy] = P(ship.pos.x, ship.pos.z), fx = Math.cos(ship.head), fz = -Math.sin(ship.head);
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(sx + fx * 11, sy + fz * 11); c.lineTo(sx - fx * 7 - fz * 6, sy - fz * 7 + fx * 6); c.lineTo(sx - fx * 7 + fz * 6, sy - fz * 7 - fx * 6); c.fill();
  c.fillStyle = 'rgba(255,255,255,.85)'; c.font = '700 14px -apple-system,Segoe UI,Roboto,Arial'; c.fillText('B', W - 30, 90); c.fillText('▲', W - 30, 74);
  c.textAlign = 'left'; c.font = '12px -apple-system,Segoe UI,Roboto,Arial'; c.fillStyle = 'rgba(255,255,255,.7)';
  c.fillText('Hải đồ vịnh · ô lưới 500 m · chạm mặt biển để tàu tự chạy tới · ✕ để đóng', 16, H - 60);
}

/** Một nhịp trò chơi mỗi khung hình: tàu lạ, nút hành động, thời tiết, âm thanh, giao diện, tự hạ độ phân giải. */
function gameTick(dt, now) {
  updateVessels(dt);
  updateAction(dt);
  // thời tiết: giông tan dần khi thắng; chớp lóe làm sáng mây + cảnh, sấm đến sau
  game.storm += (game.stormTo - game.storm) * (1 - Math.exp(-dt * 0.45));
  game.nextBolt -= dt;
  if (game.bolt && game.storm > 0.3 && game.nextBolt <= 0) { game.nextBolt = 5 + Math.random() * 11; game.flash = 1; game.flash2 = 0.1 + Math.random() * 0.12; thunder(0.4 + Math.random() * 2.4); }
  if (game.flash2 > 0) { game.flash2 -= dt; if (game.flash2 <= 0) game.flash = Math.max(game.flash, 0.85); }
  game.flash *= Math.exp(-dt * 7);
  const fl = game.flash * game.storm;
  renderer.toneMappingExposure = S.exp + fl * 1.3;
  hemi.intensity = S.hemi + fl * 2.5;
  cloudMat2.uniforms.uLit.value.setHex(S.sunCol).multiplyScalar(S.cbr).addScalar(fl * 0.9);
  stars.material.opacity = Math.max(0, S.night - 0.3) * 1.3 * (1 - game.storm) * S.starF;
  updateRain(dt);
  veil.position.copy(camera.position);
  // đèn quay xanh đỏ
  const ph = (t * 3.5) % 2 < 1;
  sirB.material.color.setRGB(0.12, 0.3, 1).multiplyScalar(game.siren && ph ? 8 : 0.3);
  sirR.material.color.setRGB(1, 0.12, 0.1).multiplyScalar(game.siren && !ph ? 8 : 0.3);
  sirenLight.color.setHex(ph ? 0x3060ff : 0xff3020); sirenLight.intensity = game.siren ? 40 : 0;
  // quầng đèn quay: nháy kép kiểu đèn LED cảnh sát biển, to hơn về đêm
  const strobe = Math.pow(Math.max(0, Math.sin(t * 22)), 2), big = 1.6 + S.night * 2.2;
  glowB.material.opacity = game.siren && ph ? 0.5 + 0.5 * strobe : 0; glowR.material.opacity = game.siren && !ph ? 0.5 + 0.5 * strobe : 0;
  glowB.scale.setScalar(big * (0.8 + 0.4 * strobe)); glowR.scale.setScalar(big * (0.8 + 0.4 * strobe));
  if (audio && audio.wx) {
    const ct = audio.ctx.currentTime, w = audio.wx, on = soundOn ? 1 : 0;
    audio.mus.out.gain.setTargetAtTime(on * 0.6, ct, 0.3);
    w.wout.gain.setTargetAtTime(on, ct, 0.3);
    w.rainG.gain.setTargetAtTime(0.13 * game.storm, ct, 0.5);
    w.windG.gain.setTargetAtTime(0.09 * game.storm * (0.6 + 0.4 * Math.sin(t * 0.37) * Math.sin(t * 0.11)), ct, 0.5);
    w.so.frequency.setTargetAtTime((t % 1) < 0.5 ? 960 : 720, ct, 0.01);
    w.sirG.gain.setTargetAtTime(game.siren && soundOn ? 0.06 : 0, ct, 0.05);
  }
  // giao diện
  updateMarks();
  drawRadar();
  if (!mapEl.hidden) drawMap();
  if (game.started) {
    const el = (game.over ? game.tEnd : now) - game.t0;
    // dòng mục tiêu rút gọn (03/12/2026): bắt lậu · kiểm tra · giờ · điểm (+ hải tặc/tàu mẹ)
    const s = CD.mode() === 'votan' ? `Vô tận · ${CD.obj()} · ${fmtT(el)} · ${game.score} đ` : `Bắt <b>${game.caught}/${GOAL}</b> · Kiểm ${game.checked}/${NV} · ${fmtT(el)} · ${game.score} đ${game.uytin < 100 ? ` · Uy tín <b>${game.uytin}</b>` : ''}` + CD.obj();
    if (objEl.innerHTML !== s) objEl.innerHTML = s;
  }
  // máy yếu: tắt bóng khe trước, rồi hạ dần độ phân giải
  const P0 = game.perf; P0.acc += dt; P0.n++;
  if (P0.acc > 2.5) {
    const ms = (P0.acc / P0.n) * 1000; P0.acc = 0; P0.n = 0;
    if (ms > 24 && game.started) {
      if (ao.enabled) { ao.enabled = false; $('bAO').classList.remove('on'); }
      else if (P0.pr > 0.75) { P0.pr = Math.max(0.75, P0.pr - 0.2); renderer.setPixelRatio(P0.pr); composer.setPixelRatio(P0.pr); }
    }
  }
}

// ---------- Điều khiển trò chơi ----------
addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'KeyE') game.act = true;
  if (e.code === 'KeyB') toggleMap();
  if (e.code === 'KeyM') $('bSnd').click();
});
addEventListener('keyup', e => { if (e.code === 'Space' || e.code === 'KeyE') game.act = false; });
actEl.addEventListener('pointerdown', e => { actEl.setPointerCapture(e.pointerId); game.act = true; startAudio(); });
for (const ev of ['pointerup', 'pointercancel']) actEl.addEventListener(ev, () => (game.act = false));
/**
 * Chạm một điểm trên hải đồ → tàu tự chạy tới điểm đó (lệnh HT 05/12/2026). Chạm nút ✕ để đóng hải đồ.
 * Điểm rơi vào đất liền/núi đá thì báo, không đi. Tới cách điểm < 25 m thì tự nhả lái, giảm ga.
 */
mapEl.addEventListener('pointerdown', e => {
  if (e.target.closest('#mapClose')) { toggleMap(); return; }
  if (!game.started) { toggleMap(); return; }
  const k = Math.min(innerWidth, innerHeight) / 2 / 2000;
  const x = ship.pos.x + (e.clientX - innerWidth / 2) / k, z = ship.pos.z + (e.clientY - innerHeight / 2) / k;
  if (solid(x, z, 8)) { toast('Điểm đó là đất liền hoặc núi đá — chọn điểm trên mặt biển.', 'bad'); return; }
  if (shoalAt(x, z) > 0) { toast('Điểm đó là bãi cạn (vùng tô cam trên hải đồ) — tàu sẽ mắc cạn, chọn điểm xa bờ hơn.', 'bad'); return; }
  const n = routeTo(x, z, 'Điểm đã chọn trên hải đồ'); if (!n) return;
  startAudio(); beep(660, 0.08); toggleMap();
  toast(`Tự chạy tới điểm đã chọn · ${Math.round(pathLen(pilot.follow.ref))} m${n > 1 ? `, vòng tránh núi/bờ qua ${n - 1} điểm` : ''}. Chạm bánh lái hoặc ga để thôi.`, 'info');
});
/**
 * iPhone (Safari): giữ ngón lâu trên nút BẮN / tên lửa / nút vàng / núm lái làm hiện kính lúp phóng to và khung chọn chữ.
 * CSS user-select chưa đủ — phải chặn mặc định của touchstart (passive:false). Các nút này chỉ dùng sự kiện pointer,
 * nên chặn touchstart không làm mất thao tác. Không chặn ở bảng chọn/hộp thoại vì ở đó cần sự kiện click.
 */
const HOLD_SEL = '#cdFire, #cdMis, #cdItems button, #act, .pad, canvas:not(#radar)';
document.addEventListener('touchstart', e => { if (e.target.closest && e.target.closest(HOLD_SEL)) e.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', e => e.preventDefault());
$('bMap').onclick = toggleMap;
radarCv.addEventListener('click', toggleMap); // chạm radar để mở hải đồ
// Nút menu gom các nút phụ: bấm để bung/thu; chạm ra ngoài thì thu lại
const menuEl = $('menu');
$('bMenu').onclick = () => menuEl.classList.toggle('open');
addEventListener('pointerdown', e => { if (!menuEl.contains(e.target)) menuEl.classList.remove('open'); });
$('bAgain').onclick = () => location.reload();
$('bMore').onclick = () => { $('end').hidden = true; CD.endless(); };

// ---------- Hậu kỳ ----------
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera));
// Bóng khe (GTAO): chỉ tính trên tàu/đảo/phao — tạm ẩn mặt biển, mây, trời, hạt khi dựng bộ đệm độ sâu
const ao = new GTAOPass(scene, camera, innerWidth, innerHeight);
ao.updateGtaoMaterial({ radius: 0.7, distanceExponent: 1.5, thickness: 1.2, scale: 1.1, samples: 16 });
ao.blendIntensity = 1;
{
  const hideList = [ocean, cloudDome, sky, stars, particles, smoke, beam, rain, veil];
  const orig = ao.render.bind(ao);
  ao.render = (...a) => { const L = hideList.concat(CD.aoHide()), v = L.map(o => o.visible); L.forEach(o => (o.visible = false)); orig(...a); L.forEach((o, i) => (o.visible = v[i])); };
}
ao.enabled = !isMobile;
composer.addPass(ao);
// Lọc điểm ảnh lỗi (NaN/vô cực) và kẹp độ sáng trước bloom — một điểm NaN qua bloom sẽ loang đen cả màn hình
const nanPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uPx: { value: new THREE.Vector2(1 / innerWidth, 1 / innerHeight) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    uniform vec2 uPx;
    bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)); }
    // điểm lỗi (NaN/vô cực) → mượn màu điểm lành gần nhất (tìm xa dần tới 12 điểm ảnh) thay vì tô đen: không còn chấm/ô đen nhấp nháy
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (bad(c)) { c = vec4(0., 0., 0., 1.);
        for (int k = 1; k <= 4; k++) { float r = float(k * k) * .75; vec4 a = texture2D(tDiffuse, vUv + vec2(r, 0.) * uPx), b = texture2D(tDiffuse, vUv - vec2(r, 0.) * uPx), d = texture2D(tDiffuse, vUv + vec2(0., r) * uPx), e = texture2D(tDiffuse, vUv - vec2(0., r) * uPx);
          if (!bad(a)) { c = a; break; } if (!bad(b)) { c = b; break; } if (!bad(d)) { c = d; break; } if (!bad(e)) { c = e; break; } } }
      gl_FragColor = vec4(min(max(c.rgb, vec3(0.)), vec3(40.)), 1.); }`,
});
composer.addPass(nanPass);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.35, 0.55, 0.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uAmt: { value: 1 }, uPx: { value: new THREE.Vector2(1 / innerWidth, 1 / innerHeight) }, uSharp: { value: 0.45 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uAmt, uSharp; uniform vec2 uPx; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453); }
    void main(){ vec2 off=(vUv-.5)*.0011*uAmt; vec3 c=vec3(texture2D(tDiffuse,vUv+off).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-off).b);
      // làm nét (unsharp mask nhẹ): trừ trung bình 4 điểm lân cận — viền tàu, chữ, lan can sắc hơn
      vec3 bl=(texture2D(tDiffuse,vUv+vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,vUv-vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,vUv+vec2(0.,uPx.y)).rgb+texture2D(tDiffuse,vUv-vec2(0.,uPx.y)).rgb)*.25;
      c+=(texture2D(tDiffuse,vUv).rgb-bl)*uSharp;
      float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.+.1*uAmt);
      c=mix(c, c*c*(3.-2.*c), .18*uAmt);
      // tách tông kiểu phim: vùng tối ngả xanh ngọc, vùng sáng ngả vàng ấm (nhẹ, không làm lệch màu da/cờ)
      float L2=dot(c,vec3(.2126,.7152,.0722));
      c+=uAmt*(vec3(-.010,.006,.016)*(1.-smoothstep(0.,.45,L2)) + vec3(.02,.008,-.016)*smoothstep(.5,1.,L2));
      c=max(c,vec3(0.));
      float d=distance(vUv,vec2(.5)); c*=mix(1., mix(1.,.74,smoothstep(.35,.9,d)), uAmt);
      c+= (h(vUv*800.)-.5)*.010*uAmt;
      gl_FragColor=vec4(c,1.); }`,
});
composer.addPass(grade);
let postOn = true;

// ---------- Thời điểm trong ngày ----------
const PRESETS = {
  binhminh: { gain: 0.45, elev: 5, azim: 95, turb: 4, ray: 2.0, mie: 0.005, sunCol: 0xffb47c, sunI: 2.6, hemi: 0.4, fog: 0xd8c3b6, dens: 0.0003, exp: 0.6, night: 0, water: 0x0b3442, bloom: 0.4, cover: 0.55, cbr: 1.3, cshade: 0x7d6f7a, amp: 0.32 },
  trua:     { gain: 0.16, elev: 58, azim: 160, turb: 2, ray: 1.2, mie: 0.003, sunCol: 0xfff4e4, sunI: 3.4, hemi: 0.7, fog: 0xb4c6cf, dens: 0.0002, exp: 0.6, night: 0, water: 0x0a4554, bloom: 0.22, cover: 0.5, cbr: 2.2, cshade: 0x8796aa, amp: 0.42 },
  chieu:    { gain: 0.22, elev: 14, azim: 215, turb: 2.5, ray: 1.5, mie: 0.004, sunCol: 0xffd6a8, sunI: 3.0, hemi: 0.5, fog: 0xc2cdd6, dens: 0.00025, exp: 0.6, night: 0, water: 0x0a3c4c, bloom: 0.32, cover: 0.52, cbr: 1.8, cshade: 0x8c8a98, amp: 0.45 },
  hoanghon: { gain: 0.6, elev: 1.5, azim: 250, turb: 8, ray: 3.0, mie: 0.007, sunCol: 0xff8a4c, sunI: 2.2, hemi: 0.25, fog: 0xc0907c, dens: 0.0003, exp: 0.7, night: 0.3, water: 0x12293a, bloom: 0.5, cover: 0.54, cbr: 1.1, cshade: 0x6a4e5c, amp: 0.38 },
  bao:      { gain: 1.0, elev: -9, azim: 250, turb: 2, ray: 0.3, mie: 0.002, sunCol: 0x9db4ff, sunI: 0.55, hemi: 0.16, fog: 0x0b111b, dens: 0.0011, exp: 0.8, night: 1, water: 0x04161f, bloom: 0.8, cover: 0.9, cbr: 0.12, cshade: 0x0d1220, amp: 0.68 },
  dem:      { gain: 1.0, elev: -9, azim: 250, turb: 2, ray: 0.3, mie: 0.002, sunCol: 0x9db4ff, sunI: 0.4, hemi: 0.1, fog: 0x070c16, dens: 0.0008, exp: 0.75, night: 1, water: 0x031520, bloom: 0.75, cover: 0.56, cbr: 0.05, cshade: 0x0a0e18, amp: 0.5 },
};
for (const k in PRESETS) PRESETS[k] = { veil: 0, starF: 1, ...PRESETS[k] };
PRESETS.bao.veil = 0.4; PRESETS.bao.starF = 0;
const ORDER = ['binhminh', 'trua', 'chieu', 'hoanghon', 'dem'];
const S = { ...PRESETS.bao };
const sunDir = new THREE.Vector3(), lightDir = new THREE.Vector3();
const dirFrom = (elev, azim, v) => v.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(azim));
const lerpHex = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();

/** Áp toàn bộ thông số ánh sáng hiện tại (S) vào bầu trời, mây, nắng, sương, biển, đèn đêm. */
function applyState() {
  dirFrom(S.elev, S.azim, sunDir);
  skyU.sunPosition.value.copy(sunDir);
  skyU.skyGain.value = S.gain; skyU.turbidity.value = S.turb; skyU.rayleigh.value = S.ray; skyU.mieCoefficient.value = S.mie;
  if (S.elev > 1) lightDir.copy(sunDir); else dirFrom(32, 130, lightDir);
  sunLight.color.setHex(S.sunCol); sunLight.intensity = S.sunI;
  hemi.intensity = S.hemi;
  scene.fog.color.setHex(S.fog); scene.fog.density = S.dens;
  veilMat.uniforms.uC.value.setHex(S.fog); veilMat.uniforms.uA.value = S.veil;
  oceanMat.uniforms.uFogC.value.setHex(S.fog); oceanMat.uniforms.uFogD.value = S.dens * Math.min(1, S.veil * 2);
  renderer.toneMappingExposure = S.exp;
  const ou = oceanMat.uniforms, ly = Math.max(lightDir.y, 0.05);
  ou.uSunDir.value.copy(lightDir);
  ou.uSunCol.value.setHex(S.sunCol).multiplyScalar(S.sunI * (S.night > 0.9 ? 0.25 : 1));
  ou.uDeep.value.setHex(S.water).multiplyScalar(0.25 + S.sunI * ly * 0.35 + S.hemi * 0.5);
  ou.uSSS.value.setHex(0x2f8f7f).multiplyScalar(S.sunI * 0.12 * (1 - S.night));
  ou.uFoamCol.value.setRGB(1, 1, 1).multiplyScalar(0.12 + S.sunI * ly * 0.35 + S.hemi * 0.55);
  ou.uAmp.value = S.amp; ou.uCrest.value = 0.3 * S.amp + 0.02;
  const cu = cloudMat2.uniforms;
  cu.uSun.value.copy(sunDir); cu.uCover.value = S.cover;
  cu.uLit.value.setHex(S.sunCol).multiplyScalar(S.cbr); cu.uShade.value.setHex(S.cshade).multiplyScalar(S.cbr * 0.6);
  const N = S.night;
  MAT.win.emissiveIntensity = N * 1.6; MAT.glass.emissiveIntensity = N * 0.35;
  for (const l of navLights) l.m.material.color.copy(l.base).multiplyScalar(0.8 + N * 5);
  pGreen.intensity = pRed.intensity = N * 6;
  spot.intensity = N * 120;  ou.uSpotI.value = N * 3;
  stars.material.opacity = Math.max(0, N - 0.3) * 1.3;
  const fc = 0.25 + 0.75 * (1 - N * 0.85);
  pMat.uniforms.uCol.value.setRGB(fc, fc, fc * 1.05);
  const sc = 0.1 + S.sunI * ly * 0.16 + S.hemi * 0.35; smokeMat.uniforms.uCol.value.setHex(S.fog).lerp(new THREE.Color(0x6b6f73), 0.6).multiplyScalar(Math.min(1.2, sc * 1.6));
  bloom.strength = postOn ? S.bloom : 0;
}
let tween = null;
/** Chuyển dần thông số ánh sáng tới một buổi (tên trong PRESETS) hoặc một bộ thông số đã ghép sẵn, trong `dur` giây. */
function setPreset(name, dur = 2.2) {
  tween = { from: { ...S }, to: typeof name === 'string' ? PRESETS[name] : name, t: 0, lastEnv: 0, dur };
  document.querySelectorAll('#tod button').forEach(b => b.classList.toggle('on', b.dataset.p === name));
}

// ---------- Tự chọn thời tiết + thời điểm trong ngày ----------
/**
 * Kiểu thời tiết: rain = lượng mưa 0–1, bolt = có sấm chớp, cover = độ phủ mây tối thiểu, amp = độ cao sóng (0 = giữ theo buổi),
 * veil = độ dày màn sương chân trời, starF = phần sao còn thấy ban đêm, fog = hệ số mật độ sương, fogCol/fogMix = màu sương ban ngày, sun/sky/cbr = hệ số nắng, độ sáng trời, độ sáng mây ban ngày.
 */
const WX = {
  giong: { ten: 'Giông bão', veil: 0.55, starF: 0, rain: 1, bolt: true, cover: 0.9, amp: 0.68, fog: 3, fogCol: 0x6f7a84, fogMix: 0.7, sun: 0.35, sky: 0.45, cbr: 0.5 },
  mua: { ten: 'Mưa', veil: 0.4, starF: 0, rain: 0.5, bolt: false, cover: 0.8, amp: 0.5, fog: 2, fogCol: 0x8a949c, fogMix: 0.5, sun: 0.6, sky: 0.65, cbr: 0.7 },
  suong: { ten: 'Sương mù', veil: 0.93, starF: 0.05, rain: 0, bolt: false, cover: 0.9, amp: 0.3, fog: 0, fogCol: 0xb9c2c8, fogMix: 0.8, sun: 0.7, sky: 0.8, cbr: 0.9 },
  quang: { ten: 'Quang đãng', veil: 0, starF: 1, rain: 0, bolt: false, cover: 0, amp: 0, fog: 1, fogCol: 0, fogMix: 0, sun: 1, sky: 1, cbr: 1 },
};
const TEN_BUOI = { dem: 'Đêm', binhminh: 'Bình minh', trua: 'Trưa', chieu: 'Chiều', hoanghon: 'Hoàng hôn' };
const choice = { w: 'giong', t: 'dem' };
/** Ghép thông số buổi trong ngày với kiểu thời tiết. Ban đêm không làm sáng sương/mây (nhân theo phần "ban ngày"). */
function composeState(tn, wn) {
  if (tn === 'dem' && wn === 'giong') return { ...PRESETS.bao };
  const b = PRESETS[tn], w = WX[wn], day = 1 - b.night, o = { ...b };
  o.cover = Math.max(b.cover, w.cover); if (w.amp) o.amp = w.amp;
  o.dens = wn === 'suong' ? Math.max(b.dens * 3, 0.0032) : b.dens * w.fog;
  if (wn === 'suong') o.fog = lerpHex(b.fog, lerpHex(0x262d36, w.fogCol, day), w.fogMix); // đêm: sương xám xanh dưới trăng
  else if (w.fogMix) o.fog = lerpHex(b.fog, w.fogCol, w.fogMix * day);
  o.veil = w.veil; o.starF = w.starF;
  o.sunI = b.sunI * (1 - (1 - w.sun) * day); o.gain = b.gain * (1 - (1 - w.sky) * day); o.cbr = b.cbr * w.cbr;
  o.cshade = lerpHex(b.cshade, 0x3a4048, (1 - w.cbr) * day);
  return o;
}
/** Áp lựa chọn hiện tại: chuyển dần bầu trời/sóng/sương, bật tắt mưa, sấm chớp, cập nhật dòng phụ đề và nút đang chọn. */
function applyChoice(dur = 3) {
  const w = WX[choice.w];
  setPreset(composeState(choice.t, choice.w), dur);
  game.stormTo = w.rain; game.bolt = w.bolt;
  $('sub').textContent = `Tàu HQ 14-01-09 · ${TEN_BUOI[choice.t]} · ${w.ten}`;
  document.querySelectorAll('#wxW button').forEach(b => b.classList.toggle('on', b.dataset.w === choice.w));
  document.querySelectorAll('#wxT button').forEach(b => b.classList.toggle('on', b.dataset.t === choice.t));
}
document.querySelectorAll('#wxW button').forEach(b => b.onclick = () => { choice.w = b.dataset.w; applyChoice(); });
// chọn chế độ chơi ở màn bắt đầu (cốt truyện / vô tận); ?chedo=votan để chơi thử tự động
document.querySelectorAll("#modeSel button").forEach(b => b.onclick = () => { game.mode = b.dataset.m; document.querySelectorAll("#modeSel button").forEach(x => x.classList.toggle("on", x === b)); });
document.querySelectorAll('#wxT button').forEach(b => b.onclick = () => { choice.t = b.dataset.t; applyChoice(); });
const toggleWx = () => { $('wxPanel').hidden = !$('wxPanel').hidden; $('bWx').classList.toggle('on', !$('wxPanel').hidden); };
$('bWx').onclick = toggleWx; $('wxClose').onclick = toggleWx;

// ---------- Âm thanh máy tàu (tổng hợp bằng WebAudio, không cần tệp) ----------
let audio = null, soundOn = true;
function startAudio() {
  if (audio) { audio.ctx.resume(); return; }
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300; lp.Q.value = 2;
  const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; const o2 = ctx.createOscillator(); o2.type = 'square';
  const eg = ctx.createGain(); eg.gain.value = 0.55; o1.connect(lp); o2.connect(lp); lp.connect(eg).connect(master);
  const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const ns = ctx.createBufferSource(); ns.buffer = buf; ns.loop = true;
  const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 700; nf.Q.value = 0.5;
  const ng = ctx.createGain(); ng.gain.value = 0; ns.connect(nf).connect(ng).connect(master);
  o1.start(); o2.start(); ns.start();
  audio = { ctx, master, o1, o2, lp, ng, buf };
  initMusic(ctx);
}
let hornCd = 0;
/** Tiếng còi hơi tàu (hai âm răng cưa qua lọc thấp, 1,4 giây). */
function hornSound() {
  if (!audio || !soundOn) return;
  const { ctx } = audio, g = ctx.createGain(), now = ctx.currentTime;
  g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.5, now + 0.08); g.gain.setValueAtTime(0.5, now + 1.1); g.gain.linearRampToValueAtTime(0, now + 1.4);
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
  for (const fr of [138, 174]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(now); o.stop(now + 1.5); }
  f.connect(g).connect(audio.ctx.destination);
}
/**
 * CÒI HIỆU LỆNH (HT 05/12/2026: "Còi phải có tác dụng gì đó chứ không phải còi chơi chơi"). Tầm 300 m, nghỉ 2,5 giây giữa hai hồi.
 *  - Tàu lạ hợp pháp: dừng máy 12 giây chờ kiểm tra (áp sát dễ hơn).
 *  - Tàu lậu chưa lộ: không chấp hành, tăng tốc bỏ chạy → LỘ MẶT. Tàu "giả vờ hợp tác" thì vẫn dừng như tàu thường.
 *  - Tàu lậu đang bỏ chạy, cách < 120 m: 50 % chấp hành dừng máy (giống giữ nút ra lệnh dừng, nhưng xa hơn).
 *  - Tàu lậu loại chiến đấu: khựng lại 3 giây, lộ trên ra-đa 6 giây (chien-dau.js onHorn). Tàu hàng trên luồng: giảm máy nhường đường.
 *  - Tàu du lịch: hò reo (bat-ngo.js).
 * Căn cứ đưa vào lời nhắc: Luật Hải quan 54/2014/QH13 Điều 88 khoản 4 (tuần tra, kiểm soát vùng nội thủy, lãnh hải);
 * NĐ 169/2026/NĐ-CP điểm a khoản 1 Điều 14 — không chấp hành lệnh dừng, khám xét phương tiện vận tải: phạt 1–3 triệu đồng
 * (mức của tổ chức; cá nhân bằng 1/2 theo điểm a khoản 3 Điều 6).
 */
function horn() {
  if (hornCd > 0) return; hornCd = 2.5;
  hornSound(); BN.onHorn();
  const b = $('bHorn'); b.classList.add('vang'); setTimeout(() => b.classList.remove('vang'), 900);
  if (!game.started || game.over) return;
  const out = []; let dung = 0, chay = 0;
  for (const s of vessels) {
    if (s.d > 300 || s.state === 'xong') continue;
    if (s.state === 'troi') {
      if (s.lau && !s.sneaky) {
        s.state = 'chay'; s.known = true; s.khongDung = true; chay++;
        toast(`Tàu ${s.name} không chấp hành hiệu lệnh dừng, tăng tốc bỏ chạy — dấu hiệu buôn lậu! (Không chấp hành lệnh dừng: phạt 1–3 triệu đồng với tổ chức, điểm a khoản 1 Điều 14 NĐ 169/2026)`, 'bad'); focusCam(s, 2, 8);
      } else { s.hornT = 12; s.known = true; dung++; }
    } else if (s.state === 'chay' && s.d < 120) {
      if (Math.random() < 0.5) stopVessel(s); else toast(`Tàu ${s.name} phớt lờ hiệu lệnh, tiếp tục bỏ chạy!`, 'bad');
    }
  }
  if (dung) out.push(`${dung} tàu dừng máy chờ kiểm tra`);
  const nl = CD.onHorn(); if (nl) out.push(`${nl} tàu lậu khựng lại, lộ trên ra-đa`);
  const ln = LT.onHorn(); if (ln) out.push(`tàu hàng ${ln} giảm máy nhường đường`);
  if (out.length) toast('Còi hiệu lệnh: ' + out.join(', ') + '.', 'info');
  else if (!chay) toast('Còi hiệu lệnh vang xa 300 m — chưa có tàu nào trong tầm.');
}

// ---------- Điều khiển ----------
const ship = { pos: new THREE.Vector3(0, 0, 0), head: 0, v: 0, throttle: 0, rudder: 0, yawRate: 0 }; // đứng yên ở cầu cảng trụ sở cho tới khi bấm Bắt đầu
const fwd = new THREE.Vector3(1, 0, 0);
const keys = {};
let steerTouch = 0, steerActive = false;
const CAMS = ['Bám đuôi', 'Tự do', 'Nóc buồng lái'];
const cam = { mode: 0, yaw: 0.45, pitch: 0.16, dist: innerWidth < innerHeight ? 44 : 30, lastDrag: -10, shake: 0 };
function cycleCam() { cam.mode = (cam.mode + 1) % 3; $('bCam').textContent = CAMS[cam.mode]; }
addEventListener('keydown', e => {
  keys[e.code] = true; startAudio();
  if (e.code === 'KeyC') cycleCam();
  if (e.code === 'KeyH') horn();
  const d = /^Digit([1-5])$/.exec(e.code); if (d) { choice.t = ORDER[+d[1] - 1]; applyChoice(); }
  if (e.code === 'KeyT') toggleWx();
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', e => { keys[e.code] = false; });
$('bCam').onclick = cycleCam;
$('bHorn').onclick = () => { startAudio(); horn(); };
$('bSnd').onclick = () => { soundOn = !soundOn; $('bSnd').classList.toggle('on', soundOn); startAudio(); };
$('bAO').classList.toggle('on', ao.enabled);
$('bAO').onclick = () => { ao.enabled = !ao.enabled; $('bAO').classList.toggle('on', ao.enabled); };
$('bPost').onclick = () => { postOn = !postOn; $('bPost').classList.toggle('on', postOn); grade.uniforms.uAmt.value = postOn ? 1 : 0; applyState(); };

/**
 * Trợ lái (03/12/2026 — chủ game chê "lái hơi khó", ưu tiên iPhone):
 * - tapOn: LÁI CHẠM — chạm (nhấp) một ngón lên mặt biển thì tàu tự quay mũi về đó (ga giữ nguyên); mặc định bật trên màn cảm ứng.
 *   Chạm rồi KÉO thì xoay góc nhìn, không lái (HT yêu cầu 05/12/2026); giữ yên ngón 0,35 s cũng tính là lái.
 * - tapHead: hướng đích của lái chạm (radian) hoặc null; tapping: id ngón tay đang giữ.
 * - follow: mục tiêu TỰ BÁM {kind:'foe'|'tau'|'thung', ref, name} hoặc null; chạm bánh lái/cần ga/A-D là thôi.
 * - holdHead: hướng đang giữ khi nhả lái (không ai lái thì tàu tự giữ hướng).
 * - avoid: lực bẻ lái tránh đá (lọc mượt), warnT: lần cảnh báo gần nhất.
 */
const pilot = { tapOn: isMobile || new URLSearchParams(location.search).get('laicham') === '1', tapHead: null, tapping: null, follow: null, holdHead: null, avoid: 0, warnT: -99, auto: false };
/** Huỷ mọi chế độ lái tự động (gọi khi người chơi tự cầm lái). */
function pilotCancel() { pilot.tapHead = null; pilot.follow = null; pilot.holdHead = null; }
let steerKnob = null, steerPad = null;
// núm bánh lái: có vùng chết 12 % ở giữa, buông tay thì trượt về giữa (CSS transition)
{
  const el = $('steer'), knob = el.querySelector('i'); steerKnob = knob; steerPad = el;
  const DZ = 0.12;
  const set = e => {
    const r = el.getBoundingClientRect(), raw = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2 - 25)));
    steerTouch = Math.abs(raw) < DZ ? 0 : Math.sign(raw) * (Math.abs(raw) - DZ) / (1 - DZ);
    knob.style.left = (50 + raw * 45) + 'px';
  };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); steerActive = true; el.classList.add('drag'); pilotCancel(); startAudio(); set(e); });
  el.addEventListener('pointermove', e => { if (steerActive) set(e); });
  const end = () => { steerActive = false; steerTouch = 0; el.classList.remove('drag'); knob.style.left = '50px'; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
// cần ga (giữ nguyên vị trí khi buông, dưới vạch = lùi)
const THR_MIN = -0.35, THR_TOP = 5, THR_BOT = 115;
const thrY = v => THR_TOP + (1 - (v - THR_MIN) / (1 - THR_MIN)) * (THR_BOT - THR_TOP);
{
  const el = $('thr'), knob = el.querySelector('i'); let on = false;
  el.querySelector('b').style.top = (thrY(0) + 24) + 'px';
  const set = e => { const r = el.getBoundingClientRect(); const y = Math.max(THR_TOP, Math.min(THR_BOT, e.clientY - r.top - 25)); let v = 1 - (y - THR_TOP) / (THR_BOT - THR_TOP); v = THR_MIN + v * (1 - THR_MIN); ship.throttle = Math.abs(v) < 0.05 ? 0 : v; };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); on = true; pilot.follow = null; startAudio(); set(e); });
  el.addEventListener('pointermove', e => { if (on) set(e); });
  el.addEventListener('pointerup', () => (on = false)); el.addEventListener('pointercancel', () => (on = false));
  var thrKnob = knob;
}
// Vòng vàng trên mặt nước đánh dấu điểm vừa chạm khi lái chạm
const tapRing = new THREE.Mesh(new THREE.RingGeometry(3, 4.2, 48), new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
tapRing.rotation.x = -Math.PI / 2; tapRing.renderOrder = 3; scene.add(tapRing); let tapRingT = 9, tapRingS = 1;
const _ray = new THREE.Raycaster(), _ndc = new THREE.Vector2(), _sea = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), _hit = new THREE.Vector3();
/**
 * Lái chạm: đổi điểm chạm trên màn hình thành hướng đích cho tàu (giao tia nhìn với mặt biển y = 0).
 * Chạm lên trời (tia không cắt mặt biển) thì lấy hướng ngang của tia. @param {PointerEvent} e
 */
function tapSteer(e) {
  _ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  _ray.setFromCamera(_ndc, camera);
  let x, z;
  if (_ray.ray.intersectPlane(_sea, _hit) && _hit.distanceTo(camera.position) < 3000) { x = _hit.x; z = _hit.z; }
  else { x = ship.pos.x + _ray.ray.direction.x * 500; z = ship.pos.z + _ray.ray.direction.z * 500; }
  if (Math.hypot(x - ship.pos.x, z - ship.pos.z) < 6) return; // chạm ngay trên tàu: bỏ qua
  // nhấp một lần (không giữ ngón) mà đường thẳng tới điểm bị núi / bờ kè chắn → tự tìm đường vòng tới đó
  if (pilot.tapping === null && Math.hypot(x - ship.pos.x, z - ship.pos.z) < 2500 && !solid(x, z, 8) && !lineFree(ship.pos.x, ship.pos.z, x, z, 8)) {
    const n = routeTo(x, z, 'Điểm đã chạm (vòng tránh)');
    if (n) { tapRing.position.set(x, 0.35, z); tapRingT = 0; tapRingS = Math.min(8, Math.max(1, Math.hypot(x - camera.position.x, z - camera.position.z) / 45)); if (n > 1) toast('Có núi đá / bờ kè chắn — tàu tự chạy vòng tránh.', 'info'); return; }
  }
  pilot.tapHead = Math.atan2(-(z - ship.pos.z), x - ship.pos.x); pilot.follow = null; pilot.holdHead = null;
  tapRing.position.set(x, 0.35, z); tapRingT = 0;
  tapRingS = Math.min(8, Math.max(1, Math.hypot(x - camera.position.x, z - camera.position.z) / 45)); // xa thì vòng to hơn để ngón tay vẫn thấy
}
// vuốt màn hình để xoay góc nhìn, chụm để thu phóng; khi bật LÁI CHẠM thì một ngón = lái, hai ngón = thu phóng
{
  // lái chạm: ngón đặt xuống là "chờ" — nhấc ra không kéo, hoặc giữ yên 0,35 s → lái; kéo quá 12 px → xoay góc nhìn
  const pts = new Map(); let pinch = 0, hold = null;
  const cv = renderer.domElement;
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, drag: false }); startAudio();
    clearTimeout(hold);
    if (pilot.tapOn && game.started && pts.size === 1) { const ev = { clientX: e.clientX, clientY: e.clientY }; hold = setTimeout(() => { const p = pts.get(e.pointerId); if (p && !p.drag && pts.size === 1) { pilot.tapping = e.pointerId; tapSteer(ev); } }, 350); }
    else if (pts.size > 1) pilot.tapping = null;
  });
  cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (!p.drag && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 12) { p.drag = true; if (pilot.tapping !== e.pointerId) clearTimeout(hold); }
    if (pilot.tapping === e.pointerId && pts.size === 1) tapSteer(e);
    else if (pts.size === 1 && (!pilot.tapOn || p.drag)) { cam.yaw -= (e.clientX - p.x) * 0.006; cam.pitch = Math.max(0.02, Math.min(1.2, cam.pitch + (e.clientY - p.y) * 0.004)); cam.lastDrag = performance.now() / 1000; }
    p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) cam.dist = Math.max(12, Math.min(140, cam.dist * pinch / d)); pinch = d; }
  });
  const up = e => {
    const p = pts.get(e.pointerId); clearTimeout(hold);
    if (p && !p.drag && pilot.tapOn && game.started && pts.size === 1 && pilot.tapping !== e.pointerId && e.type === 'pointerup') tapSteer(e); // nhấp nhanh → lái
    pts.delete(e.pointerId); pinch = 0; if (pilot.tapping === e.pointerId) pilot.tapping = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { cam.dist = Math.max(12, Math.min(140, cam.dist * (1 + e.deltaY * 0.001))); }, { passive: true });
}
$('go').onclick = () => { startAudio(); $('wxSlot').appendChild($('wxBox')); game.started = true; game.t0 = performance.now() / 1000; ship.throttle = Math.max(ship.throttle, 0.35); CD.start(game.mode);
  setTimeout(() => toast(game.mode === 'votan' ? 'Chế độ vô tận: vớt thùng để trang bị, hải tặc kéo tới sau 30 giây. Thân tàu yếu thì quay về cầu cảng trụ sở để sửa đầy.' : 'Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!', 'info'), 700); const s = $('start'); s.style.transition = 'opacity .5s'; s.style.opacity = 0; setTimeout(() => s.remove(), 500); };

applyState(); updateEnv();
// Tham số URL dùng khi kiểm thử: ?tt=quang|mua|suong|giong &buoi=dem|binhminh|trua|chieu|hoanghon &vao=1 (tự bấm Bắt đầu)
const QS = new URLSearchParams(location.search);
if (QS.get("chedo") === "votan") game.mode = "votan";
const NHIN = QS.get('nhin'), NHIN_HT = NHIN === 'haitac';   // tham số chơi thử: máy quay nhìn từ sau lưng hải tặc
if (WX[QS.get('tt')]) choice.w = QS.get('tt');
if (TEN_BUOI[QS.get('buoi')]) choice.t = QS.get('buoi');
if (QS.has('tt') || QS.has('buoi')) { applyChoice(0.01); game.storm = game.stormTo; }
// ?gan=0..6 — chỉ để chụp ảnh kiểm thử: đặt tàu HQ cách tàu lạ số đó ~45 m, mũi hướng về phía nó
if (QS.has('gan') && vessels[+QS.get('gan')]) {
  const v = vessels[+QS.get('gan')]; ship.pos.set(v.pos.x - 38, 0, v.pos.z + 22); ship.head = Math.atan2(-(v.pos.z - ship.pos.z), v.pos.x - ship.pos.x); ship.v = 2; ship.throttle = 0.1;
}
// ?gachoi=1 — chỉ để chụp ảnh kiểm thử: đặt tàu đứng ngắm Hòn Gà Chọi
if (QS.get('gachoi') === '1') { ship.pos.set(395, 0, -95); ship.head = Math.atan2(-(GA_CHOI.position.z - ship.pos.z), GA_CHOI.position.x - ship.pos.x); ship.v = 0; ship.throttle = 0; }

// ---------- Vòng lặp ----------
const clock = new THREE.Clock();
const bob = { y: 0, p: 0, r: 0 };
const trail = []; let trailT = 0, lastP = 0, t = 0, first = true;
const camTarget = new THREE.Vector3(), camDesired = new THREE.Vector3();
const qBridge = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.06, -Math.PI / 2, 0, 'YXZ'));
const VMAX = 17;
let fpsAvg = 60;
const gaugeEl = $('gauge');
/** Độ cao sóng tại điểm (lx, lz) theo khung tàu. */
const waveLocal = (lx, lz) => { const c = Math.cos(ship.head), s = Math.sin(ship.head); return waveH(ship.pos.x + lx * c + lz * s, ship.pos.z - lx * s + lz * c, t, S.amp); };

// ---------- Hải chiến Hắc Long (bản 3) — toàn bộ phần mới nằm trong chien-dau.js ----------
const CD = initHaiChien({
  scene, camera, renderer, boat, ship, fwd, shipVel, game, vessels, towers, cam, keys, isMobile, QS,
  waveH: (x, z) => waveH(x, z, t, S.amp), emitW, toast, vesselHull, shadowy, deckY, halfW, sailors: SAILORS,
  getAudio: () => audio, soundOn: () => soundOn, win, gaChoi: GA_CHOI,
  baseDist: () => truSo.dist(ship.pos.x, ship.pos.z), inspect, moBienBan: () => moBienBan(bienBanData()),
  /** Kéo tàu về cầu cảng trụ sở (hồi sinh ở chế độ vô tận). */
  toBase: () => { MC.cancel(); ship.pos.set(BASE.x, 0, BASE.z); ship.head = 0; ship.v = 0; ship.throttle = 0.2; ship.rudder = 0; ship.yawRate = 0; pilotCancel(); },
  onSpot: (o, pri, dur) => focusCam(o, pri, dur), // phát hiện tàu tấn công / tàu lậu bỏ chạy → máy quay xoay về phía nó
});
// Bất ngờ trên vịnh (cá heo, thuyền buồm nâu, tàu du lịch, pháo hoa + cờ) — xem src/bat-ngo.js; gọi thử ?batngo=<tên>
const BN = initBatNgo({
  scene, boat, ship, fwd, game, toast, emitW, waveH: (x, z) => waveH(x, z, t, S.amp), getAudio: () => audio, soundOn: () => soundOn,
  buoi: () => choice.t, QS, CD, towers, renderer, camera, gaChoi: GA_CHOI, isMobile,
});

// Tàu hàng hợp pháp chạy luồng, ống nhòm, bộ đàm trụ sở — src/luong-tau.js (HT duyệt "làm hết" 05/12/2026, mục 5–6)
const LT = createLuong({
  scene, camera, boat, ship, H: { vesselHull, shadowy }, W: (x, z) => waveH(x, z, t, S.amp), towers, toast, uyTin, emitW, game, vessels,
  foes: () => CD.foes, marks: $('marks'), fovFor, isMobile, score: n => { game.score += n; },
});
// Bãi cạn, mắc cạn, tàu cứu hộ — src/mac-can.js (lệnh HT 06/12/2026)
const MC = initMacCan({
  scene, camera, ship, fwd, game, towers, cam, toast, beep, emitW, waveH: (x, z) => waveH(x, z, t, S.amp), kh: CD.kh, uyTin,
  pilotCancel, isMobile, isDead: () => CD.me.dead, onFocus: (o, pri, dur) => focusCam(o, pri, dur),
});

// ---------- Máy quay tự xoay về tàu đáng chú ý ----------
/**
 * Lệnh HT 06/12/2026 (nguyên văn): "phát hiện tàu tấn công mình hoặc tàu lậu bỏ chạy hoặc tàu mục tiêu kiểm tra thì camera
 * tự thay đổi góc quay để tàu đó hiện ra trong tầm nhìn".
 * Cách làm: máy quay vòng ra phía sau tàu ta, đối diện tàu kia (lệch 0,35 rad để thân tàu ta không che), điểm nhìn dịch dần
 * về phía tàu kia; giữ `dur` giây rồi trả về góc thường. Người chơi vuốt xoay máy quay thì huỷ ngay.
 * Mức ưu tiên: 3 tàu tấn công > 2 tàu bỏ chạy > 1 tàu mục tiêu kiểm tra; một tàu chỉ được xoay tới 1 lần mỗi 20 giây.
 */
const camFocus = { o: null, until: 0, pri: 0, k: 0, side: 1, dir: new THREE.Vector3(1, 0, 0), dist: 0, seen: new WeakMap() };
/**
 * Yêu cầu máy quay xoay cho tàu `o` hiện ra trong khung hình.
 * @param {{pos: THREE.Vector3, dead?: boolean, gone?: boolean}} o tàu cần nhìn @param {number} [pri=1] ưu tiên @param {number} [dur=6] giây
 */
function focusCam(o, pri = 1, dur = 6) {
  if (!o || !o.pos || cam.mode === 2 || !game.started || game.over) return;
  const now = performance.now() / 1000;
  if (now - cam.lastDrag < 1.5) return; // người chơi đang tự xoay góc nhìn
  if (now - (camFocus.seen.get(o) ?? -99) < 20) return;
  if (camFocus.o && now < camFocus.until && pri <= camFocus.pri && camFocus.o !== o) return;
  camFocus.seen.set(o, now); camFocus.o = o; camFocus.until = now + dur; camFocus.pri = pri;
  const a = Math.atan2(-(o.pos.z - ship.pos.z), o.pos.x - ship.pos.x);
  camFocus.side = angDiff(cam.yaw, a - ship.head) >= 0 ? 1 : -1; // lệch về phía máy quay đang đứng cho đỡ phải quay xa
}

// ---------- Trợ lái: điều khiển hướng, tự bám mục tiêu, tránh đá ----------
/** Hiệu hai góc, gói về (-π, π]. @param {number} a @param {number} b @returns {number} */
const angDiff = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
/**
 * Bộ điều khiển hướng (tỉ lệ + giảm chấn theo tốc độ quay) — ra lệnh bánh lái để mũi tàu tới `target` mà không lắc qua lại.
 * @param {number} target hướng đích (radian, cùng quy ước ship.head) @returns {number} lệnh bánh lái −1..1
 */
/**
 * Quay đầu gắt (> 50°) mà phía mạn định ngoặt có núi / bờ kè sát (18 m) còn mạn kia trống → ngoặt mạn kia.
 * Sửa lỗi tàu đang đậu cầu cảng quay đầu ngoặt thẳng vào bờ rồi kẹt (05/12/2026).
 * @param {number} want hướng muốn tới (rad) @returns {number} hướng nên ra lệnh
 */
function safeHead(want) {
  const dh = angDiff(want, ship.head); if (Math.abs(dh) < 0.9) return want;
  const sg = Math.sign(dh), side = a => { const h = ship.head + a; return solid(ship.pos.x + Math.cos(h) * 18, ship.pos.z - Math.sin(h) * 18, 3); };
  return side(sg * 0.9) && !side(-sg * 0.9) ? ship.head - sg * 1.2 : want;
}
function headCtl(target) {
  const s = ship.v < -0.3 ? -1 : 1;
  return Math.max(-1, Math.min(1, (angDiff(target, ship.head) * 2.4 - ship.yawRate * 1.6) * s));
}
const FOE_TEN = { xuong: 'Xuồng hải tặc', vutrang: 'Tàu vũ trang', me: 'Tàu mẹ Hắc Long' };
/**
 * Chọn mục tiêu cho nút TỰ BÁM: hải tặc gần nhất (≤ 600 m) → tàu lạ đang làm việc → thùng hàng gần nhất (≤ 500 m).
 * @returns {{kind:'foe'|'tau'|'thung', ref:object, name:string}|null}
 */
/**
 * Đặt tàu tự chạy tới (x, z) theo đường vòng tránh núi đá, bờ kè, cầu cảng (A* trong dia-hinh.js).
 * @param {number} x @param {number} z @param {string} name tên hiện trên nút TỰ BÁM
 * @returns {number} số điểm mốc (0 = không tìm được đường, đã báo)
 */
function routeTo(x, z, name) {
  const path = findPath(ship.pos.x, ship.pos.z, x, z);
  if (!path) { toast('Không tìm được đường biển tới điểm đó.', 'bad'); return 0; }
  pilot.follow = { kind: 'diem', ref: { x, z, path, i: 0 }, name }; pilot.tapHead = null; pilot.holdHead = null;
  return path.length;
}
/** Quãng đường còn lại theo các điểm mốc (m). @param {{x:number,z:number,path?:Array,i?:number}} r */
function pathLen(r) {
  const P = r.path ? r.path.slice(r.i) : [r]; let L = 0, px = ship.pos.x, pz = ship.pos.z;
  for (const q of P) { L += Math.hypot(q.x - px, q.z - pz); px = q.x; pz = q.z; }
  return L;
}
function pickFollow() {
  let best = null, bd = 600;
  for (const f of CD.foes) if (!f.dead && f.d < bd) { bd = f.d; best = { kind: 'foe', ref: f, name: f.ten || FOE_TEN[f.type] || 'Hải tặc' }; }
  if (best) return best;
  // tàu lạ đang làm việc và thùng hàng: lấy cái gần hơn
  const v = game.focus; bd = 500;
  if (v && v.state !== 'xong') { best = { kind: 'tau', ref: v, name: v.known ? `Tàu ${v.name}` : 'Tàu lạ' }; bd = Math.min(bd, v.d); }
  for (const c of CD.vp.crates) { if (c.picked) continue; const d = Math.hypot(c.root.position.x - ship.pos.x, c.root.position.z - ship.pos.z); if (d < bd) { bd = d; best = { kind: 'thung', ref: c, name: (ITEMS[c.id] && ITEMS[c.id].ten) || 'Thùng hàng' }; } }
  return best;
}
/**
 * Một bước TỰ BÁM: quay mũi về mục tiêu, tự chỉnh ga để giữ khoảng cách hợp lý
 * (hải tặc 70 m — tàu mẹ 160 m, vòng quanh khi đã đủ gần; tàu lạ ~24 m và chậm dưới 7 hải lý/giờ để kiểm tra; tàu bỏ chạy: hết ga; thùng: lao qua để vớt).
 * @returns {number|null} lệnh bánh lái, hoặc null khi mục tiêu không còn (chìm, đã kiểm tra, đã vớt)
 */
function followStep() {
  const f = pilot.follow, r = f.ref; let x, z, stand = 0, fast = false;
  if (f.kind === 'foe') { if (r.dead) return null; x = r.pos.x; z = r.pos.z; stand = r.type === 'me' ? 160 : 70; }
  else if (f.kind === 'tau') { if (r.state === 'xong') return null; x = r.pos.x; z = r.pos.z; fast = r.state === 'chay'; stand = 24; }
  else if (f.kind === 'diem') { x = r.x; z = r.z; }
  else { if (r.picked) return null; x = r.root.position.x; z = r.root.position.z; }
  const dx = x - ship.pos.x, dz = z - ship.pos.z, d = Math.hypot(dx, dz);
  if (f.kind === 'diem') { // điểm chọn: đi lần lượt qua các điểm mốc vòng tránh núi/bờ; hết ga khi xa, giảm dần khi gần, tới nơi thì nhả
    if (d < 25) { ship.throttle = 0.15; toast(f.name.includes('hải đồ') ? 'Đã tới điểm chọn trên hải đồ.' : 'Đã tới điểm đã chạm.', 'good'); return null; }
    let wx = x, wz = z;
    const P = r.path;
    if (P) {
      while (r.i < P.length - 1 && (Math.hypot(P[r.i].x - ship.pos.x, P[r.i].z - ship.pos.z) < 15 || lineFree(ship.pos.x, ship.pos.z, P[r.i + 1].x, P[r.i + 1].z, 9))) r.i++;
      wx = P[r.i].x; wz = P[r.i].z;
    }
    const want = Math.atan2(-(wz - ship.pos.z), wx - ship.pos.x), err = Math.abs(angDiff(want, ship.head));
    ship.throttle = Math.max(0.25, Math.min(err > 1 ? 0.45 : 1, pathLen(r) / 120)); // góc ngoặt gắt thì chậm lại cho khỏi văng vào bờ
    return headCtl(safeHead(want));
  }
  let head = Math.atan2(-dz, dx);
  if (f.kind === 'foe' && d < stand) head += Math.PI / 2 * (angDiff(head, ship.head) >= 0 ? -1 : 1); // đủ gần: chạy vòng quanh, súng tự ngắm
  ship.throttle = fast ? 1 : f.kind === 'thung' ? Math.max(0.45, Math.min(1, d / 60)) : Math.max(f.kind === 'tau' ? 0.05 : 0.3, Math.min(1, (d - stand) / 90));
  return headCtl(head);
}
/**
 * Tự né đảo nhẹ: núi đá nằm trong hành lang phía trước (dài 30 m + 4 s chạy) thì cộng thêm lực bẻ lái sang bên kia,
 * lọc mượt để không giật; cảnh báo bằng toast + tiếng bíp, nhiều nhất 6 giây một lần.
 * @param {number} cmd lệnh bánh lái hiện có @param {number} dt @returns {number} lệnh đã cộng lực tránh
 */
function avoidRocks(cmd, dt) {
  const sp = Math.max(0, ship.v); let push = 0;
  if (sp > 1.5) {
    const look = 30 + sp * 4;
    for (const tw of towers) {
      const dx = tw.grp.position.x + tw.ox - ship.pos.x, dz = tw.grp.position.z + tw.oz - ship.pos.z;
      const a = dx * fwd.x + dz * fwd.z; if (a <= 0 || a > look + tw.R) continue;
      const lat = dx * fwd.z - dz * fwd.x, clear = tw.R + (tw.land ? 1 : SH_I * 0.5 + 9); // lat > 0: đá ở mạn trái; bờ kè chỉ né khi lao thẳng vào; núi đá né cả nửa dải bãi cạn
      if (Math.abs(lat) > clear) continue;
      push += (lat >= 0 ? -1 : 1) * (1 - Math.max(0, a - tw.R) / look) * (1 - Math.abs(lat) / clear) * 2.2;
    }
    // đang tự lái theo hướng (lái chạm, giữ hướng, tự bám tàu) mà phía trước là bờ kè trụ sở → bẻ lái dọc theo bờ.
    // Lái tay thì không can thiệp để còn cập cầu cảng sửa tàu.
    if (pilot.auto && !(pilot.follow && pilot.follow.kind === 'diem')) for (const a of [look * 0.35, look * 0.7, look]) {
      const px = ship.pos.x + fwd.x * a, pz = ship.pos.z + fwd.z * a, nh = landHit(px, pz, 6); if (!nh) continue;
      const dx = px - nh[0] * 10 - ship.pos.x, dz = pz - nh[1] * 10 - ship.pos.z, lat = dx * fwd.z - dz * fwd.x;
      push += (lat >= 0 ? -1 : 1) * (1 - a / (look + 1)) * 2.4; break;
    }
  }
  pilot.avoid += (push - pilot.avoid) * (1 - Math.exp(-dt * 4));
  const warn = Math.abs(pilot.avoid) > 0.2;
  steerPad.classList.toggle('warn', warn);
  if (warn && t - pilot.warnT > 6 && game.started) { pilot.warnT = t; toast('Trợ lái: núi đá, bãi cạn phía trước — tự bẻ lái tránh', 'bad'); beep(880, 0.12); setTimeout(() => beep(880, 0.12), 180); }
  return Math.max(-1, Math.min(1, cmd + pilot.avoid));
}
/** Tiếng bíp ngắn (cảnh báo trợ lái). @param {number} f tần số Hz @param {number} dur giây */
function beep(f, dur) {
  if (!audio || !soundOn) return;
  const c = audio.ctx, o = c.createOscillator(), g = c.createGain(), n = c.currentTime;
  o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(0.05, n); g.gain.exponentialRampToValueAtTime(0.001, n + dur);
  o.connect(g).connect(c.destination); o.start(n); o.stop(n + dur + 0.02);
}
// nút TỰ BÁM + công tắc LÁI CHẠM trong menu
{
  const fb = $('bFollow'), tb = $('bTap');
  tb.classList.toggle('on', pilot.tapOn);
  tb.onclick = () => { pilot.tapOn = !pilot.tapOn; tb.classList.toggle('on', pilot.tapOn); toast(pilot.tapOn ? 'Lái chạm: chạm lên mặt biển để quay mũi tàu về đó, kéo ngón để xoay góc nhìn.' : 'Đã tắt lái chạm: vuốt để xoay góc nhìn.', 'info'); };
  fb.onclick = () => {
    if (pilot.follow) { pilot.follow = null; pilot.holdHead = null; return; }
    const p = pickFollow(); if (!p) return;
    pilot.follow = p; pilot.tapHead = null; pilot.holdHead = null; startAudio(); beep(660, 0.08);
  };
  let acc = 0, cand = null;
  /** Cập nhật nút TỰ BÁM 4 lần/giây: chỉ hiện khi có mục tiêu khoá được hoặc đang bám. */
  var updateFollowBtn = dt => {
    acc += dt; if (acc < 0.25) return; acc = 0;
    cand = game.started && !game.over ? pickFollow() : null;
    const on = !!pilot.follow, show = on || !!cand;
    fb.classList.toggle('hide', !show); fb.classList.toggle('on', on);
    const txt = on ? `ĐANG BÁM<small>${pilot.follow.name}</small>` : `TỰ BÁM<small>${cand ? cand.name : ''}</small>`;
    if (fb.innerHTML !== txt) fb.innerHTML = txt;
  };
}

/** Một khung hình. @param {number} [fixed] bước thời gian cố định (giây) — chỉ cầu nối chơi thử dùng để tua. */
function frame(fixed) {
  // mở khoang tang vật (khoang.js) = tạm dừng: bước thời gian gần 0 để mọi thứ đứng yên mà không chia cho 0
  const rawDt = fixed || clock.getDelta(), dt = (document.body.classList.contains('kh-open') || document.body.classList.contains('kt-open')) ? 1e-4 : Math.min(rawDt, 0.05); t += dt;
  fpsAvg += (1 / Math.max(rawDt, 1e-3) - fpsAvg) * 0.05;
  const now = performance.now() / 1000;

  if (tween) {
    tween.t = Math.min(1, tween.t + dt / tween.dur);
    const k = tween.t * tween.t * (3 - 2 * tween.t);
    for (const key in tween.to) { const a = tween.from[key], b = tween.to[key]; S[key] = ['sunCol', 'fog', 'water', 'cshade'].includes(key) ? lerpHex(a, b, k) : a + (b - a) * k; }
    applyState();
    tween.lastEnv += dt;
    if (tween.lastEnv > 0.25 || tween.t >= 1) { updateEnv(); tween.lastEnv = 0; }
    if (tween.t >= 1) tween = null;
  }

  // --- lái ---
  if (keys.KeyW || keys.ArrowUp) ship.throttle = Math.min(1, ship.throttle + dt * 0.7);
  if (keys.KeyS || keys.ArrowDown) ship.throttle = Math.max(THR_MIN, ship.throttle - dt * 0.7);
  // Nguồn lái theo thứ tự ưu tiên: núm/phím (người chơi) → lái chạm → tự bám → giữ hướng; cuối cùng cộng lực tránh đá.
  const kb = ((keys.KeyA || keys.ArrowLeft) ? 1 : 0) - ((keys.KeyD || keys.ArrowRight) ? 1 : 0);
  let cmd = 0; pilot.auto = false;
  if (steerActive || kb) { if (kb) pilotCancel(); cmd = steerActive ? -steerTouch : kb; }
  else if (pilot.tapHead !== null) {
    cmd = headCtl(safeHead(pilot.tapHead)); pilot.auto = true;
    if (pilot.tapping === null && Math.abs(angDiff(pilot.tapHead, ship.head)) < 0.03) { pilot.holdHead = pilot.tapHead; pilot.tapHead = null; }
  } else if (pilot.follow) { const c = followStep(); if (c === null) { pilot.follow = null; pilot.holdHead = null; } else { cmd = c; pilot.auto = true; } }
  else {
    if (pilot.holdHead === null && Math.abs(ship.yawRate) < 0.03) pilot.holdHead = ship.head; // nhả lái: đợi tàu thôi quay rồi giữ hướng đó
    if (pilot.holdHead !== null) cmd = headCtl(pilot.holdHead);
  }
  cmd = avoidRocks(cmd, dt);
  if (Math.abs(pilot.avoid) > 0.06 && !steerActive && !kb) pilot.holdHead = null; // đang né đá: bỏ hướng giữ cũ (không thì ghì ngược), né xong tự giữ hướng mới
  const lai = CD.me.lai;
  ship.rudder += (cmd - ship.rudder) * (1 - Math.exp(-dt * 9 * lai)); // bánh lái đáp ứng nhanh (cũ: 5)
  const thrust = ship.throttle >= 0 ? ship.throttle * 2.4 : ship.throttle * 2.0;
  const vmax = VMAX * CD.me.spd; // bản 3: Động cơ tăng áp nâng tốc độ tối đa thật
  const drag = 2.4 * ship.v * Math.abs(ship.v) / (vmax * vmax) + 0.06 * ship.v;
  ship.v += (thrust - drag) * dt;
  // tốc độ quay: chậm (≤ 6 m/s) nhạy hơn bản cũ ~40 % (0,42 so với 0,3 rad/s), nhanh (≥ 14 m/s) giảm về 0,26 cho ổn định
  const spAbs = Math.abs(ship.v), eff = Math.min(1, spAbs / 2.5) * (ship.v < 0 ? -1 : 1);
  const maxYaw = 0.42 - 0.16 * smooth(6, 14, spAbs);
  const idle = !steerActive && !kb && !pilot.auto;
  ship.yawRate += (ship.rudder * maxYaw * eff * lai - ship.yawRate) * (1 - Math.exp(-dt * (idle ? 4.5 : 3)));
  ship.head += ship.yawRate * dt;
  if (!steerActive) steerKnob.style.left = (50 - Math.max(-1, Math.min(1, ship.rudder)) * 40) + 'px'; // núm hiện bánh lái thật (trợ lái đang bẻ)
  updateFollowBtn(dt);
  tapRingT += dt; hornCd -= dt; $('bHorn').classList.toggle('cd', hornCd > 0); tapRing.material.opacity = Math.max(0, 0.95 - tapRingT * 0.45); tapRing.scale.setScalar(tapRingS * (1 + tapRingT * 0.35));
  fwd.set(Math.cos(ship.head), 0, -Math.sin(ship.head));
  shipVel.copy(fwd).multiplyScalar(ship.v);
  ship.pos.addScaledVector(fwd, ship.v * dt);
  // va chạm đảo: đẩy ra + nảy lại
  for (const tw of towers) {
    const cx = tw.grp.position.x + tw.ox, cz = tw.grp.position.z + tw.oz;
    for (const lx of [9, 0, -10]) {
      const px = ship.pos.x + fwd.x * lx, pz = ship.pos.z + fwd.z * lx, dx = px - cx, dz = pz - cz, d = Math.hypot(dx, dz), pen = tw.R + 3 - d;
      if (pen > 0) {
        ship.pos.x += dx / d * pen; ship.pos.z += dz / d * pen;
        // chỉ nảy lại khi đang lao VÀO bờ/đá; lái quẹt vào kè lúc quay đầu rời bến thì chỉ đẩy ra, không cắt ga (trước đây kẹt cứng ở cầu cảng)
        if ((fwd.x * dx + fwd.z * dz) / d * ship.v < -1) { cam.shake = Math.min(1, Math.abs(ship.v) / 10); ship.v *= -0.25; ship.throttle *= 0.3; }
        break;
      }
    }
  }
  if (pushHull(ship.pos, ship.head, 22, 2.9) && Math.abs(ship.v) > 1) ship.v *= 0.5; // khối đất trụ sở (sân cảng) — không leo lên bờ
  // va chạm phao: phao bị đẩy dạt
  for (const b of buoys) for (const lx of [8, 0, -9]) {
    const px = ship.pos.x + fwd.x * lx, pz = ship.pos.z + fwd.z * lx, dx = b.position.x - px, dz = b.position.z - pz, d = Math.hypot(dx, dz);
    if (d < 3.4 && d > 0.01) { b.position.x += dx / d * (3.4 - d); b.position.z += dz / d * (3.4 - d); ship.v *= 0.985; }
  }
  if (MC.update(dt, t)) { shipVel.set(0, 0, 0); fwd.set(Math.cos(ship.head), 0, -Math.sin(ship.head)); } // mắc cạn: tàu đứng im chờ cứu hộ (mac-can.js)

  // --- tàu nổi theo sóng, ngóc mũi khi tăng tốc, nghiêng vào khúc cua ---
  {
    const hB = waveLocal(8, 0), hS = waveLocal(-9, 0), hP = waveLocal(0, -2.6), hSt = waveLocal(0, 2.6);
    const k = 1 - Math.exp(-dt * 2.5);
    bob.y += ((hB + hS + hP + hSt) / 4 - bob.y) * k;
    bob.p += (Math.atan2(hB - hS, 17) - bob.p) * k;
    bob.r += (-Math.atan2(hSt - hP, 5.2) - bob.r) * k;
    const sp = Math.max(0, ship.v);
    const trim = 0.075 * smooth(1.5, 8, sp) - 0.04 * smooth(8, 16, sp);
    const lean = Math.max(-0.16, Math.min(0.16, ship.yawRate * ship.v * 0.03));
    boat.position.set(ship.pos.x, bob.y - 0.05 - 0.12 * smooth(2, 9, sp) + 0.1 * smooth(9, 16, sp), ship.pos.z);
    boat.rotation.set(bob.r - lean + MC.list, ship.head, bob.p + trim - MC.list * 0.3); // MC.list: mắc cạn thì nghiêng mạn, chúi mũi
    animSailors(dt, t, bob.r - lean);
    boat.updateMatrixWorld();
  }
  const slam = Math.max(0, -(bob.p - lastP) / Math.max(dt, 1e-3)) * 25; lastP = bob.p;

  // --- vệt đường chạy ---
  const sx = ship.pos.x - fwd.x * 11, sz = ship.pos.z - fwd.z * 11;
  trailT += dt;
  if (trailT > 0.35) { trailT = 0; trail.unshift([sx, sz]); if (trail.length > TRN - 1) trail.pop(); }
  {
    const U = oceanMat.uniforms.uTrail.value; let cum = 0, px = sx, pz = sz;
    U[0].set(sx, sz, 0, 0);
    trail.forEach(([x, z], i) => { cum += Math.hypot(x - px, z - pz); px = x; pz = z; U[i + 1].set(x, z, cum, 0); });
    oceanMat.uniforms.uTrailN.value = trail.length + 1;
  }

  radar.rotation.y += dt * 2.4;
  truSo.update(t, S.night, 0.5 + game.storm * 0.8);
  {
    const p = flagGeo.attributes.position, wind = 0.5 + Math.min(1, Math.abs(ship.v) / 12);
    for (let i = 0; i < p.count; i++) {
      const bx = flagBase[i * 3], by = flagBase[i * 3 + 1], d = -bx;
      p.setZ(i, Math.sin(d * 4.2 - t * 9 * wind + by * 1.5) * 0.12 * d);
      p.setX(i, bx + Math.sin(d * 3 - t * 7) * 0.02 * d);
    }
    p.needsUpdate = true; flagGeo.computeVertexNormals();
  }

  // --- bọt: mạnh theo tốc độ ---
  const f = Math.min(1.6, Math.abs(ship.v) / 9);
  const em = (rate, fn) => { let n = rate * dt; while (n > 0) { if (n >= 1 || Math.random() < n) fn(); n -= 1; } };
  for (const s of [1, -1]) {
    em(150 * f * (1 + slam), () => { const x = 6.2 + Math.random() * 3.2, w = halfW(x); emit(x, 0.12, s * w * 1.02, 1 + Math.random(), 1.2 + Math.random() * 2.6 * f, s * (1.5 + Math.random() * 3) * f, 0.6 + Math.random() * 0.5, 0.3 + Math.random() * 0.35, 0.35); });
    em(70 * f, () => { const x = -9 + Math.random() * 14, w = halfW(x); emit(x, 0.05, s * w * 1.05, -0.5, 0.1 + Math.random() * 0.3, s * (0.4 + Math.random() * 1.2), 1.6 + Math.random() * 1.4, 0.45 + Math.random() * 0.5, 0.15); });
  }
  // tia nước mũi tàu: khi chạy nhanh hoặc mũi đập sóng, nước toé cao thành hai cánh
  if (f > 0.7) for (const s of [1, -1]) em(90 * (f - 0.6) * (1 + slam * 2), () => { const x = 8.4 + Math.random() * 1.8, w = halfW(x); emit(x, 0.4, s * w * 1.05, 2 + Math.random() * 2, 3 + Math.random() * 4 * f, s * (3 + Math.random() * 4) * f, 0.7 + Math.random() * 0.5, 0.18 + Math.random() * 0.25, 0.6); });
  // bọt chân vịt sau lái — HT 05/12: hết ga trắng xoá như khói → bớt hạt, tan nhanh, nhỏ hơn
  em(55 * f, () => { const z = (Math.random() * 2 - 1) * 2.4; emit(L0 - 0.2, 0.12, z, -1 - Math.random() * 2, 0.3 + Math.random() * 0.8 * f, z * 0.4 + (Math.random() - 0.5), 1.8 + Math.random() * 1.6, 0.45 + Math.random() * 0.5, 0); });
  for (let i = 0; i < NP; i++) {
    if (pLife[i] >= pMax[i]) { pAlpha[i] = 0; continue; }
    pLife[i] += dt;
    const j = i * 3;
    const fl = waveH(pPos[j], pPos[j + 2], t, S.amp) + 0.04;
    if (pPos[j + 1] > fl) pVel[j + 1] -= 9.8 * dt; else { pPos[j + 1] = fl; pVel[j + 1] = 0; pVel[j] *= 0.96; pVel[j + 2] *= 0.96; }
    pPos[j] += pVel[j] * dt; pPos[j + 1] += pVel[j + 1] * dt; pPos[j + 2] += pVel[j + 2] * dt;
    const fr = pLife[i] / pMax[i];
    pAlpha[i] = Math.min(1, pLife[i] * 8) * (1 - fr) * (1 - fr) * 0.75;
    pSize[i] = pS0[i] * (1 + fr * 1.3);
  }
  pGeo.attributes.position.needsUpdate = pGeo.attributes.aAlpha.needsUpdate = pGeo.attributes.aSize.needsUpdate = true;
  updateSmoke(dt, Math.max(0, Math.abs(ship.throttle)));

  // --- phao nổi + đèn chớp ---
  for (const b of buoys) {
    const x = b.position.x, z = b.position.z;
    b.position.y = waveH(x, z, t, S.amp) - 0.25;
    b.rotation.set((waveH(x, z + 1, t, S.amp) - waveH(x, z - 1, t, S.amp)) * 0.35, 0, -(waveH(x + 1, z, t, S.amp) - waveH(x - 1, z, t, S.amp)) * 0.35);
    const u = b.userData, on = Math.sin(t * 2.2 + u.ph) > 0.75;
    u.lm.color.copy(u.base).multiplyScalar(on ? 1 + S.night * 6 : 0.25);
  }
  // đảo lặp vô tận quanh tàu
  for (const g of islands) {
    if (g.position.x - ship.pos.x > TILE / 2) g.position.x -= TILE; else if (g.position.x - ship.pos.x < -TILE / 2) g.position.x += TILE;
    if (g.position.z - ship.pos.z > TILE / 2) g.position.z -= TILE; else if (g.position.z - ship.pos.z < -TILE / 2) g.position.z += TILE;
  }

  // --- máy quay ---
  if (cam.mode === 2) {
    camera.position.set(0.9, 5.7, 0); boat.localToWorld(camera.position);
    camera.quaternion.copy(boat.quaternion).multiply(qBridge);
  } else {
    // máy quay tự xoay về tàu tấn công / tàu bỏ chạy / tàu mục tiêu kiểm tra (focusCam)
    const fo = camFocus.o;
    let focusing = false;
    if (fo) {
      if (now - cam.lastDrag < 0.3 || now > camFocus.until || fo.dead || fo.gone || cam.mode === 1) camFocus.o = null;
      else {
        const dx = fo.pos.x - ship.pos.x, dz = fo.pos.z - ship.pos.z, d = Math.hypot(dx, dz);
        if (d > 1500) camFocus.o = null;
        else {
          focusing = true; camFocus.dir.set(dx / (d || 1), 0, dz / (d || 1)); camFocus.dist = d;
          const want = Math.atan2(-dz, dx) - ship.head + 0.35 * camFocus.side;
          cam.yaw = angDiff(cam.yaw, 0); cam.yaw += angDiff(want, cam.yaw) * (1 - Math.exp(-dt * 2.4));
        }
      }
    }
    camFocus.k += ((focusing ? 1 : 0) - camFocus.k) * (1 - Math.exp(-dt * 2));
    if (focusing) { /* đang nhìn theo tàu kia */ }
    else if (cam.mode === 1) cam.yaw += dt * 0.12;
    else if (now - cam.lastDrag > 2.5) cam.yaw += (0.45 - cam.yaw) * (1 - Math.exp(-dt * 0.7));
    const phi = ship.head + Math.PI + cam.yaw;
    camTarget.copy(ship.pos).addScaledVector(fwd, 4).setY(3);
    if (camFocus.k > 0.01) camTarget.addScaledVector(camFocus.dir, camFocus.k * Math.min(camFocus.dist * 0.3, 40)); // dịch điểm nhìn về phía tàu kia
    camDesired.set(Math.cos(phi) * Math.cos(cam.pitch), 0, -Math.sin(phi) * Math.cos(cam.pitch)).multiplyScalar(cam.dist).add(ship.pos);
    camDesired.y = Math.max(cam.dist * Math.sin(cam.pitch) + 2.5, waveH(camDesired.x, camDesired.z, t, S.amp) + 1.2);
    const dragging = now - cam.lastDrag < 0.15;
    camera.position.lerp(camDesired, 1 - Math.exp(-dt * (dragging ? 14 : 4)));
    camera.lookAt(camTarget);
    // ?nhin=haitac — chỉ để chơi thử/chụp ảnh: máy quay bám sau lưng hải tặc gần nhất (≤ 300 m), nhìn về phía tàu ta
    if (NHIN_HT) {
      const key = f => f.d - (f.type === 'me' ? 1000 : 0);   // có tàu mẹ thì ưu tiên tàu mẹ
      let f0 = null; for (const f of CD.foes) if (!f.dead && f.d < 400 && (!f0 || key(f) < key(f0))) f0 = f;
      if (f0) {
        _v.set(f0.pos.x - ship.pos.x, 0, f0.pos.z - ship.pos.z).normalize();
        const sd = f0.type === 'me' ? 2.4 : f0.type === 'vutrang' ? 1.5 : 1;   // lùi xa theo cỡ tàu
        // đứng chếch trước mũi hải tặc (phía tàu ta) để thấy mũi sơn đầu lâu đang lao tới
        camera.position.set(f0.pos.x + (-_v.x * 15 + _v.z * 9) * sd, 3.5 * sd, f0.pos.z + (-_v.z * 15 - _v.x * 9) * sd);
        camera.lookAt(f0.pos.x, 1.6 * sd, f0.pos.z);
      }
    }
    // ?nhin=truso | truso2 | tau — chỉ để chụp ảnh kiểm tra: nhìn thẳng trụ sở / chếch từ biển / cận cảnh tàu
    if (NHIN === 'truso') { camera.position.set(-12, 14, 40); camera.lookAt(-12, 14, -70); }
    if (NHIN === 'truso2') { camera.position.set(70, 9, 70); camera.lookAt(-15, 10, -60); }
    if (NHIN === 'tau') { camera.position.set(ship.pos.x + 13, 4.2, ship.pos.z + 17); camera.lookAt(ship.pos.x - 1, 3, ship.pos.z); }
    if (NHIN === 'tau2') { camera.position.set(ship.pos.x - 16, 7, ship.pos.z + 12); camera.lookAt(ship.pos.x, 3, ship.pos.z); }
    if (NHIN === 'buom' && BN.jk.on) { const J = BN.jk, a = J.h + Math.PI / 2 + (window.__goc || 0); camera.position.set(J.x + Math.cos(a) * 34, 6, J.z - Math.sin(a) * 34); camera.lookAt(J.x, 6, J.z); } // ?nhin=buom: ngắm thuyền buồm
  }
  const nhom = LT.camHook(dt); // ống nhòm: đè vị trí + góc nhìn máy quay

  // --- các vật theo tàu/máy quay ---
  ocean.position.set(camera.position.x, 0, camera.position.z);
  const ou = oceanMat.uniforms;
  ou.uTime.value = t; ou.uBoat.value.set(ship.pos.x, ship.pos.z); ou.uFwd.value.set(fwd.x, fwd.z); ou.uSpeed.value = Math.abs(ship.v);
  spot.getWorldPosition(ou.uSpotPos.value);
  spot.target.getWorldPosition(_v); ou.uSpotDir.value.copy(_v).sub(ou.uSpotPos.value).normalize();
  cloudDome.position.copy(camera.position); cloudMat2.uniforms.uTime.value = t;
  sky.position.copy(camera.position);
  stars.position.copy(camera.position);
  sunLight.position.copy(boat.position).addScaledVector(lightDir, 80);
  sunLight.target.position.copy(boat.position);

  // --- bảng đồng hồ + âm thanh ---
  $('spd').textContent = Math.round(Math.abs(ship.v) * 1.944);
  gaugeEl.style.setProperty('--p', Math.min(1, Math.abs(ship.v) / VMAX).toFixed(3));
  const hdg = ((90 - THREE.MathUtils.radToDeg(ship.head)) % 360 + 360) % 360;
  $('hd').textContent = `Hướng ${String(Math.round(hdg)).padStart(3, '0')}° · Ga ${Math.round(ship.throttle * 100)}%`;
  thrKnob.style.top = thrY(ship.throttle) + 'px';
  if (audio) {
    const a = audio, ct = a.ctx.currentTime, thr = Math.abs(ship.throttle);
    const fq = 34 + thr * 62 + Math.abs(ship.v) * 1.6;
    a.o1.frequency.setTargetAtTime(fq, ct, 0.15); a.o2.frequency.setTargetAtTime(fq * 0.502, ct, 0.15);
    a.lp.frequency.setTargetAtTime(220 + thr * 900, ct, 0.2);
    a.ng.gain.setTargetAtTime(Math.min(1, Math.abs(ship.v) / VMAX) * 0.35, ct, 0.3);
    a.master.gain.setTargetAtTime(soundOn ? 0.16 : 0, ct, 0.1);
  }

  gameTick(dt, now);
  CD.update(dt, now, t);
  LT.update(dt, t);
  BN.update(dt, t);
  chotNhan(); // sau khi mọi hệ thống nhãn đã đặt chỗ: chọn ≤ 3 nhãn hiện chữ, còn lại thành chấm
  pMat.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  smokeMat.uniforms.uScale.value = pMat.uniforms.uScale.value;
  grade.uniforms.uTime.value = t % 10;
  // máy quay rung nhẹ (mạnh hơn khi va chạm)
  cam.shake *= Math.exp(-dt * 3);
  const q0 = camera.quaternion.clone(), sh = 1 + cam.shake * 12;
  if (cam.mode !== 2 && !nhom) {
    camera.rotateX((Math.sin(t * 1.7) * 0.0018 + Math.sin(t * 4.3) * 0.0007) * sh + (Math.random() - 0.5) * cam.shake * 0.03);
    camera.rotateY((Math.sin(t * 1.3 + 1) * 0.002 + Math.sin(t * 3.7) * 0.0006) * sh);
    camera.rotateZ(Math.sin(t * 0.9) * 0.003);
  }
  composer.render();
  camera.quaternion.copy(q0);
  if (first) { first = false; $('go').disabled = false; $('go').textContent = 'Bắt đầu lái'; if (QS.get('vao') === '1') $('go').onclick();
    if (QS.get('ket') === '1') { game.tEnd = game.t0 + 386; game.score = 650; game.checked = 7; game.caught = 3; showEnd(); } } // ket=1: chỉ để chụp màn kết quả khi kiểm thử
  if (!fixed) requestAnimationFrame(() => frame());
}
// ---------- Mô hình 3D thật (GLB) thay cho khối dựng bằng mã — nạp nếu có ----------
/**
 * Đọc public/models/manifest.json; mỗi mục dạng "khoá": { "file": "x.glb", "rotY": độ xoay để mũi tàu hướng +x, "yMin": cao độ đáy }.
 * Khoá hỗ trợ: tau-hq (tàu Hải quan, dài 22 m), thuyen-go, tau-hang, xuong-cao-toc (tàu lạ, co theo chiều dài từng tàu),
 * nui-da-1..3 (núi đá, co vào khối mẫu bán kính 1, cao KARST_H rồi theo tỉ lệ từng núi).
 * Không có tệp / tệp lỗi → giữ nguyên mô hình dựng bằng mã, trò chơi không vỡ.
 */
const MODELS_LOADED = [];
const KIND_KEY = { go: 'thuyen-go', hang: 'tau-hang', toc: 'xuong-cao-toc' };
/** Chuẩn hoá mô hình: xoay mũi về +x, co dài theo `len` (hoặc vừa khung bán kính 1 × cao `h`), đặt tâm, hạ đáy xuống `yMin`. */
function fitModel(root, { len, h, rotY = 0, yMin = 0 }) {
  const wrap = new THREE.Group(); root.rotation.y = THREE.MathUtils.degToRad(rotY); wrap.add(root);
  const bb = new THREE.Box3().setFromObject(wrap), sz = bb.getSize(new THREE.Vector3());
  const k = len ? len / Math.max(sz.x, 1e-3) : Math.min(2 / Math.max(sz.x, sz.z, 1e-3), h / Math.max(sz.y, 1e-3));
  root.scale.multiplyScalar(k);
  bb.setFromObject(wrap); const c = bb.getCenter(new THREE.Vector3());
  root.position.x -= c.x; root.position.z -= c.z; root.position.y += yMin - bb.min.y;
  wrap.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return wrap;
}
(async () => {
  let list;
  try { const r = await fetch('./models/manifest.json', { cache: 'no-cache' }); if (!r.ok) return; list = (await r.json()).models || {}; } catch { return; }
  const loader = new GLTFLoader();
  for (const [key, spec] of Object.entries(list)) {
    let gltf;
    try { gltf = await loader.loadAsync('./models/' + spec.file); } catch (e) { console.warn('Không nạp được mô hình', key, '— giữ mô hình dựng bằng mã.'); continue; }
    const src = gltf.scene;
    if (key === 'tau-hq') {
      BOAT_BODY.forEach(o => (o.visible = false));
      boat.add(fitModel(src, { len: LEN, rotY: spec.rotY, yMin: spec.yMin ?? -1.2 }));
    } else if (key.startsWith('nui-da-')) {
      const proto = fitModel(src, { h: KARST_H, rotY: spec.rotY, yMin: -0.05 });
      for (const isl of islands) for (const tw of isl.children) if (tw.userData.model === key) { tw.children.forEach(o => (o.visible = false)); tw.add(proto.clone()); }
    } else {
      const kind = Object.keys(KIND_KEY).find(k => KIND_KEY[k] === key); if (!kind) continue;
      for (const v of vessels) if (v.kind === kind) {
        v.g.children.forEach(o => { if (!o.userData.lamp) o.visible = false; });
        v.g.add(fitModel(src.clone(), { len: v.L, rotY: spec.rotY, yMin: spec.yMin ?? -0.75 }));
      }
    }
    MODELS_LOADED.push(key);
  }
})();

window.__g = { game, vessels, ship, cam, choice, applyChoice, CD, pilot, inspect, bienBanData, moBienBan, LT, BN, routeTo, solid, findPath, MC, camFocus, focusCam, shoalAt,
  // chỉ để kiểm thử: vật thể dưới điểm ảnh (px, py)
  pickAt: (px, py) => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / innerWidth * 2 - 1, -py / innerHeight * 2 + 1), camera);
    const vis = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    return rc.intersectObjects(scene.children, true).filter(h => vis(h.object)).slice(0, 4).map(h => `${h.object.type}:${h.object.geometry && h.object.geometry.type}:${h.object.material && (h.object.material.type + '#' + (h.object.material.color ? h.object.material.color.getHexString() : ''))}:${h.distance.toFixed(0)}:${h.object.parent && h.object.parent.name}:${h.point.x.toFixed(0)},${h.point.y.toFixed(0)},${h.point.z.toFixed(0)}`); } }; // để kiểm thử tự động
/** Cầu nối chỉ dùng cho cửa sổ chơi thử OhMyGame: đọc nhanh trạng thái, không ảnh hưởng lối chơi. */
globalThis.__OHMYGAME_PLAYTEST__ = {
  snapshot: () => ({ buoi: choice.t, thoiTiet: choice.w, started: !!game.started, over: !!game.over, caught: game.caught, checked: game.checked, score: game.score,
    speedKn: Math.round(Math.abs(ship.v) * 1.944), pos: [Math.round(ship.pos.x), Math.round(ship.pos.z)], models: MODELS_LOADED.slice(),
    pixelRatio: renderer.getPixelRatio(), ao: ao.enabled, fps: Math.round(fpsAvg), hc: CD.snap(), bn: BN.snap(),
    lai: { tap: pilot.tapOn, theo: pilot.follow ? pilot.follow.name : '', giu: pilot.holdHead !== null, ne: Math.round(pilot.avoid * 100) / 100, banhLai: Math.round(ship.rudder * 100) / 100 } }),
  /** Tua trò chơi `ms` mili-giây theo bước 1/30 giây (cửa sổ chơi thử không chạy khung hình khi đứng chờ). */
  step: ms => { game.perf.acc = -1e9; for (let k = 0; k < Math.round(ms / 33.3); k++) frame(1 / 30); clock.getDelta(); game.perf.acc = 0; game.perf.n = 0; }, // không tính vào bộ tự hạ chất lượng
};
frame();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.fov = fovFor(); camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); nanPass.uniforms.uPx.value.set(1 / innerWidth, 1 / innerHeight); grade.uniforms.uPx.value.set(1 / innerWidth, 1 / innerHeight);
});
