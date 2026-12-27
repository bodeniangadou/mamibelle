const V = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const F = `precision highp float;
uniform vec2 r, m; uniform float t, src;
float c2(float v){ return v*v; }
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec2 u=gl_FragCoord.xy/r.y; float w=r.x/r.y;
  float y=u.y-.13, k=max(y,0.);
  float x=u.x-w*src;
  float prox=exp(-c2((u.y-m.y)*3.2));
  x-=(m.x-w*src)*prox*smoothstep(0.,.35,k)*.42;
  x+=(fbm(vec2(k*2.1-t*.22, t*.05))-.47)*k*1.15;
  x+=(n(vec2(k*6.-t*.5, 3.))-.5)*.10*smoothstep(0.,.3,k);
  float lar=.006+k*.17;
  vec2 q=vec2(x/lar*.55, k*2.6-t*.32);
  float d=fbm(q+vec2(fbm(q*1.3+t*.07)*1.7,0.));
  float fil=exp(-x*x/(lar*lar))*smoothstep(.22,.78,d);
  float a=(n(vec2(k*4.-t*.6,9.))-.5)*lar*1.6;
  float vol=exp(-c2((x-a)/(lar*.16+.0025)))*.75*exp(-k*1.7)
           +exp(-c2((x+a*1.2)/(lar*.12+.002)))*.45*exp(-k*2.1);
  float s=(fil*1.0+vol)*smoothstep(-.004,.01,y)*exp(-k*.75)*smoothstep(1.02,.6,u.y);
  vec3 c=mix(vec3(.87,.76,.56),vec3(.93,.91,.88),smoothstep(0.,.45,k))*s;
  vec2 b=vec2(u.x-w*src,y+.004);
  float feu=.8+.2*n(vec2(t*2.4,1.));
  c+=vec3(1.,.42,.1)*exp(-dot(b*vec2(38.,95.),b*vec2(38.,95.)))*feu;
  c+=vec3(.85,.36,.1)*.24*exp(-dot(b*vec2(5.,8.),b*vec2(5.,8.)))*feu;
  gl_FragColor=vec4(vec3(.043,.039,.035)+c*.92,1.);
}`;

/** Dessine la fumée. Rend une fonction pour tout arrêter. */
export function creerFumee(toile: HTMLCanvasElement) {
  const gl = toile.getContext("webgl", { antialias: false });
  if (!gl) return () => {};
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const ur = u("r"), um = u("m"), ut = u("t"), us = u("src");

  const section = toile.parentElement!;
  const cible = { x: 0, y: 0.5 }, main = { x: 0, y: 0.5 };
  let src = 0.5, visible = false, id = 0;
  const taille = () => {
    const e = Math.min(devicePixelRatio, 1.5) * 0.7;
    toile.width = Math.max(1, toile.clientWidth * e);
    toile.height = Math.max(1, toile.clientHeight * e);
    src = toile.clientWidth > 800 ? 0.7 : 0.5;
    cible.x = main.x = (toile.width / toile.height) * src;
    gl.viewport(0, 0, toile.width, toile.height);
  };
  const ro = new ResizeObserver(taille);
  ro.observe(toile);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(toile);
  const bouge = (e: PointerEvent) => {
    const b = toile.getBoundingClientRect();
    cible.x = (e.clientX - b.left) / b.height;
    cible.y = 1 - (e.clientY - b.top) / b.height;
  };
  section.addEventListener("pointermove", bouge);
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const debut = performance.now();
  const image = () => {
    id = requestAnimationFrame(image);
    if (!visible) return;
    main.x += (cible.x - main.x) * 0.035;
    main.y += (cible.y - main.y) * 0.035;
    gl.uniform2f(ur, toile.width, toile.height);
    gl.uniform2f(um, main.x, main.y);
    gl.uniform1f(ut, calme ? 12 : (performance.now() - debut) / 1000 + 12);
    gl.uniform1f(us, src);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  taille();
  image();
  return () => {
    cancelAnimationFrame(id);
    ro.disconnect();
    io.disconnect();
    section.removeEventListener("pointermove", bouge);
  };
}
