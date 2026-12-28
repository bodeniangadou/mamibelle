/** Les dames de l'ouverture, sans décor ni cadre. Une seule vidéo les contient toutes :
    la rangée du haut porte les images, celle du bas leur découpe (blanc = la dame, noir = rien). */
const CASE = { l: 400, h: 704, sol: 694 }; // taille d'une case, et ligne du sol dans la case

export type Podium = {
  devant: (i: number) => void; tirer: (dx: number) => void; lacher: () => void;
  regard: (x: number, y: number) => void; marche: (oui: boolean) => void; stop: () => void;
};
type Place = { x: number; sol: number; h: number };

const SOMMETS = `attribute vec2 p; uniform vec4 r; uniform vec2 e; uniform float n, i; varying vec2 u; varying float v;
void main(){ vec2 q = r.xy + p * r.zw; u = vec2((i + p.x) / n, p.y * .5); v = p.y; gl_Position = vec4(q.x / e.x * 2. - 1., 1. - q.y / e.y * 2., 0, 1); }`;
const PIXELS = `precision mediump float; uniform sampler2D t; uniform float a, l, m; varying vec2 u; varying float v;
void main(){ float d = smoothstep(.06, .94, texture2D(t, u + vec2(0, .5)).r) * a * step(.008, v) * step(v, .997); if (m > .5) d *= max(0., (v - .7) / .3) * .3;
gl_FragColor = vec4(texture2D(t, u).rgb * l * d, d); }`;

/** Où se tient une dame : d = 0 devant, ±1 à côté, ±2 aux bouts. */
export function place(d: number, L: number, H: number): Place {
  const etroit = L < 861 || L < H, k = Math.abs(d), g = Math.sign(d);
  const entre = (a: number, b: number, c: number) => (k < 1 ? a + (b - a) * k : b + (c - b) * (k - 1));
  const h0 = etroit ? Math.min(H - 34, L * 1.12) : Math.min(H - 48, L * 0.46);
  const pas = etroit ? [0, 0.27, 0.41] : [0, 0.2, 0.385];
  return {
    x: L / 2 + g * entre(pas[0], pas[1], pas[2]) * L,
    h: h0 * entre(1, etroit ? 0.7 : 0.82, etroit ? 0.52 : 0.68),
    sol: H - (etroit ? 24 : 38) - h0 * entre(0, etroit ? 0.07 : 0.035, etroit ? 0.15 : 0.065),
  };
}

export function podium(c: HTMLCanvasElement, film: HTMLVideoElement, image: HTMLImageElement, n: number): Podium | null {
  const gl = c.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) return null;
  const pg = gl.createProgram()!;
  for (const [t, s] of [[gl.VERTEX_SHADER, SOMMETS], [gl.FRAGMENT_SHADER, PIXELS]] as const) {
    const o = gl.createShader(t)!;
    gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(pg, o);
  }
  gl.linkProgram(pg);
  if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return null;
  gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pg, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(pg, "p"), 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(["r", "e", "n", "i", "a", "l", "m"].map((k) => [k, gl.getUniformLocation(pg, k)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform1f(U.n, n);

  let cible = 0, pos = 0, tire = 0, tenu = false, L = 1, H = 1, rx = 0, ry = 0, sx = 0, sy = 0;
  let pret = false, tps = -1, debut = 0, av = 0, id = 0, actif = true;
  const lum = Array.from({ length: n }, (_, i) => (i ? 0.6 : 1));
  const tour = (d: number) => ((((d + n / 2) % n) + n) % n) - n / 2; // toujours par le plus court chemin

  const taille = () => {
    L = c.clientWidth; H = c.clientHeight;
    const k = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.round(L * k); c.height = Math.round(H * k);
    gl.viewport(0, 0, c.width, c.height); gl.uniform2f(U.e, L, H);
  };
  const ro = new ResizeObserver(taille); ro.observe(c); taille();

  const image1 = () => { if (tps < 0 && image.naturalWidth) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); pret = true; } };
  if (image.complete) image1(); else image.addEventListener("load", image1);

  const dessine = (t: number) => {
    id = requestAnimationFrame(dessine);
    if (film.readyState > 1 && film.currentTime !== tps && film.currentTime > 0) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, film);
      tps = film.currentTime; pret = true;
    }
    if (!pret) return;
    debut ||= t;
    const dt = Math.min(0.05, (t - av) / 1000); av = t;
    if (!tenu) { tire *= Math.exp(-dt * 7); pos += tour(cible - pos) * (1 - Math.exp(-dt * 4.2)); }
    sx += (rx - sx) * (1 - Math.exp(-dt * 4)); sy += (ry - sy) * (1 - Math.exp(-dt * 4));
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const rang = Array.from({ length: n }, (_, i) => ({ i, d: tour(i - pos + tire) })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
    for (const { i, d } of rang) {
      const k = Math.abs(d), p = place(Math.max(-2, Math.min(2, d)), L, H);
      // L'arrivée : celle du milieu d'abord, puis les autres sortent de derrière elle
      const q = Math.min(1, Math.max(0, (t - debut - k * 220) / 1300)), o = 1 - (1 - q) ** 4;
      const x = L / 2 + (p.x - L / 2) * o + sx * (26 - k * 18), sol = p.sol + sy * (8 - k * 4), h = p.h * (0.9 + 0.1 * o);
      const e = h / 664, l = CASE.l * e, hc = CASE.h * e;
      lum[i] += ((k < 0.5 ? 1 : 0.74) - lum[i]) * (1 - Math.exp(-dt * 5));
      gl.uniform1f(U.i, i); gl.uniform1f(U.l, lum[i]);
      gl.uniform1f(U.a, o * (1 - Math.max(0, k - 2) * 2)); // au bout, elle s'efface puis revient de l'autre côté
      gl.uniform1f(U.m, 1); gl.uniform4f(U.r, x - l / 2, sol + CASE.sol * e - 10 * e, l, -hc); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); // le reflet au sol
      gl.uniform1f(U.m, 0); gl.uniform4f(U.r, x - l / 2, sol - CASE.sol * e, l, hc); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
  id = requestAnimationFrame(dessine);

  return {
    devant: (i) => { cible = i; },
    tirer: (dx) => { tenu = true; tire = Math.max(-1.4, Math.min(1.4, dx / (L * (L < 861 ? 0.3 : 0.2)))); },
    lacher: () => { if (tenu) { pos -= tire; tire = 0; tenu = false; } },
    regard: (x, y) => { rx = x; ry = y; },
    marche: (oui) => { if (oui === actif) return; actif = oui; cancelAnimationFrame(id); if (oui) id = requestAnimationFrame(dessine); },
    stop: () => { cancelAnimationFrame(id); ro.disconnect(); image.removeEventListener("load", image1); },
  };
}
