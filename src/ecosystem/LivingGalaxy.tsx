'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import shape from './galaxy-shape.json';

type Disk = { angle: number; tilt: number; size: number };

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
/**
 * Two galaxies from one painted spiral: the large one, and a smaller one in its heart that leans the
 * other way and turns in the opposite direction. `turning` lets inner parts run ahead of outer ones;
 * two copies fade into each other so the arms never wind up. Keep in step with the still in scripts/galaxy.mjs.
 */
const FRAGMENT = `precision highp float;
uniform sampler2D disk; uniform vec2 res; uniform float t; uniform vec3 outer, inner;
const float SPAN=${shape.span.toFixed(3)};
vec2 plane(vec2 p, vec3 g){ float c=cos(g.x), s=sin(g.x); return vec2(p.x*c+p.y*s, (-p.x*s+p.y*c)/g.y)/g.z; }
vec3 face(vec2 p, float a){ float c=cos(a), s=sin(a); p=vec2(p.x*c-p.y*s, p.x*s+p.y*c);
  return texture2D(disk, p/SPAN*.5+.5).rgb*step(length(p),SPAN*.99); }
vec3 turning(vec2 p, float spin, float shear, float period){ float q=length(p), f=fract(t/period+.5), g=fract(f+.5), w=1.-abs(2.*f-1.);
  float k=shear/(q+.3); return face(p,-(spin*t+(f-.5)*k))*w+face(p,-(spin*t+(g-.5)*k))*(1.-w); }
void main(){
  vec2 px=vec2(gl_FragCoord.x, res.y-gl_FragCoord.y)/res*vec2(${shape.width}.,${shape.height}.);
  vec2 p=(px-vec2(${shape.width / 2}.,${shape.height / 2}.))/${shape.radius}.;
  vec2 o=plane(p,outer), i=plane(p,inner); float oq=length(o), iq=length(i);
  float pocket=(1.-.93*exp(-iq*iq*1.5))*smoothstep(.05,.36,oq);
  float wave=1.+.16*sin(oq*9.-t*.55+atan(o.y,o.x)*2.);
  vec3 c=turning(o,.0165,.42,84.)*pocket*wave+.12*exp(-oq*3.2)*vec3(.32,.5,.8);
  vec3 n=turning(i,-.062,.5,46.); float beat=1.+.1*sin(t*.7)+.05*sin(t*1.9);
  c+=dot(n,vec3(.3333))*1.25*mix(vec3(1.5,1.16,.72),vec3(.36,1.3,1.36),smoothstep(.12,.62,iq))*(1.+.12*sin(iq*8.+t*.8));
  c+=(1.15*exp(-iq/.1)+.3*exp(-iq/.3))*vec3(1.,.84,.58)*beat;
  vec2 e=(px/vec2(${shape.width}.,${shape.height}.)-.5)*2.; c*=1.-smoothstep(.8,1.,length(e));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(c,1.);
}`;

