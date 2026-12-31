import * as T from "three";
import { buildStudio } from "./studioModel";

const clamp = T.MathUtils.clamp;
const ease = (v: number) => T.MathUtils.smoothstep(v, 0, 1);
export function startStudio(
  canvas: HTMLCanvasElement,
  progress: () => number,
  position: (side: number, progress: number) => void,
  onLoad: () => void,
  onError: () => void,
  onScreen: () => void,
  onLamp: () => void,
) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) throw new Error("WebGL 2 unavailable");
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.08, 100);
  const { model, screenPos, shade } = buildStudio();
  scene.add(model);
  const sky = new T.HemisphereLight(0xf7f8ff, 0xede1dc, 1.84);
  const sun = new T.DirectionalLight(0xfff1df, 2.24);
  sun.position.set(-4, 9, 5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 0.1,
    far: 24,
  });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.016;
  sun.shadow.bias = -0.00025;
  const rim = new T.DirectionalLight(0xe5f0ff, 1.46);
  rim.position.set(4, 6, -4);
  const bulb = new T.PointLight(0xffb367, 2.8, 4);
  bulb.position.set(-2.51, 4.24, -1.32);
  scene.add(sky, sun, rim, bulb);
  const screenGeo = new T.PlaneGeometry(3.73, 2.294);
  const screenMaterial = new T.MeshBasicMaterial({ color: 0xffffff });
  const screen = new T.Mesh(screenGeo, screenMaterial);
  screen.position.copy(screenPos);
  scene.add(screen);
  const loader = new T.TextureLoader();
  let dead = false,
    drawn = false,
    frame = 0,
    dragging = false;
  const boot = document.createElement("canvas");
  boot.width = 1200;
  boot.height = 738;
  const ctx = boot.getContext("2d")!;
  const splash = new T.CanvasTexture(boot);
  splash.colorSpace = T.SRGBColorSpace;
  function brand(mark?: HTMLImageElement) {
    ctx.fillStyle = "#f9f9f8";
    ctx.fillRect(0, 0, 1200, 738);
    ctx.fillStyle = "#c0c4c8";
    for (let x = 20; x < 1200; x += 30)
      for (let y = 20; y < 738; y += 30) ctx.fillRect(x, y, 2, 2);
    ctx.fillStyle = "#22232a";
    ctx.font = "bold 27px Arial";
    ctx.fillText("VELU  /  STUDIO", 48, 67);
    ctx.fillStyle = "#e82914";
    ctx.beginPath();
    ctx.arc(1146, 56, 10, 0, 2 * Math.PI);
    ctx.fill();
    if (mark) ctx.drawImage(mark, 225, 278, 530, 530, 345, 74, 510, 510);
    ctx.strokeStyle = "#da210c";
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = 0; x < 1200; x += 2) {
      const u = (x - 600) / 25;
      ctx.lineTo(x, 630 + Math.sin(u * 1.9) * 60 * Math.exp(-u * u * 0.055));
    }
    ctx.stroke();
    splash.needsUpdate = true;
  }
  brand();
  const mark = new Image();
  mark.onload = () => {
    if (!dead) {
      brand(mark);
      wake();
    }
  };
  mark.src = "/images/velu-mark.png";
  function project(src: string) {
    const map = loader.load(
      "/images/projects/" + src,
      (t) => {
        if (dead) {
          t.dispose();
          return;
        }
        const width = t.image.width,
          height = t.image.height;
        const cover = width / height / (3.73 / 2.294);
        if (cover < 1) {
          t.repeat.y = cover;
          t.offset.y = 1 - cover;
        } else {
          t.repeat.x = 1 / cover;
          t.offset.x = (1 - 1 / cover) / 2;
        }
        wake();
      },
      undefined,
      onError,
    );
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    return map;
  }
  const maps = [
    splash,
    project("basta-catalog.jpg"),
    project("sellowav-clean.jpg"),
  ];
  screenMaterial.map = splash;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const touch = window.matchMedia("(pointer: coarse)");
  let targetYaw = 0,
    targetPitch = 0,
    mouseX = 0,
    mouseY = 0,
    yaw = 0,
    pitch = 0;
  let pos = progress(),
    previous = performance.now(),
    active = true;
  const focus = new T.Vector3(),
    base = new T.Vector3(0, 1.55, 0);
  let night = document.documentElement.dataset.theme === "dark" ? 1 : 0;
  let lighting = night;
  function render(now: number) {
    frame = 0;
    if (dead || !active) return;
    const dt = clamp((now - previous) * 0.001, 0.001, 0.055);
    previous = now;
    const goal = progress(),
      k = reduced.matches ? 1 : 1 - Math.exp(-dt * 10.5);
    pos += ((reduced.matches ? Math.round(goal) : goal) - pos) * k;
    position(ease((pos - 0.21) / 0.58) - ease((pos - 1.21) / 0.58), pos);
    lighting += (night - lighting) * k;
    sky.intensity = 1.53 - 0.83 * lighting;
    sun.intensity = 1.84 - 1.14 * lighting;
    rim.intensity = 1.16 + 1.17 * lighting;
    bulb.intensity = 2.3 + 7.4 * lighting;
    const offset = targetYaw + mouseX,
      pivot = targetPitch + mouseY;
    yaw += (offset - yaw) * k;
    pitch += (pivot - pitch) * k;
    const near = ease((pos - 0.04) / 0.89),
      second = ease((pos - 1.03) / 0.93);
    const swing = Math.sin(second * Math.PI);
    const a =
      0.58 * (1 - near) +
      near * (-0.13 + 0.29 * second) +
      yaw * (1 - near) +
      clamp(yaw, -1.7, 1.7) * 0.18 * near;
    const v = clamp(
      0.423 * (1 - near) +
        0.062 * near +
        pitch * (1 - 0.65 * near) +
        swing * 0.14,
      -0.12,
      1.02,
    );
    const viewH = Math.max(
      9.85 + Math.max(0, v - 0.43) * 5.6,
      11.8 / camera.aspect,
    );
    const zoomH = Math.max(3.25, 4.66 / camera.aspect);
    const distance =
      (T.MathUtils.lerp(viewH, zoomH, near) + swing * 1.44) /
      (2 * Math.tan(T.MathUtils.degToRad(16)));
    focus.lerpVectors(base, screenPos, near);
    focus.y -= 0.16 * near;
    camera.position
      .set(Math.sin(a) * Math.cos(v), Math.sin(v), Math.cos(a) * Math.cos(v))
      .multiplyScalar(distance)
      .add(focus);
    camera.lookAt(focus);
    const id = Math.round(pos);
    screenMaterial.map = maps[id].image ? maps[id] : splash;
    const dim = reduced.matches
      ? 1
      : 1 -
        0.5 *
          Math.max(
            0,
            1 - Math.min(Math.abs(0.5 - pos), Math.abs(1.5 - pos)) * 9,
          );
    screenMaterial.color.setScalar(dim);
    renderer.render(scene, camera);
    canvas.style.setProperty("--zoom", String(near));
    if (!drawn) {
      drawn = true;
      onLoad();
    }
    if (
      (!reduced.matches && Math.abs(pos - goal) > 0.0006) ||
      Math.abs(yaw - offset) +
        Math.abs(pitch - pivot) +
        Math.abs(lighting - night) >
        0.0008
    )
      wake();
  }
  function wake() {
    if (!frame && !dead && active) frame = requestAnimationFrame(render);
  }
  function resize() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        1.8,
        Math.sqrt(1280000 / (width * height)),
      ),
    );
    renderer.setSize(width, height, false);
    wake();
  }
  function light() {
    night = document.documentElement.dataset.theme === "dark" ? 1 : 0;
    wake();
  }
  const theme = new MutationObserver(light);
  theme.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const visibility = new IntersectionObserver((entries) => {
    active = entries[0].isIntersecting;
    wake();
  });
  visibility.observe(canvas);
  let startX = 0,
    startY = 0,
    fromYaw = 0,
    fromPitch = 0;
  const ray = new T.Raycaster(),
    ndc = new T.Vector2();
  const lampTarget = new T.Sphere(new T.Vector3(-2.64, 4.67, -1.3), 0.425);
  function hitTest(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(
      (2 * (e.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.top)) / rect.height,
    );
    ray.setFromCamera(ndc, camera);
    if (pos < 0.36 && ray.ray.intersectsSphere(lampTarget)) return "lamp";
    if (ray.intersectObject(screen, false).length) return "screen";
    return null;
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    fromYaw = targetYaw;
    fromPitch = targetPitch;
    mouseX = mouseY = 0;
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary) return;
    if (!touch.matches)
      canvas.style.cursor = dragging
        ? "grabbing"
        : hitTest(e)
          ? "pointer"
          : "grab";
    if (dragging) {
      targetYaw = fromYaw - ((e.clientX - startX) / canvas.clientWidth) * 5.6;
      targetPitch = clamp(
        fromPitch + ((e.clientY - startY) / canvas.clientHeight) * 1.6,
        -0.24,
        0.51,
      );
    } else if (!reduced.matches && !touch.matches) {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.24;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
    }
    wake();
  }
  function up(e: PointerEvent) {
    if (
      !e.isPrimary ||
      !dragging ||
      Math.hypot(e.clientX - startX, e.clientY - startY) >= 6
    )
      return;
    const part = hitTest(e);
    if (part === "lamp") onLamp();
    if (part === "screen") onScreen();
  }
  function release() {
    dragging = false;
    canvas.style.removeProperty("cursor");
  }
  function leave() {
    mouseX = mouseY = 0;
    wake();
  }
  function rotate(delta: number) {
    targetYaw = delta ? targetYaw + delta : 0;
    targetPitch = mouseX = mouseY = 0;
    wake();
  }
  function key(e: KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      onScreen();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home") {
      e.preventDefault();
      rotate(e.key === "Home" ? 0 : e.key === "ArrowLeft" ? -0.45 : 0.45);
    }
  }
  function lost() {
    if (!dead) {
      active = false;
      onError();
    }
  }
  const controller = new AbortController(),
    options = { signal: controller.signal };
  canvas.addEventListener("pointerdown", down, options);
  canvas.addEventListener("pointerup", up, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("lostpointercapture", release, options);
  canvas.addEventListener("pointerleave", leave, options);
  canvas.addEventListener("keydown", key, options);
  canvas.addEventListener("webglcontextlost", lost, options);
  reduced.addEventListener("change", wake, options);

  light();
  resize();
  return {
    rotate,
    wake,
    dispose() {
      dead = true;
      controller.abort();
      ro.disconnect();
      theme.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      mark.onload = null;
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      maps.forEach((m) => m.dispose());
      shade?.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
