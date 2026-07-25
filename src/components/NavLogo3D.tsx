import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const NavLogo3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !mountRef.current) return;

    const container = mountRef.current;
    const width = 42;
    const height = 42;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create 3D Faceted Octahedron / Monogram Core with Cyan Wireframe Glow
    const group = new THREE.Group();

    // Solid inner core
    const coreGeo = new THREE.OctahedronGeometry(1.3, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#06B6D4'),
      roughness: 0.2,
      metalness: 0.8,
      emissive: new THREE.Color('#06B6D4'),
      emissiveIntensity: 0.35,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Outer glowing wireframe
    const wireGeo = new THREE.OctahedronGeometry(1.6, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#06B6D4'),
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    scene.add(group);

    // Ambient and Point lights
    const ambLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 3, 10);
    pointLight.position.set(2, 2, 3);
    scene.add(pointLight);

    let animId: number;
    let speed = 0.02;

    const onMouseEnter = () => {
      speed = 0.06;
    };
    const onMouseLeave = () => {
      speed = 0.02;
    };

    container.addEventListener('mouseenter', onMouseEnter);
    container.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      group.rotation.y += speed;
      group.rotation.x += speed * 0.5;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center group cursor-pointer">
      <div
        ref={mountRef}
        className="w-[42px] h-[42px] flex items-center justify-center rounded-xl bg-slate-900/60 border border-cyan-500/30 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.45)] transition-all duration-300 overflow-hidden"
        aria-label="3D AJ Interactive Monogram"
      />
      <span className="absolute font-black text-xs tracking-wider text-cyan-300 pointer-events-none drop-shadow-[0_0_6px_rgba(6,182,212,0.9)]">
        AJ
      </span>
    </div>
  );
};
