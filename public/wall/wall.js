// The portfolio's globe wall (work.highlevel.mk), on its own: the same maths,
// the same shader and the same slow west-to-east turn, without the story scenes.
import {
  BoxGeometry, DataTexture, Group, LinearMipmapLinearFilter, Mesh, PerspectiveCamera,
  Scene, ShaderMaterial, SRGBColorSpace, Texture, WebGLRenderer,
} from './lib/three.module.min.js';

const FILES = [
  'melisa-1', 'inntrack-1', 'popoff-1', 'trace-1', 'petal-1', 'yourbrand-1', 'vents-1',
  'dashboard-1', 'halde-1', 'vault-1', 'arca-1', 'tallyline-1', 'motion-1', 'melisa-2',
  'inntrack-2', 'popoff-2', 'trace-2', 'petal-2', 'yourbrand-2', 'vents-2', 'dashboard-2',
  'vault-2', 'arca-2', 'tallyline-2', 'motion-2', 'inntrack-3', 'popoff-3', 'trace-3',
];
const COLS = 7;
const ROWS = 4;
const SPIN = .085; // columns per second, like the portfolio
const PLATES = 88;

const vertexShader = /* glsl */ `
  varying vec2 faceUV;
  varying float front;
  void main() {
    faceUV = uv;
    front = normal.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D image;
  uniform float exposure;
  uniform float hasImage;
  varying vec2 faceUV;
  varying float front;
  void main() {
    if (front < 0.5) {
      gl_FragColor = vec4(vec3(0.113) * (0.50 + exposure * 0.50), 1.0);
    } else {
      vec3 paper = mix(vec3(0.023), texture2D(image, faceUV).rgb, hasImage);
      vec2 margin = min(faceUV, 1.0 - faceUV);
      vec2 px = max(fwidth(faceUV), vec2(0.0001));
      float hairline = 1.0 - smoothstep(0.25, 1.55, min(margin.x / px.x, margin.y / px.y));
      vec3 face = mix(paper * exposure, vec3(0.51) * (0.27 + exposure * 0.59), hairline * 0.68);
      gl_FragColor = vec4(face, 1.0);
    }
    #include <colorspace_fragment>
  }
`;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const wrap = (v, n) => (v % n + n) % n;
function smooth(start, end, value) {
  const x = clamp((value - start) / (end - start));
  return x * x * (3 - 2 * x);
}

export function mountWall(canvas, { base = '/wall/', still = false, onReady } = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x080808, 1); // opaque, so the still underneath never shows through
  const camera = new PerspectiveCamera(43, 1, .1, 45);
  camera.position.z = 12;
  const scene = new Scene();
  const group = new Group();
  scene.add(group);
  const geometry = new BoxGeometry(1, 1, 1);
  geometry.clearGroups();
  const blank = new DataTexture(new Uint8Array([20, 20, 20, 255]), 1, 1);
  blank.needsUpdate = true;

  const plates = Array.from({ length: PLATES }, () => {
    const material = new ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: { image: { value: blank }, exposure: { value: 1 }, hasImage: { value: 0 } },
    });
    const mesh = new Mesh(geometry, material);
    mesh.rotation.order = 'YXZ';
    mesh.visible = false;
    group.add(mesh);
    return { mesh, uniforms: material.uniforms };
  });

  // Screens decode off the main thread and go to the GPU one per frame.
  const textures = new Array(FILES.length).fill(null);
  const ready = [];
  let loaded = 0;
  let closed = false;
  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  FILES.forEach((name, index) => {
    fetch(base + 'shots/' + name + '.webp')
      .then(r => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then(blob => createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))
      .then(bitmap => (closed ? bitmap.close() : ready.push({ index, bitmap })))
      .catch(() => { loaded++; });
  });
  function upload() {
    const job = ready.shift();
    if (!job) return;
    const texture = new Texture(job.bitmap);
    texture.flipY = false;
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.anisotropy = anisotropy;
    texture.needsUpdate = true;
    renderer.initTexture(texture);
    job.bitmap.close();
    textures[job.index] = texture;
    if (++loaded === FILES.length) onReady?.();
  }

  let width = 1, height = 1, mobile = false;
  function resize() {
    const box = canvas.getBoundingClientRect();
    width = Math.max(1, box.width);
    height = Math.max(1, box.height);
    mobile = width < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  let pan = 0;
  function layout() {
    const fullWidth = mobile ? clamp(width * .64, 185, 260) : clamp(width * .235, 270, 380);
    const unit = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360) / height;
    const outline = Math.max(width * .53, height * .64) * unit;
    const outline2 = outline * outline;
    const radius = (24 * outline2 + Math.sqrt(576 * outline2 * outline2 + 82944 * outline2)) / 288;
    const horizon = Math.acos(radius / (radius + camera.position.z));
    const colPitch = fullWidth + 14;
    const rowPitch = fullWidth * .625 + 14;
    const turn = colPitch * unit / radius;
    const tilt = rowPitch * unit / radius;
    const rows = Math.min(8, Math.ceil(height / rowPitch) + 2);
    const cols = Math.min(Math.floor(PLATES / rows), Math.ceil(horizon * 2 / turn) + 2);
    const panY = .5;
    const originCol = Math.floor(pan) - Math.floor((cols - 1) / 2);
    const originRow = Math.floor(panY) - Math.floor((rows - 1) / 2);
    for (let i = 0; i < PLATES; i++) {
      const plate = plates[i];
      const mesh = plate.mesh;
      mesh.visible = i < cols * rows;
      if (!mesh.visible) continue;
      const col = originCol + wrap(i % cols - originCol, cols);
      const row = originRow + wrap(Math.floor(i / cols) - originRow, rows);
      const index = wrap(row, ROWS) * COLS + wrap(col, COLS);
      const longitude = (col - pan) * turn;
      const latitude = (panY - row) * tilt;
      const facing = Math.cos(latitude) * Math.cos(longitude);
      const light = smooth(Math.cos(horizon) - .02, 1, facing);
      if (light <= 0) { mesh.visible = false; continue; }
      const w = fullWidth * unit * Math.cos(latitude);
      mesh.position.set(radius * Math.cos(latitude) * Math.sin(longitude), radius * Math.sin(latitude), radius * facing - radius);
      mesh.rotation.set(-latitude, longitude, 0);
      mesh.scale.set(w, fullWidth * .625 * unit, Math.min(.073, w * .06));
      const texture = textures[index];
      plate.uniforms.image.value = texture || blank;
      plate.uniforms.hasImage.value = texture ? 1 : 0;
      plate.uniforms.exposure.value = .10 + .72 * light;
    }
  }

  let running = false, frame = 0, last = 0;
  function tick(now) {
    frame = 0;
    const dt = last ? Math.min(.1, (now - last) / 1000) : 0;
    last = now;
    upload();
    if (!still) pan -= SPIN * dt;
    layout();
    renderer.render(scene, camera);
    if (running || ready.length) frame = requestAnimationFrame(tick);
  }

  return {
    start() {
      if (running) return;
      running = true;
      last = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
    },
    dispose() {
      closed = true;
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const job of ready) job.bitmap.close();
      for (const t of textures) t?.dispose();
      for (const p of plates) p.mesh.material.dispose();
      geometry.dispose();
      blank.dispose();
      renderer.dispose();
    },
  };
}
