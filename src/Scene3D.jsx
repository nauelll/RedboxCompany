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
    renderer.toneMappingExposure = 1.15;
    root.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, root.clientWidth / root.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9b2530, 2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(4, 5, 7);
    scene.add(keyLight);
    const redLight = new THREE.PointLight(0xf32636, 24, 12);
    redLight.position.set(-3, -1, 3);
    scene.add(redLight);

    // Logo resmi menjadi satu-satunya objek utama yang bergerak.
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    const logoMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false
    });
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.8), logoMaterial);
    logoGroup.add(logo);

    const textureLoader = new THREE.TextureLoader();
    let logoTexture;
    let disposed = false;
    textureLoader.load(
      "/assets/logo/logo-lockup.png",
      texture => {
        if (disposed) {
          texture.dispose();
          return;
        }
        logoTexture = texture;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        logoMaterial.map = texture;
        logoMaterial.needsUpdate = true;

        const image = texture.image;
        if (image?.width && image?.height) {
          const width = 4.05;
          const height = width * image.height / image.width;
          logo.geometry.dispose();
          logo.geometry = new THREE.PlaneGeometry(width, height);
        }
      },
      undefined,
      () => root.classList.add("scene3d-logo-fallback")
    );

    // Aksen orbit tipis mengelilingi logo, bukan objek kotak atau produk lain.
    const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x242424, transparent: true, opacity: 0.42 });
    const orbitRedMaterial = new THREE.MeshBasicMaterial({ color: 0xe5232d, transparent: true, opacity: 0.72 });
    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.012, 8, 180), orbitMaterial);
    orbitA.rotation.set(0.92, 0.2, -0.28);
    logoGroup.add(orbitA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.009, 8, 180), orbitRedMaterial);
    orbitB.rotation.set(1.12, -0.42, 0.36);
    logoGroup.add(orbitB);

    const particles = new THREE.Group();
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xe5232d,
      size: 0.045,
      transparent: true,
      opacity: 0.62,
      sizeAttenuation: true
    });
    const particlePositions = [];
    for (let i = 0; i < 42; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.8 + Math.random() * 1.15;
      particlePositions.push(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4.6,
        (Math.random() - 0.5) * 1.6
      );
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3));
    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    particles.add(particleField);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onMove = event => {
      if (event.pointerType === "touch") return;
      const rect = root.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 1.05;
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.7;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * 0.04;
      pointer.y += (target.y - pointer.y) * 0.04;

      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 2);
      logoGroup.rotation.y = (reducedMotion ? 0 : Math.sin(time * 0.42) * 0.16) + pointer.x + scroll * 0.22;
      logoGroup.rotation.x = pointer.y + scroll * 0.06;
      logoGroup.position.y = reducedMotion ? 0 : Math.sin(time * 0.8) * 0.11;
      orbitA.rotation.z += reducedMotion ? 0 : 0.0014;
      orbitB.rotation.z -= reducedMotion ? 0 : 0.001;
      particles.rotation.y += reducedMotion ? 0 : 0.00035;

      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      const width = root.clientWidth;
      const height = root.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const compactHero = width < 220;
      camera.position.z = compactHero ? 9.2 : 8.5;
      logoGroup.scale.setScalar(compactHero ? 0.82 : 1);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(root);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        }
      });
      if (logoTexture) logoTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene3d" ref={host} aria-label="Logo REDBOX 3D interaktif" />;
}
