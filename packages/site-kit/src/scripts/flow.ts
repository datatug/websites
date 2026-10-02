/**
 * The DataTug "living water" gradient: a small WebGL fragment shader that flows
 * four palette colours across a <canvas data-flow>. It is the brand signature,
 * so it is built to be cheap and polite:
 *
 *  - renders at a fraction of the CSS size (the gradient has no hard edges);
 *  - runs only while the canvas is on screen and the tab is visible;
 *  - draws one still frame and stops under prefers-reduced-motion;
 *  - colours come from CSS custom properties (--flow-0..3) on the canvas, so the
 *    light/dark theme recolours it with no second code path;
 *  - without WebGL the canvas keeps its CSS background (a static gradient).
 */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;
uniform float t;uniform vec2 r;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 p=uv;p.x*=r.x/r.y*.55;
  float a=sin(p.x*1.6+t*.21+sin(p.y*2.4-t*.17)*1.25);
  float b=sin(p.y*2.7-t*.15+sin(p.x*1.25+t*.12)*1.7);
  float c=sin((p.x+p.y)*1.8+t*.19+a*.9);
  vec3 col=mix(c0,c1,smoothstep(-1.,1.,a));
  col=mix(col,c2,smoothstep(-.55,1.,b)*.8);
  col=mix(col,c3,smoothstep(.15,1.,c)*.65);
  float silk=sin((p.y*.6+p.x*.9+a*.35+b*.25)*46.)*.5+.5;
  col+=(silk-.5)*.018;
  gl_FragColor=vec4(col,1.);
}`;

const hex = (v: string): [number, number, number] => {
  const m = v.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return [0.1, 0.7, 0.7];
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uT = u('t'), uR = u('r'), uC = [u('c0'), u('c1'), u('c2'), u('c3')];

  const colours = () => {
    const cs = getComputedStyle(canvas);
    uC.forEach((c, i) => gl.uniform3fv(c, hex(cs.getPropertyValue(`--flow-${i}`))));
  };
  const size = () => {
    const scale = 0.5;
    const w = Math.max(2, Math.round(canvas.clientWidth * scale));
    const h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uR, w, h);
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seed = Number(canvas.dataset.flowSeed ?? 14);
  let visible = false, raf = 0, t0 = performance.now();
  const frame = (now: number) => {
    raf = 0;
    gl.uniform1f(uT, seed + (still ? 0 : (now - t0) / 1000));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (visible && !still && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  colours();
  size();
  canvas.dataset.flowReady = 'true';
  new ResizeObserver(() => { size(); kick(); }).observe(canvas);
  new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); if (visible) kick(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) kick(); });
  window.addEventListener('dt-theme-change', () => { colours(); kick(); });
  kick();
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-flow]').forEach(start);

export {};
