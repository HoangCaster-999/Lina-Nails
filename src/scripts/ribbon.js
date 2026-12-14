// Goldband: ein echtes, verdrehtes 3D-Band mit metallischer Spiegelung (WebGL, ohne Bibliothek).
// Rendert nur, solange es sichtbar ist. Ohne WebGL bleibt die Fläche einfach leer.
// Punkte: [x, y, halbe Breite, Verdrehung] – x/y relativ zur Fläche, Breite relativ zur kürzeren Seite.
const SHAPES = {
  hero: {
    wide: [[-0.06, 0.40, 0.03, 0.5], [0.10, 0.515, 0.046, 1.0], [0.32, 0.50, 0.05, 2.0], [0.54, 0.545, 0.055, 3.1], [0.75, 0.70, 0.06, 3.9], [0.93, 0.60, 0.05, 5.2], [0.962, 0.34, 0.042, 6.3], [1.06, 0.12, 0.03, 7.0]],
    tall: [[-0.12, 0.50, 0.04, 0.3], [0.2, 0.555, 0.055, 1.3], [0.55, 0.50, 0.06, 2.6], [0.88, 0.585, 0.06, 3.7], [1.14, 0.48, 0.04, 4.8]],
  },
  booking: {
    wide: [[-0.05, 0.80, 0.03, 0.3], [0.12, 0.90, 0.05, 1.2], [0.31, 0.80, 0.05, 2.6], [0.415, 0.46, 0.045, 3.6], [0.56, 0.14, 0.05, 4.7], [0.80, 0.155, 0.05, 5.9], [1.05, 0.04, 0.03, 7.0]],
    tall: [[-0.1, 0.33, 0.04, 0.3], [0.3, 0.375, 0.055, 1.5], [0.7, 0.345, 0.055, 2.8], [1.12, 0.39, 0.035, 4.2]],
  },
};

const VS = `attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform vec2 r;varying vec3 N;varying vec2 U;
void main(){N=n;U=uv;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,-p.z/4000.,1.);}`;
const FS = `precision mediump float;varying vec3 N;varying vec2 U;uniform float prog,shift;
void main(){
  if(U.x>prog)discard;
  vec3 n=normalize(N);if(n.z<0.)n=-n;
  vec3 R=reflect(vec3(0.,0.,-1.),n);
  float s=R.x*.75-R.y*.95+U.y*.16+shift;
  float a=.5+.5*sin(s*3.1+.6),b=.5+.5*sin(s*8.3+1.9);
  vec3 deep=vec3(.50,.335,.16),mid=vec3(.70,.515,.265),gold=vec3(.90,.755,.49),hi=vec3(.985,.945,.83);
  vec3 c=mix(deep,mid,smoothstep(.02,.45,a));
  c=mix(c,gold,smoothstep(.4,.85,a)*(.65+.35*b));
  c=mix(c,hi,pow(a*(.55+.45*b),9.)*.95);
  c*=.86+.14*smoothstep(0.,.5,abs(n.z));
  c+=(sin(U.y*70.)*sin(U.y*31.+2.))*.006;
  c*=1.-.28*pow(abs(U.y),7.);
  float e=smoothstep(0.,.012,prog-U.x);
  gl_FragColor=vec4(c*e,e);
}`;

const SEG = 320;
const spline = (pts, t) => {
  const n = pts.length - 1, f = Math.min(t * n, n - 1e-6), i = Math.floor(f), u = f - i;
  const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[i + 1], d = pts[Math.min(i + 2, n)];
  return b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u));
};

export function createRibbon(canvas, reduced) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  // Verliert der Browser den Grafikkontext, würde die Fläche sonst deckend weiß über dem Inhalt liegen
  canvas.addEventListener('webglcontextlost', () => (canvas.style.display = 'none'));
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const data = new Float32Array((SEG + 1) * 2 * 8);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  [['p', 3, 0], ['n', 3, 12], ['uv', 2, 24]].forEach(([name, size, off]) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, off);
  });
  const U = (n) => gl.getUniformLocation(prog, n), uR = U('r'), uP = U('prog'), uS = U('shift');
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const shape = SHAPES[canvas.dataset.ribbon];
  const state = { progress: reduced ? 1 : 0, scroll: 0 };
  let w = 0, h = 0, raf = 0, visible = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 860 ? 1.5 : 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(0);
  };

  function draw(ms) {
    if (!w || !h) return;
    const T = reduced ? 0 : ms / 1000, pts = w / h > 0.95 ? shape.wide : shape.tall, unit = Math.min(w, h);
    const C = [];
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG, s = spline(pts, t);
      C.push([s[0] * w, (s[1] + Math.sin(t * 7 + T * 0.45) * 0.006) * h, s[2] * unit * (1 + 0.1 * Math.sin(t * 9 + 1)), s[3] + 0.16 * Math.sin(T * 0.5 + t * 6) + state.scroll * 1.1]);
    }
    let o = 0;
    for (let i = 0; i <= SEG; i++) {
      const a = C[Math.max(i - 1, 0)], b = C[Math.min(i + 1, SEG)], c = C[i];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const cs = Math.cos(c[3]), sn = Math.sin(c[3]);
      // Breitenvektor B = Nₛ·cos + Z·sin, Flächennormale N = –Nₛ·sin + Z·cos
      const bx = -ty * cs, by = tx * cs, bz = sn, nx = ty * sn, ny = -tx * sn, nz = cs;
      for (const v of [-1, 1]) {
        const curve = v * 0.34; // leichte Wölbung → weicher Glanzverlauf über die Breite
        data.set([c[0] + bx * c[2] * v, c[1] + by * c[2] * v, bz * c[2] * v, nx + bx * curve, ny + by * curve, nz + bz * curve, i / SEG, v], o);
        o += 8;
      }
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(uR, w, h); gl.uniform1f(uP, state.progress); gl.uniform1f(uS, state.scroll * 0.6);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
  }
  const loop = (ms) => { draw(ms); raf = visible ? requestAnimationFrame(loop) : 0; };

  new ResizeObserver(resize).observe(canvas);
  if (!reduced) new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(canvas);
  return state;
}