/** Compiles the scene, or returns null when WebGL is missing so the still image stays. */
function makeScene(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const at = (name: string) => gl.getUniformLocation(program, name);
  for (const [name, g] of [['outer', shape.outer], ['inner', shape.inner]] as const) gl.uniform3f(at(name), g.angle, g.tilt, g.size);
  const res = at('res'), time = at('t');
  return {
    draw(t: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(res, canvas.width, canvas.height);
      gl.uniform1f(time, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

type Star = { r: number; a: number; size: number; light: number; beat: number; colour: string; disk: Disk | null; turn: number };

/** The same stars on every visit. Some orbit the large galaxy, some the small one, the rest are far behind. */
function makeStars(): Star[] {
  let seed = 77;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 760 }, (_, i) => {
    const disk = i < 430 ? shape.outer : i < 590 ? shape.inner : null;
    const r = disk ? 0.12 + 0.85 * Math.pow(rand(), 0.8) : rand();
    return {
      r, a: rand() * Math.PI * 2, size: 0.5 + Math.pow(rand(), 6) * (disk === shape.inner ? 0.6 : 1.1), light: 0.35 + rand() * 0.65, beat: rand() * 6.28, disk,
      turn: disk === shape.inner ? -1 / 110 : 1 / 380,
      colour: disk === shape.inner ? (rand() < 0.5 ? '#a8f4f2' : '#ffe9c4') : rand() < 0.12 ? '#35d9dd' : '#d5ecff',
    };
  });
}

/**
 * The home hero's sky. The still image shows first; the moving version replaces it once loaded.
 * Nothing moves for visitors who ask for reduced motion or data saving, when the hero is off
 * screen, or in a background tab.
 */
export default function LivingGalaxy({ pauseLabel, playLabel, children }: { pauseLabel: string; playLabel: string; children: React.ReactNode }) {
  const skyRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const refresh = useRef(() => {});
  const playingRef = useRef(true);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowed(!reduce.matches && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
    update();
    reduce.addEventListener('change', update);
    return () => reduce.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const sky = skyRef.current, canvas = starsRef.current, ctx = canvas?.getContext('2d');
    if (!allowed || !sky || !canvas || !ctx) return;
    const stars = makeStars();
    let scene: ReturnType<typeof makeScene> = null, frame = 0, last = 0, visible = true, gone = false;

    const draw = () => {
      const t = clock.current, scale = canvas.width / shape.width, dot = Math.max(1, canvas.width / 1100);
      scene?.draw(t);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        let x: number, y: number, edge = 1;
        if (s.disk) {
          const a = s.a + (t * 2 * Math.PI * s.turn) / s.r, reach = s.r * shape.radius * s.disk.size;
          const u = reach * Math.cos(a), v = reach * Math.sin(a) * s.disk.tilt, c = Math.cos(s.disk.angle), n = Math.sin(s.disk.angle);
          x = shape.width / 2 + u * c - v * n;
          y = shape.height / 2 + u * n + v * c;
          edge = Math.min(1, (1 - s.r) * 5);
        } else {
          x = s.r * shape.width;
          y = (s.a / (Math.PI * 2)) * shape.height;
        }
        ctx.globalAlpha = s.light * (0.7 + 0.3 * Math.sin(t * 0.9 + s.beat)) * edge;
        ctx.fillStyle = s.colour;
        ctx.beginPath();
        ctx.arc(x * scale, y * scale, s.size * dot, 0, 7);
        ctx.fill();
      }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return; // about 30 frames a second is plenty at this speed
      clock.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (playingRef.current && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    refresh.current = run;
    const resize = new ResizeObserver(() => {
      const width = canvas.clientWidth, height = canvas.clientHeight, ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      // The clouds are soft, so the GPU never paints more than about a million pixels.
      const soft = Math.min(1, 1200 / width);
      sky.width = Math.round(width * soft);
      sky.height = Math.round(height * soft);
      draw();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    seen.observe(canvas);
    document.addEventListener('visibilitychange', run);

    const image = new Image();
    image.src = `/brand/galaxy-disk-${innerWidth < 768 ? 768 : 1536}.webp`;
    image.decode().then(() => {
      if (gone) return;
      scene = makeScene(sky, image);
      if (scene) { draw(); setLive(true); }
    }).catch(() => {}); // the still image and the moving stars remain
    const lost = () => { scene = null; setLive(false); };
    sky.addEventListener('webglcontextlost', lost);
    run();
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', run);
      sky.removeEventListener('webglcontextlost', lost);
    };
  }, [allowed]);

  const toggle = () => {
    playingRef.current = !playing;
    setPlaying(!playing);
    refresh.current();
  };

  return (
    <>
      <div aria-hidden className="galaxy-art" data-live={allowed && live}>
        {children}
        {allowed && <canvas ref={skyRef} className="galaxy-sky absolute inset-0 size-full" />}
        {allowed && <canvas ref={starsRef} className="absolute inset-0 size-full" />}
      </div>
      {allowed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? pauseLabel : playLabel}
          title={playing ? pauseLabel : playLabel}
          className="absolute bottom-3 left-3 z-20 flex size-11 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white sm:left-5"
        >
          {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
        </button>
      )}
    </>
  );
}
