import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Point = [number, number, number];
const pi = Math.PI;
// All parts share a Y-up coordinate system. The screen faces +Z.
export function buildStudio() {
  const root = new T.Group();
  const finish = (color: string, roughness = 0.48, metalness = 0.07) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const porcelain = finish("#f7f6ee"),
    silver = finish("#c9cbd0", 0.34, 0.35),
    steel = finish("#777d88", 0.32, 0.52),
    shadow = finish("#303038"),
    black = finish("#14151a"),
    red = finish("#ea230f", 0.34),
    wine = finish("#8c110b"),
    wood = finish("#ce9874");
  const lit = new T.MeshBasicMaterial({ color: "#fff6cd" });
  function mesh(
    parent: T.Object3D,
    g: T.BufferGeometry,
    m: T.Material,
    p: Point,
  ) {
    const obj = new T.Mesh(g, m);
    obj.position.set(...p);
    parent.add(obj);
    obj.castShadow = true;
    obj.receiveShadow = true;
    return obj;
  }
  function group(parent: T.Object3D, p: Point, y = 0) {
    const g = new T.Group();
    g.position.set(...p);
    g.rotation.y = y;
    parent.add(g);
    return g;
  }
  function box(
    parent: T.Object3D,
    m: T.Material,
    p: Point,
    d: Point,
    r = 0.025,
  ) {
    return mesh(
      parent,
      r ? new RoundedBoxGeometry(...d, 2, r) : new T.BoxGeometry(...d),
      m,
      p,
    );
  }
  function drum(
    parent: T.Object3D,
    m: T.Material,
    p: Point,
    r: number,
    h: number,
    top = r,
  ) {
    return mesh(parent, new T.CylinderGeometry(top, r, h, 36), m, p);
  }
  function ring(
    parent: T.Object3D,
    m: T.Material,
    p: Point,
    r: number,
    t: number,
  ) {
    return mesh(parent, new T.TorusGeometry(r, t, 8, 44), m, p);
  }
  function ell(parent: T.Object3D, m: T.Material, p: Point, d: Point) {
    const o = mesh(parent, new T.SphereGeometry(1, 24, 16), m, p);
    o.scale.set(...d);
    return o;
  }
  function tube(parent: T.Object3D, m: T.Material, pts: Point[], r: number) {
    const v = pts.map((p) => new T.Vector3(...p));
    const curve =
      v.length === 2 ? new T.LineCurve3(v[0], v[1]) : new T.CatmullRomCurve3(v);
    return mesh(
      parent,
      new T.TubeGeometry(curve, v.length === 2 ? 1 : 32, r, 9, false),
      m,
      [0, 0, 0],
    );
  }
  // Soft contact darkening under furniture, separate from the directional shadow map.
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const pen = shade.getContext("2d")!,
    fade = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "#17101bbc");
  fade.addColorStop(0.42, "#1f132471");
  fade.addColorStop(1, "#16121a00");
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 128, 128);
  const ao = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(shade),
    transparent: true,
    depthWrite: false,
    opacity: 0.7,
  });
  function contact(parent: T.Object3D, p: Point, w: number, l: number) {
    const o = mesh(parent, new T.PlaneGeometry(w, l), ao, p);
    o.rotation.x = -pi / 2;
    o.castShadow = o.receiveShadow = false;
  }
  contact(root, [0, -0.49, 0], 11.35, 8.54);
  box(root, shadow, [0, -0.32, 0], [8.05, 0.23, 6.18], 0.11);
  box(root, red, [0, -0.22, 0], [8.14, 0.08, 6.25], 0.038);
  box(root, silver, [0, -0.125, 0], [8.25, 0.19, 6.36], 0.09);
  box(root, finish("#e1e3e6"), [0, -0.053, 0], [8.27, 0.11, 6.37], 0.052);
  for (let i = 0; i < 12; i++)
    box(
      root,
      black,
      [2.34 + i * 0.107, -0.127, 3.182],
      [0.04, 0.065, 0.012],
      0.006,
    );
  // Pedestal desk, inset drawers and chrome pulls.
  const desk = group(root, [0, 0, -0.69]);
  contact(desk, [0, 0.006, 0.04], 7.35, 4.5);
  for (const x of [-2.55, 2.55]) {
    contact(desk, [x, 0.009, 0.05], 2.7, 3.1);
    box(desk, shadow, [x, 0.08, 0], [1.09, 0.16, 1.96], 0.06);
    box(desk, silver, [x, 0.9, 0], [1.16, 1.6, 2.06], 0.078);
    for (let j = 0; j < 3; j++) {
      const h = 0.39 + j * 0.505;
      box(desk, porcelain, [x, h, 1.04], [1.086, 0.48, 0.065], 0.028);
      box(desk, steel, [x, h + 0.115, 1.08], [0.53, 0.046, 0.052], 0.02);
    }
  }
  box(desk, steel, [0, 1.56, -0.72], [5.08, 0.14, 0.15]);
  box(desk, porcelain, [0, 1.786, 0], [6.76, 0.206, 2.7], 0.094);
  box(desk, shadow, [0.06, 1.9, 0.54], [3.38, 0.035, 1.26], 0.017);
  contact(desk, [0, 1.895, -0.54], 3.5, 1.6);
  box(desk, silver, [0, 1.95, -0.58], [1.62, 0.1, 0.87], 0.049);
  box(desk, steel, [0, 2.41, -0.73], [0.48, 0.98, 0.23], 0.06);
  // Aluminum display, inset glass and separately textured screen.
  const display = group(desk, [0, 3.405, -0.59]);
  box(display, silver, [0, 0, -0.065], [3.96, 2.53, 0.34], 0.16);
  box(display, black, [0, 0, 0.095], [3.926, 2.489, 0.115], 0.056);
  box(display, shadow, [0, 0, -0.245], [2.04, 1.26, 0.12], 0.058);
  box(display, lit, [1.73, -1.19, 0.156], [0.058, 0.014, 0.007], 0);
  for (let i = 0; i < 32; i++)
    box(
      display,
      shadow,
      [-1.395 + i * 0.09, 1.264, -0.064],
      [0.044, 0.008, 0.09],
      0,
    );
  const screenPos = new T.Vector3(0, 3.405, -1.123);
  const keyboard = group(desk, [-0.32, 1.925, 0.57], -0.04);
  box(keyboard, silver, [0, 0.05, 0], [2.18, 0.099, 0.81], 0.046);
  box(keyboard, black, [0, 0.097, 0], [2.104, 0.026, 0.73], 0.012);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 14; i++) {
      if (j === 4 && i > 3 && i < 10) continue;
      const space = j === 4 && i === 3;
      const color =
        (j === 0 && i === 0) || (j === 2 && i === 13)
          ? red
          : space || j === 0 || i === 0 || i === 13 || j === 4
            ? steel
            : porcelain;
      box(
        keyboard,
        color,
        [-0.962 + i * 0.148 + (space ? 0.444 : 0), 0.144, -0.283 + j * 0.142],
        [space ? 1.02 : 0.134, 0.085, 0.126],
        0.018,
      );
    }
  ell(desk, silver, [1.16, 1.96, 0.59], [0.198, 0.11, 0.316]);
  ell(desk, porcelain, [1.16, 1.99, 0.59], [0.198, 0.097, 0.31]);
  box(desk, shadow, [1.16, 2.082, 0.46], [0.035, 0.028, 0.106], 0.014);
  tube(
    desk,
    black,
    [
      [1.16, 1.97, 0.36],
      [1.27, 1.98, -0.15],
      [1.8, 1.94, -0.4],
      [1.71, 1.94, -1.35],
      [1.3, 1.1, -1.48],
    ],
    0.018,
  );
  // Pair of nearfield speakers with concentric drivers.
  for (const x of [-2.35, 2.35]) {
    const speaker = group(desk, [x, 1.89, -0.44], -Math.sign(x) * 0.17);
    contact(speaker, [0, 0.01, 0], 1.15, 1.03);
    box(speaker, shadow, [0, 0.52, 0], [0.63, 1.01, 0.56], 0.072);
    for (const [y, r] of [
      [0.34, 0.227],
      [0.79, 0.111],
    ]) {
      drum(speaker, black, [0, y, 0.29], r, 0.048).rotation.x = pi / 2;
      ring(speaker, y > 0.5 ? steel : red, [0, y, 0.318], r * 0.92, 0.017);
      ell(speaker, steel, [0, y, 0.316], [r * 0.4, r * 0.4, 0.042]);
    }
  }
  const mug = group(desk, [-2.29, 1.895, 0.69], 0.52);
  contact(mug, [0, 0.003, 0], 0.84, 0.83);
  drum(mug, red, [0, 0.209, 0], 0.184, 0.408, 0.22);
  drum(mug, wood, [0, 0.415, 0], 0.202, 0.016);
  drum(mug, finish("#381b14"), [0, 0.424, 0], 0.181, 0.004);
  ring(mug, red, [-0.206, 0.224, 0], 0.117, 0.036);
  // Articulated lamp with a warm diffuser.
  const lamp = group(desk, [-2.97, 1.898, -0.91], -0.68);
  drum(lamp, red, [0, 0.06, 0], 0.324, 0.12, 0.28);
  const joints: Point[] = [
    [0, 0.1, 0],
    [-0.57, 1.56, 0],
    [0.33, 2.96, 0],
  ];
  for (const p of joints) ell(lamp, steel, p, [0.102, 0.102, 0.102]);
  for (const z of [-0.062, 0.062])
    for (let i = 0; i < 2; i++)
      tube(
        lamp,
        red,
        [
          [joints[i][0], joints[i][1], z],
          [joints[i + 1][0], joints[i + 1][1], z],
        ],
        0.037,
      );
  const hood = group(lamp, [0.33, 2.96, 0]);
  hood.rotation.z = 0.6;
  drum(hood, red, [0, -0.204, 0], 0.42, 0.5, 0.168);
  drum(hood, red, [0, 0.115, 0], 0.13, 0.18);
  drum(hood, lit, [0, -0.456, 0], 0.388, 0.009);
  ring(hood, red, [0, -0.46, 0], 0.412, 0.023).rotation.x = pi / 2;
  // Red upholstered swivel chair and five casters.
  const chair = group(root, [-1.21, 0, 1.65], -0.54);
  contact(chair, [0, 0.011, 0], 3.2, 2.75);
  for (let i = 0; i < 5; i++) {
    const leg = group(chair, [0, 0, 0], (i * 2 * pi) / 5);
    tube(
      leg,
      steel,
      [
        [0, 0.31, 0],
        [0.37, 0.26, 0],
        [0.83, 0.18, 0],
      ],
      0.055,
    );
    drum(leg, black, [0.83, 0.112, 0], 0.112, 0.124).rotation.x = pi / 2;
  }
  drum(chair, shadow, [0, 0.55, 0], 0.112, 0.61);
  drum(chair, silver, [0, 0.784, 0], 0.08, 0.43);
  box(chair, wine, [0, 1, 0], [1.68, 0.25, 1.45], 0.12);
  box(chair, red, [0, 1.11, 0], [1.69, 0.29, 1.48], 0.143);
  box(chair, red, [0, 1.76, 0.665], [1.67, 1.47, 0.34], 0.167).rotation.x =
    0.134;
  box(chair, wine, [0, 1.84, 0.835], [0.83, 0.09, 0.05], 0.024);
  for (const x of [-0.79, 0.79]) {
    tube(
      chair,
      steel,
      [
        [x, 1.02, 0.33],
        [x, 1.64, 0.14],
        [x, 1.63, -0.38],
      ],
      0.052,
    );
    box(chair, shadow, [x, 1.64, -0.09], [0.179, 0.114, 0.81], 0.054);
  }
  // Tall split-leaf plant, individually oriented folded blades.
  const pot = group(root, [3.34, 0, 1.28]);
  contact(pot, [0, 0.01, 0], 1.72, 1.64);
  drum(pot, silver, [0, 0.49, 0], 0.393, 0.95, 0.542);
  drum(pot, porcelain, [0, 0.932, 0], 0.554, 0.171);
  drum(pot, shadow, [0, 1.022, 0], 0.483, 0.013);
  const greens = ["#224b37", "#497654", "#63875e", "#316442"].map((h) => {
    const m = finish(h);
    m.side = T.DoubleSide;
    return m;
  });
  for (let i = 0; i < 17; i++) {
    const sprout = group(pot, [0, 0, 0], i * 2.4);
    const t = i / 17,
      h = 1.28 + 1.89 * t,
      r = 0.54 - 0.32 * t;
    tube(
      sprout,
      greens[0],
      [
        [0, 0.92, 0],
        [r * 0.42, 1 + (h - 1) * 0.63, 0],
        [r, h, 0],
      ],
      0.017,
    );
    const points = [],
      indices = [];
    for (let k = 0; k <= 10; k++) {
      const f = k / 10,
        span = (0.17 + (0.07 * (i % 3)) / 2) * Math.sin(pi * f) ** 0.8;
      const y = h + 0.22 * Math.sin(pi * f) + (0.88 * t - 0.41) * f,
        x = r + (0.7 - 0.23 * t) * f;
      points.push(
        x,
        y,
        span,
        x,
        y + 0.075 * Math.sin(pi * f),
        0,
        x,
        y - 0.15 * span,
        -span,
      );
      if (k > 0) {
        const a = (k - 1) * 3;
        for (let j = a; j < a + 2; j++)
          indices.push(j, j + 1, j + 3, j + 1, j + 4, j + 3);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    mesh(sprout, geo, greens[i % 4], [0, 0, 0]);
  }
  // Hardcover notebooks and a pen on the desk.
  const books = group(desk, [2.47, 1.92, 0.68], -0.16);
  for (let i = 0; i < 2; i++) {
    const layer = group(books, [0, i * 0.122, 0], i * 0.32);
    box(layer, i ? red : shadow, [0, 0.05, 0], [0.89, 0.111, 0.618], 0.04);
    box(layer, porcelain, [0.015, 0.05, 0.018], [0.861, 0.075, 0.581], 0.02);
  }
  tube(
    books,
    black,
    [
      [-0.31, 0.267, 0.22],
      [0.33, 0.267, -0.18],
    ],
    0.028,
  );
  // Batch static pieces by finish, so keyboard keys, plant leaves and vents
  // do not issue hundreds of separate draw calls per frame.
  const batched = new T.Group(),
    buckets = new Map<T.Material, T.BufferGeometry[]>();
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (!(obj instanceof T.Mesh)) return;
    const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry;
    g.deleteAttribute("uv1");
    if (obj.material !== ao) g.deleteAttribute("uv");
    g.applyMatrix4(obj.matrixWorld);
    if (!buckets.has(obj.material)) buckets.set(obj.material, []);
    buckets.get(obj.material)!.push(g);
  });
  for (const [mat, geos] of Array.from(buckets)) {
    const m = new T.Mesh(mergeGeometries(geos), mat);
    m.castShadow = m.receiveShadow = mat !== ao;
    batched.add(m);
    for (const g of geos) g.dispose();
  }
  return { model: batched, screenPos, shade: ao.map };
}
