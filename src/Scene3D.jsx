import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene3D() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    if (!root) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      root.classList.add("scene3d-fallback");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(root.clientWidth, root.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    root.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, root.clientWidth / root.clientHeight, .1, 100);
    camera.position.set(0, 0, 8.5);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9b2530, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.4);
    key.position.set(4, 5, 7);
    scene.add(key);
    const redLight = new THREE.PointLight(0xf32636, 35, 12);
    redLight.position.set(-3, -1, 3);
    scene.add(redLight);

    const group = new THREE.Group();
    scene.add(group);
    const red = new THREE.MeshPhysicalMaterial({ color: 0xe5232d, roughness: .23, metalness: .18, clearcoat: 1, clearcoatRoughness: .12 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x191919, metalness: .55, roughness: .28 });
    const white = new THREE.MeshPhysicalMaterial({ color: 0xf7f4f0, roughness: .22, metalness: .12, clearcoat: .8 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 2.25, .48, 4, 4, 2), red);
    group.add(body);

    const faceCanvas = document.createElement("canvas");
    faceCanvas.width = 512; faceCanvas.height = 512;
    const ctx = faceCanvas.getContext("2d");
    ctx.clearRect(0, 0, 512, 512);
    ctx.fillStyle = "#fffaf6";
    ctx.font = "900 190px Arial";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("RB", 256, 220);
    ctx.font = "700 32px Arial";
    ctx.fillText("REDBOX OFFICIAL", 256, 330);
    const logoTexture = new THREE.CanvasTexture(faceCanvas);
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true }));
    logo.position.z = .251;
    group.add(logo);

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.72, .026, 12, 160), dark);
    ringA.rotation.set(.9, .25, -.28);
    group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.08, .012, 8, 160), new THREE.MeshStandardMaterial({ color: 0xe5232d, metalness: .5, roughness: .25 }));
    ringB.rotation.set(1.1, -.45, .35);
    group.add(ringB);

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(.23, 32, 32), white);
    sphere.position.set(1.85, .55, .45); group.add(sphere);
    const mini = new THREE.Mesh(new THREE.BoxGeometry(.38, .38, .38), dark);
    mini.position.set(-1.65, -.95, .2); mini.rotation.set(.5, .7, .2); group.add(mini);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.5, -1.25, -.4), new THREE.Vector3(-1.5, -1.7, -.1),
      new THREE.Vector3(.2, -1.8, -.25), new THREE.Vector3(1.6, -1.25, -.1),
      new THREE.Vector3(2.3, -.45, -.35)
    ]);
    const ribbon = new THREE.Mesh(new THREE.TubeGeometry(curve, 90, .018, 8, false), red);
    group.add(ribbon);

    const stars = new THREE.Group();
    for (let i = 0; i < 26; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.018 + Math.random() * .025, 8, 8), i % 3 ? dark : red);
      const a = Math.random() * Math.PI * 2, radius = 2.3 + Math.random() * 1.1;
      dot.position.set(Math.cos(a) * radius, (Math.random() - .5) * 4.5, (Math.random() - .5) * 1.4);
      stars.add(dot);
    }
    scene.add(stars);

    const pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
    const onMove = e => {
      const rect = root.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - .5) * 1.2;
      target.y = ((e.clientY - rect.top) / rect.height - .5) * .8;
    };
    const onLeave = () => { target.x = 0; target.y = 0; };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * .035;
      pointer.y += (target.y - pointer.y) * .035;
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 2);
      group.rotation.y = (reduced ? 0 : Math.sin(t * .35) * .12) + pointer.x + scroll * .28;
      group.rotation.x = pointer.y + scroll * .08;
      group.position.y = reduced ? 0 : Math.sin(t * .7) * .09;
      ringA.rotation.z += reduced ? 0 : .0018;
      ringB.rotation.z -= reduced ? 0 : .0012;
      stars.rotation.y += reduced ? 0 : .0005;
      renderer.render(scene, camera);
    };
    animate();
    const resize = () => {
      const w = root.clientWidth, h = root.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { const mats = Array.isArray(o.material) ? o.material : [o.material]; mats.forEach(m => m.dispose()); } });
      logoTexture.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div className="scene3d" ref={host} aria-label="Objek 3D REDBOX interaktif" />;
}
