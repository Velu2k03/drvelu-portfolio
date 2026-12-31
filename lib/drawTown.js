export function drawTown(c) {
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.clearRect(0, 0, 720, 580);
  let seed = 47;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const P = (x, y, z = 0) => [360 + (x - y) * 28, 300 + (x + y) * 14 - z];
  function shape(pts, col, line, width = 1) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    if (col) {
      c.closePath();
      c.fillStyle = col;
      c.fill();
    }
    if (line) {
      c.strokeStyle = line;
      c.lineWidth = width;
      c.stroke();
    }
  }
  const poly = (pts, col, line, w) =>
    shape(
      pts.map((p) => P(...p)),
      col,
      line,
      w,
    );
  function circle(x, y, w, h, col) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    c.fill();
  }
  function face(x, y, z, a, b, t) {
    poly(
      [
        [x, y, z],
        [x + a, y, z],
        [x + a, y + b, z],
        [x, y + b, z],
      ],
      t,
    );
  }
  function box(x, y, z, a, b, h, t, l, r) {
    const i = x + a,
      j = y + b,
      k = z + h;
    poly(
      [
        [x, j, z],
        [i, j, z],
        [i, j, k],
        [x, j, k],
      ],
      l,
      l,
      0.65,
    );
    poly(
      [
        [i, y, z],
        [i, j, z],
        [i, j, k],
        [i, y, k],
      ],
      r,
      r,
      0.65,
    );
    face(x, y, k, a, b, t);
  }
  function pad(x, y, z, a, b, h) {
    box(x, y, z, a, b, h, "#f6ebcf", "#c4b397", "#a38d70");
  }
  function tree(x, y, size) {
    const [u, v] = P(x, y);
    circle(u + 5, v, 13 * size, 5 * size, "#344b3638");
    c.fillStyle = "#74573e";
    c.fillRect(u - 2, v - size * 21, 4, size * 21);
    const t =
      rand() > 0.5
        ? ["#215046", "#39715a", "#699263"]
        : ["#395f45", "#74964d", "#9eb766"];
    for (let i = 0; i < 3; i++) {
      const h = (14 + i * 11) * size,
        w = (14 - i * 2.7) * size;
      shape(
        [
          [u - w, v - h],
          [u, v - h - 28 * size],
          [u + w, v - h],
          [u, v - h + 6 * size],
        ],
        t[0],
      );
      shape(
        [
          [u - w, v - h],
          [u, v - h - 28 * size],
          [u - 2, v - h + 5 * size],
        ],
        t[1],
      );
      shape(
        [
          [u - w, v - h],
          [u, v - h - 28 * size],
          [u - w * 0.61, v - h - 3],
        ],
        t[2],
      );
    }
  }
  const g = c.createRadialGradient(360, 380, 10, 360, 380, 348);
  g.addColorStop(0, "#46573570");
  g.addColorStop(0.75, "#4f623423");
  g.addColorStop(1, "#69803b00");
  c.save();
  c.translate(0, 142);
  c.scale(1, 0.65);
  circle(360, 380, 348, 348, g);
  c.restore();
  box(-6, -6, -45, 12, 12, 39, "#82aaaa", "#84765c", "#5e5647");
  for (let i = -6; i < 6; i += 0.25) {
    let t = rand();
    box(
      i,
      5.99,
      -46,
      0.25,
      0.01,
      38,
      "#abbf89",
      t < 0.4 ? "#958367" : t > 0.7 ? "#8e7e63" : "#a18f6d",
      "#715f46",
    );
    box(
      5.99,
      i,
      -46,
      0.01,
      0.25,
      38,
      "#adbf89",
      "#84684d",
      t > 0.5 ? "#635b48" : "#6f664f",
    );
  }
  box(-6, -6, -10, 12, 12, 10, "#a2b782", "#718557", "#536844");
  for (let n = 0; n < 700; n++) {
    let x = rand() * 11.9 - 6,
      y = rand() * 11.9 - 6;
    face(x, y, 0.5, 0.08, 0.07, rand() > 0.45 ? "#ccd594" : "#849e63");
  }
  box(0.6, -6, 0, 1.35, 12, 1.4, "#79b8b3", "#347c7b", "#4a9389");
  for (let n = 0; n < 62; n++)
    face(0.67 + rand() * 1.1, rand() * 11.7 - 6, 2, 0.043, 0.21, "#c0e3d6");
  for (let j = 0; j < 22; j++) {
    let x = 0.6 + (j * 1.35) / 22;
    poly(
      [
        [x, 6, 2],
        [x + 0.062, 6, 2],
        [x + 0.062, 6, -46],
        [x, 6, -46],
      ],
      ["#95d2c6", "#73b9b6", "#639ea0"][j % 3],
    );
  }
  for (const i of [-3.48, 3.48]) {
    face(-5, i - 0.46, 2, 10, 0.92, "#f3d8a0");
    face(i - 0.46, -5, 2, 0.92, 10, "#f3d8a0");
    for (let k = 0; k < 12; k++)
      box(
        0.29 + k * 0.16,
        i - 0.61,
        2,
        0.144,
        1.22,
        5,
        "#c8864e",
        "#83563b",
        "#a36843",
      );
    for (let k of [0.3, 1.22, 2.1])
      for (let y of [i - 0.54, i + 0.54])
        box(k, y, 5, 0.1, 0.1, 10, "#ffe2aa", "#955b30", "#855432");
  }
  function house(x, y, n) {
    let colors = [
      ["#48766c", "#31554f", "#26453f"],
      ["#d47742", "#b0502f", "#863820"],
      ["#578796", "#31616c", "#21444f"],
      ["#d98949", "#ac502e", "#933e27"],
    ][n];
    let h = [53, 30, 32, 32][n],
      a = x - 1.18,
      b = y - 1.06;
    pad(x - 1.64, y - 1.6, 2, 3.28, 3.2, 5);
    pad(x - 1.42, y - 1.32, 7, 2.84, 2.64, 4);
    box(a, b, 11, 2.36, 2.12, h, "#ffe4bd", "#f9e6bd", "#c6ad89");
    for (let k = 0; k < 3; k++) {
      let u = a + 0.23 + k * 0.74;
      box(u, y + 1.067, 12, 0.42, 0.05, 20, "#c4844d", "#314e4b", "#223c39");
      box(
        u + 0.04,
        y + 1.13,
        18,
        0.28,
        0.02,
        10,
        "#669dac",
        "#83aba8",
        "#497377",
      );
      box(
        x + 1.18,
        b + 0.18 + k * 0.68,
        17,
        0.05,
        0.41,
        15,
        "#f6d495",
        "#203434",
        "#304f50",
      );
      if (!n) {
        box(u, y + 1.08, 43, 0.42, 0.04, 15, "#ffecbe", "#3d6662", "#254943");
        box(
          x + 1.2,
          b + 0.18 + k * 0.68,
          43,
          0.04,
          0.4,
          15,
          "#ded1af",
          "#294d46",
          "#254541",
        );
      }
    }
    if (!n || n === 2) {
      if (!n) pad(a - 0.08, b - 0.08, 35, 2.52, 2.28, 4);
      box(a - 0.13, b - 0.13, h + 11, 2.62, 2.38, 6, ...colors);
      pad(a + 0.08, b + 0.08, h + 17, 2.2, 1.96, 3);
      box(a + 0.27, b + 0.27, h + 20, 1.82, 1.58, 7, ...colors);
      if (!n) {
        pad(x - 0.49, y - 0.43, h + 27, 0.98, 0.86, 15);
        box(x - 0.6, y - 0.54, h + 42, 1.2, 1.08, 6, ...colors);
        const [u, v] = P(x, y + 0.44, h + 34);
        circle(u, v, 5, 6, "#25453b");
        circle(u, v, 4, 5, "#fdf1c8");
        shape(
          [
            [u, v - 3],
            [u, v],
            [u + 2, v],
          ],
          null,
          "#2c4e3e",
          1,
        );
      } else {
        for (let k = 0; k < 3; k++)
          box(
            a + 0.38 + k * 0.52,
            b + 0.5,
            h + 27,
            0.38,
            1,
            3,
            "#95bfc4",
            "#324a4d",
            "#41616b",
          );
      }
    } else {
      const z = h + 11;
      poly(
        [
          [x + 1.18, y - 1.06, z],
          [x + 1.18, y + 1.06, z],
          [x + 1.18, y, z + 29],
        ],
        "#fff0c4",
      );
      poly(
        [
          [x - 1.43, y - 1.32, z - 4],
          [x + 1.43, y - 1.32, z - 4],
          [x + 1.43, y, z + 30],
          [x - 1.43, y, z + 30],
        ],
        colors[2],
      );
      for (let k = 0; k < 15; k++) {
        let u = x - 1.43 + (k * 2.86) / 15;
        poly(
          [
            [u, y, z + 30],
            [u + 0.2, y, z + 30],
            [u + 0.2, y + 1.35, z - 4],
            [u, y + 1.35, z - 4],
          ],
          k % 2 ? colors[0] : colors[1],
        );
      }
      box(
        x - 0.73,
        y - 0.55,
        z + 8,
        0.36,
        0.33,
        25,
        "#ffe3a7",
        "#be804f",
        "#8a5439",
      );
      const [u, v] = P(x + 1.19, y, z + 10);
      circle(u, v, 5, 6, "#465849");
    }
  }
  let items = [];
  for (let [x, y, n] of [
    [-3.45, -3.45, 0],
    [-3.55, 3.55, 1],
    [3.55, -3.55, 2],
    [3.55, 3.55, 3],
  ])
    items.push([x + y, () => house(x, y, n)]);
  for (let [x, y] of [
    [-5.5, -5.5],
    [-4, -5.5],
    [-5.4, -3],
    [-2, -5.5],
    [-5, -1.7],
    [-5.2, 0.6],
    [-4.7, 1.4],
    [-5.5, 3.5],
    [-2.8, 5.45],
    [-1.8, 5],
    [-0.3, 5.2],
    [-0.6, -5],
    [0, -4.5],
    [2.6, -5.4],
    [4.4, -5.3],
    [5.15, -4.8],
    [5.4, -2.5],
    [4.9, -1.6],
    [5.4, 1.3],
    [5.45, 2.8],
    [5.5, 4.7],
    [4.6, 5.4],
    [2.4, 5.46],
    [-1.6, -1],
    [0, 0.3],
    [-2, 1],
    [-1.5, 2.25],
    [2.6, 0],
    [3.6, 1.2],
    [4.5, 0],
    [-5.3, 4.9],
  ]) {
    let size = 0.54 + 0.55 * rand();
    items.push([x + y, () => tree(x, y, size)]);
  }
  items.sort((a, b) => a[0] - b[0]).forEach((d) => d[1]());
  for (let [x, y] of [
    [-1, -3.5],
    [-3.5, 0],
    [3.5, -0.5],
    [-0.4, 3.5],
  ]) {
    let [u, v] = P(x, y, 3);
    circle(u, v, 7, 4, "#815331");
    circle(u, v - 2, 6, 3, "#f0a849");
    circle(u, v - 3, 3.5, 1.8, "#fff4bf");
  }
}
