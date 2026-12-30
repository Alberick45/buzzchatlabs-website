import { useEffect, useRef } from "react";
import * as THREE from "three";

// A living 3D honeycomb that ripples and rises under the pointer
export default function Hive() {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { return; } // no WebGL: the CSS background shows instead
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b0826, 18, 40);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 80);
    scene.add(new THREE.HemisphereLight(0x8c9bff, 0x120a40, 1.6));
    const sun = new THREE.DirectionalLight(0xffd27a, 2);
    sun.position.set(6, 10, 4);
    scene.add(sun);

    const COLS = 26, ROWS = 18, R = 0.95;
    const geo = new THREE.CylinderGeometry(R * 0.92, R * 0.92, 1, 6);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.35 });
    const hive = new THREE.InstancedMesh(geo, mat, COLS * ROWS);
    const cells = [], color = new THREE.Color();
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
      const i = cells.length;
      cells.push([(c - COLS / 2) * R * 1.5, (r - ROWS / 2 + (c % 2) / 2) * R * Math.sqrt(3)]);
      hive.setColorAt(i, color.set(Math.random() < 0.07 ? 0xffc531 : Math.random() < 0.5 ? 0x291a99 : 0x364acf));
    }
    scene.add(hive);

    const dots = new THREE.BufferGeometry();
    dots.setAttribute("position", new THREE.Float32BufferAttribute(
      Array.from({ length: 900 }, (_, i) => (Math.random() - 0.5) * (i % 3 === 1 ? 12 : 36)), 3));
    const dotMat = new THREE.PointsMaterial({ color: 0xffd86b, size: 0.07, transparent: true, opacity: 0.8 });
    const pollen = new THREE.Points(dots, dotMat);
    pollen.position.y = 4;
    scene.add(pollen);

    const pointer = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
    const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(99, 0, 99);
    const move = (e) => {
      const b = el.getBoundingClientRect();
      pointer.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    };
    window.addEventListener("pointermove", move);

    const dummy = new THREE.Object3D();
    function draw(ms) {
      const t = ms / 1000;
      camera.position.set(Math.sin(t * 0.12) * 2 + (pointer.x < 2 ? pointer.x : 0), 9, 13);
      camera.lookAt(0, 0, -1);
      camera.updateMatrixWorld();
      ray.setFromCamera(pointer, camera);
      ray.ray.intersectPlane(floor, hit);
      cells.forEach(([x, z], i) => {
        const near = Math.max(0, 1 - Math.hypot(x - hit.x, z - hit.z) / 4);
        const h = 0.6 + Math.sin(x * 0.45 + t * 1.3) * Math.cos(z * 0.5 + t) * 0.35 + near * near * 2.2;
        dummy.position.set(x, h / 2 - 1, z);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        hive.setMatrixAt(i, dummy.matrix);
      });
      hive.instanceMatrix.needsUpdate = true;
      pollen.rotation.y = t * 0.04;
      renderer.render(scene, camera);
    }

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.fov = camera.aspect < 1 ? 60 : 45;
      camera.updateProjectionMatrix();
      draw(performance.now());
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null));
    seen.observe(el);

    return () => {
      renderer.setAnimationLoop(null);
      sizes.disconnect(); seen.disconnect();
      window.removeEventListener("pointermove", move);
      [geo, mat, dots, dotMat, hive, renderer].forEach((o) => o.dispose());
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hive" ref={box} aria-hidden="true" />;
}
