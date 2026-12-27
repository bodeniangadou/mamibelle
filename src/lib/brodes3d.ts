import * as THREE from "three";

export type Scene = { choisir: (i: number) => void; detruire: () => void };

const L = 1; // largeur d'un brodé
const H = 1.82; // hauteur d'un brodé

const sommets = /* glsl */ `
  uniform float t, vent, phase, doigt, force;
  varying vec2 vUv; varying vec3 vPos;
  void main(){
    vUv = uv;
    float bas = 1. - uv.y;
    vec3 p = position;
    float pli = sin(uv.x*19. + phase + sin(uv.y*3. + t*.5)*.5)*.028*(.45+bas*.75)
              + sin(uv.x*8. - phase*2. + t*.7)*.035*bas;
    float souffle = exp(-(uv.x-doigt)*(uv.x-doigt)*4.8)*force;
    p.z += pli + (souffle*.55 + sin(t*1.1+phase+uv.y*2.5)*.035)*bas*bas;
    p.x += (vent*.32 + sin(t*.8+phase)*.018)*bas*bas + sin(uv.y*7.+t*1.4+phase)*vent*.05*bas;
    p.y += abs(vent)*.05*bas*bas;
    vec4 m = modelViewMatrix*vec4(p,1.); vPos = m.xyz;
    gl_Position = projectionMatrix*m;
  }`;

const fragments = /* glsl */ `
  uniform sampler2D img; uniform float eclat;
  varying vec2 vUv; varying vec3 vPos;
  void main(){
    float f = abs(sin(vUv.x*3.14159*9.));
    float bord = .034*(1.-pow(f,.55));
    if(vUv.y < bord) discard;
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    float lum = dot(n, normalize(vec3(-.45,.35,1.)));
    vec3 c = texture2D(img, vUv).rgb;
    c *= mix(.45, 1.16, smoothstep(.45,1.,lum));
    c += pow(max(lum,0.),26.)*.07;
    float fil = 1.-smoothstep(.003,.009,abs(vUv.y-bord-.008));
    c = mix(c, vec3(.79,.58,.2), fil*.85);
    c = mix(c*.62, c, eclat);
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }`;

/** Suspend les brodés, les fait bouger, et prévient quand on en choisit un. */
export function creerBrodes(toile: HTMLCanvasElement, images: string[], auChoix: (i: number) => void): Scene {
  const rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
  const chargeur = new THREE.TextureLoader();
  const geo = new THREE.PlaneGeometry(L, H, 70, 60);

  const pans = images.map((src, i) => {
    const tex = chargeur.load(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const mat = new THREE.ShaderMaterial({
      vertexShader: sommets,
      fragmentShader: fragments,
      side: THREE.DoubleSide,
      uniforms: { img: { value: tex }, t: { value: 0 }, vent: { value: 0 }, phase: { value: i * 1.7 }, doigt: { value: 0.5 }, force: { value: 0 }, eclat: { value: 1 } },
    });
    const m = new THREE.Mesh(geo, mat);
    m.userData.i = i;
    scene.add(m);
    return m;
  });
  const barre = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 14, 12).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xc9952f }));
  barre.position.y = H / 2 + 0.012;
  scene.add(barre);

  let actif = 0, centre = 0, large = 1, vent = 0, dernierX = 0, visible = true, boucle = 0;
  const souris = new THREE.Vector2(9, 9);
  const rayon = new THREE.Raycaster();
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const taille = () => {
    const l = toile.clientWidth, h = toile.clientHeight;
    if (!l || !h) return;
    rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
    rendu.setSize(l, h, false);
    cam.aspect = l / h;
    cam.position.z = (H * 1.12) / 2 / Math.tan((cam.fov * Math.PI) / 360) + 0.1;
    cam.updateProjectionMatrix();
    large = H * 1.12 * cam.aspect;
  };
  const ro = new ResizeObserver(taille);
  ro.observe(toile);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(toile);

  const bouge = (e: PointerEvent) => {
    const r = toile.getBoundingClientRect();
    souris.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    vent += THREE.MathUtils.clamp((e.clientX - dernierX) * 0.006, -0.22, 0.22);
    dernierX = e.clientX;
  };
  const sort = () => souris.set(9, 9);
  let depart = 0;
  const appuie = (e: PointerEvent) => { depart = dernierX = e.clientX; bouge(e); };
  const choisir = (i: number) => { vent += Math.sign(actif - i) * 0.5; actif = i; };
  const relache = (e: PointerEvent) => {
    const dx = e.clientX - depart;
    let i = actif;
    if (Math.abs(dx) > 40) i = THREE.MathUtils.clamp(actif - Math.sign(dx), 0, pans.length - 1);
    else {
      rayon.setFromCamera(souris, cam);
      const touche = rayon.intersectObjects(pans)[0];
      if (touche) i = touche.object.userData.i;
    }
    if (i !== actif) { choisir(i); auChoix(i); }
    if (e.pointerType !== "mouse") sort();
  };
  toile.addEventListener("pointermove", bouge);
  toile.addEventListener("pointerdown", appuie);
  toile.addEventListener("pointerup", relache);
  toile.addEventListener("pointerleave", sort);

  const debut = performance.now();
  const image = () => {
    boucle = requestAnimationFrame(image);
    if (!visible) return;
    const t = calme ? 0 : (performance.now() - debut) / 1000;
    vent *= 0.94;
    const v = THREE.MathUtils.clamp(vent, -1, 1);
    // Tous les brodés tiennent à l'écran : on les répartit. Sinon, on centre le brodé choisi.
    const ecart = Math.max(0.92, Math.min(1.14, (large - 1.1) / (pans.length - 1)));
    const tient = ecart * (pans.length - 1) + L <= large + 0.15;
    const cible = tient ? 0 : -(actif - (pans.length - 1) / 2) * ecart;
    centre += (cible - centre) * 0.09;
    pans.forEach((m, i) => {
      const u = (m.material as THREE.ShaderMaterial).uniforms;
      const x = (i - (pans.length - 1) / 2) * ecart + centre;
      m.position.x = x;
      m.position.z += ((i === actif ? 0.16 : -0.1) - m.position.z) * 0.08;
      u.t.value = t;
      u.vent.value += (v - u.vent.value) * (0.05 + ((i * 7) % 5) * 0.012);
      const sx = (souris.x * large) / 2;
      const dessus = Math.abs(sx - x) < 0.8 && Math.abs(souris.y) <= 1;
      u.doigt.value += ((sx - x) / L + 0.5 - u.doigt.value) * (dessus ? 0.15 : 0);
      u.force.value += ((dessus ? 0.35 : 0) - u.force.value) * 0.07;
      u.eclat.value += ((i === actif ? 1 : 0.45) - u.eclat.value) * 0.08;
    });
    rendu.render(scene, cam);
  };
  taille();
  image();

  return {
    choisir,
    detruire() {
      cancelAnimationFrame(boucle);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      pans.forEach((m) => (m.material as THREE.Material).dispose());
      rendu.dispose();
    },
  };
}
